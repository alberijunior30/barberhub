import { cpf } from "cpf-cnpj-validator";
import { isValidPhoneNumber } from "libphonenumber-js";
import { z } from "zod";

const MIN_BIRTH_YEAR = 1900;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 64;
const PASSWORD_LENGTH_ERROR = "A senha deve ter entre 8 e 64 caracteres.";

export const nameSchema = z
  .string()
  .trim()
  .min(1, { error: "Informe seu nome." });

export const cpfSchema = z
  .string()
  .transform((value) => value.replace(/\D/g, ""))
  .refine((value) => cpf.isValid(value), { error: "Informe um CPF válido." });

export const birthDateSchema = z.iso
  .date({ error: "Informe uma data de nascimento válida." })
  .refine(isValidBirthDate, { error: "Informe uma data de nascimento válida." })
  .transform((value) => new Date(value));

export const phoneSchema = z
  .string()
  .refine((value) => isValidPhoneNumber(value), {
    error: "Informe um telefone válido.",
  });

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email({ error: "Informe um email válido." }));

export const passwordSchema = z
  .string()
  .min(MIN_PASSWORD_LENGTH, { error: PASSWORD_LENGTH_ERROR })
  .max(MAX_PASSWORD_LENGTH, { error: PASSWORD_LENGTH_ERROR });

function isValidBirthDate(value: string) {
  const date = new Date(value);
  return date.getUTCFullYear() >= MIN_BIRTH_YEAR && date <= new Date();
}
