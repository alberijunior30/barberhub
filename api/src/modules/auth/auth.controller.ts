import type { RequestHandler } from "express";
import { registerSchema } from "./auth.schemas.js";
import { registerUser } from "./auth.service.js";

export const register: RequestHandler = async (req, res) =>{
    const data = registerSchema.parse(req.body)
    const user = await registerUser(data)
    return res.status(201).json(user)
}