import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET
export const ACCESS_TOKEN_SECONDS = Number(process.env.ACCESS_TOKEN_MINUTES ?? 15) * 60;

if (!JWT_SECRET){
    throw new Error("Defina a variavel JWT_SECRET.")
}

const secrect: string = JWT_SECRET

export function createAccessToken(userId: string) {
    return jwt.sign({}, secrect, {subject: userId, expiresIn: ACCESS_TOKEN_SECONDS})
}


export function verifyAccessToken(token: string){
    try{
        const payload = jwt.verify(token, secrect);
        return typeof payload === "string" ? null : (payload.sub ?? null)
    } catch {
        return null
    }
}