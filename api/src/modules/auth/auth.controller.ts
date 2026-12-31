import type { RequestHandler } from "express";
import { registerSchema, loginSchema } from "./auth.schemas.js";
import { registerUser, loginUser, getUserById, createRefreshToken } from "./auth.service.js";
import { createAccessToken, ACCESS_TOKEN_SECONDS } from "../../lib/jwt.js";

export const register: RequestHandler = async (req, res) =>{
    const data = registerSchema.parse(req.body)
    const user = await registerUser(data)
    return res.status(201).json(user)
}

export const login: RequestHandler = async (req, res) =>{
    const data = loginSchema.parse(req.body)
    const user = await loginUser(data)
    const accessToken = createAccessToken(user.id)

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV == "production",
      maxAge: ACCESS_TOKEN_SECONDS * 1000,
    });

    const refreshToken = await createRefreshToken(user.id, data.rememberMe)

    res.cookie("refreshToken", refreshToken.token,{
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV == "production",
        expires: refreshToken.expiresAt
    })

    return res.status(200).json(user)
}

export const me: RequestHandler = async (req, res) =>{
    const user = await getUserById(res.locals.userId)
    return res.status(200).json(user)
}

export const logout: RequestHandler = (req, res) =>{
    res.clearCookie("accessToken")
    res.status(204).end()
}