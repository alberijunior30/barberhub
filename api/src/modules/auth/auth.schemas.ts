import { z } from "zod";
import { cpf } from "cpf-cnpj-validator";
import { isValidPhoneNumber } from "libphonenumber-js";

const MIN_BIRTH_YEAR = 1900;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 64;
const PASSWORD_LENGTH_ERROR = "A senha deve ter entre 8 e 64 caracteres.";

export const registerSchema = z
  .object({
    name: z.string().trim().min(1, { error: "Informe seu nome." }),
    cpf: z
      .string()
      .transform((value) => value.replace(/\D/g, ""))
      .refine((value) => cpf.isValid(value), {
        error: "Informe um cpf válido.",
      }),
    birthDate: z.iso
      .date({ error: "Informe uma data de nascimento válida." })
      .refine(isValidBirthDate, {
        error: "Informe uma data de nascimento válida.",
      })
      .transform((value) => new Date(value)),
    phone: z.string().refine((value) => isValidPhoneNumber(value), {
      error: "Informe um telefone válido.",
    }),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .pipe(z.email({ error: "Informe um email válido." })),

    password: z
      .string()
      .min(MIN_PASSWORD_LENGTH, { error: PASSWORD_LENGTH_ERROR })
      .max(MAX_PASSWORD_LENGTH, { error: PASSWORD_LENGTH_ERROR }),

    confirmPassword: z.string(),

    terms: z.literal(true, { error: "Aceite os termos para continuar." }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "As senhas não são iguais.",
    path: ["confirmPassword"],
  });

export type RegisterInput = z.infer<typeof registerSchema>;

function isValidBirthDate(value: string) {
  const date = new Date(value);
  return date.getUTCFullYear() >= MIN_BIRTH_YEAR && date <= new Date();
}
