import { prisma } from "../../lib/prisma.js";
import type { RegisterInput, LoginInput } from "./auth.schemas.js";
import { AppError } from "../../errors/app-error.js";
import argon2 from "argon2"
import { generateRefreshToken, hashRefreshToken } from "../../lib/refresh-token.js";

const DAY_IN_MS = 24 * 60 * 60 * 1000;

export async function registerUser(data: RegisterInput){
    const existingUsers = await prisma.user.findMany({
        where: { OR: [{ email: data.email }, { cpf: data.cpf}]},
    });

    const errors: Record<string, string> = {};

    for (const user of existingUsers){
        if (user.email === data.email){
            errors.email = "Este email já está cadastrado.";
        } 

        if (user.cpf === data.cpf){
            errors.cpf = "Este CPF já está cadastrado.";
        }
    }

    if (Object.keys(errors).length > 0) {
      throw new AppError("Dados já cadastrados.", 409, errors);
    }

    const passwordHash =  await argon2.hash(data.password)

    return prisma.user.create({
        data:{
            name: data.name,
            cpf: data.cpf,
            birthDate: data.birthDate,
            phone: data.phone,
            email: data.email,
            passwordHash: passwordHash,
            termsAcceptedAt: new Date()
        },
        select: {id: true, name: true, email:true},
    })
}


export async function loginUser(data: LoginInput ){
    const user = await prisma.user.findUnique({where: { email: data.email}})
    if (!user){
        throw new AppError("Email ou senha incorretos.", 401)
    }
    if (! await argon2.verify(user.passwordHash, data.password)){
        throw new AppError("Email ou senha incorretos.", 401)
    }
    return { id: user.id, name: user.name, email: user.email };
}

export async function getUserById(id: string){
    const user = await prisma.user.findUnique({
        where: {id},
        select: {id:true, name: true, email:true}
    });
    
    if (!user){
        throw new AppError("Usuário não encontrado.",401)
    }

    return user
}

export async function createRefreshToken(userId: string, rememberMe: boolean){
    const token = generateRefreshToken()
    const days = rememberMe? 30 : 1;
    const expiresAt = new Date(Date.now() + days * DAY_IN_MS)

    await prisma.refreshToken.create({
        data:{
            tokenHash: hashRefreshToken(token),
            userId,
            expiresAt
        }
    })
    return {token, expiresAt}
}