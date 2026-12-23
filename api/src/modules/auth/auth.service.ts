import { prisma } from "../../lib/prisma.js";
import type { RegisterInput } from "./auth.schemas.js";
import { AppError } from "../../errors/app-error.js";
import argon2 from "argon2"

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