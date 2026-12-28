import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET

if (!JWT_SECRET){
    throw new Error("Defina a variavel JWT_SECRET.")
}

const secrect: string = JWT_SECRET

export function createAccessToken(userId: string) {
    return jwt.sign({}, secrect, {subject: userId, expiresIn: "15m"})
}