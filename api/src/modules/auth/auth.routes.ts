import { Router } from "express";
import { register, login, me, logout } from "./auth.controller.js"
import { requireAuth } from "../../middlewares/require-auth.js";

export const authRoutes = Router()
authRoutes.post("/register", register)
authRoutes.post("/login", login)
authRoutes.get("/me", requireAuth, me)
authRoutes.post("/logout", logout)