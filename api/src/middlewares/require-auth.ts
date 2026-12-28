import type { RequestHandler } from "express";
import { AppError } from "../errors/app-error.js";
import { verifyAccessToken } from "../lib/jwt.js";

export const requireAuth: RequestHandler = (req, res, next) => {
    const token = req.cookies.accessToken
    const userId = token ? verifyAccessToken(token) : null

    if (!userId){
        throw new AppError("Faça o login para continuar.", 401)
    }

    res.locals.userId = userId

    next()
}