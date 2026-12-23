import { z } from "zod";
import {
  birthDateSchema,
  cpfSchema,
  emailSchema,
  nameSchema,
  passwordSchema,
  phoneSchema,
} from "../../lib/schemas.js";

export const registerSchema = z
  .object({
    name: nameSchema,
    cpf: cpfSchema,
    birthDate: birthDateSchema,
    phone: phoneSchema,
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string(),
    terms: z.literal(true, { error: "Aceite os termos para continuar." }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "As senhas não são iguais.",
    path: ["confirmPassword"],
  });

export type RegisterInput = z.infer<typeof registerSchema>;
