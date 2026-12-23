import { FormField } from "@/components/form/FormField";
import { PhoneField } from "@/components/form/PhoneField";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { AuthHeader } from "@/features/auth/AuthHeader";
import { EmailField } from "@/features/auth/EmailField";
import { PasswordField } from "@/features/auth/PasswordField";
import { formatCpf, formatDate, toIsoDate } from "@/lib/masks";
import { isValidBirthDate, isValidCpf, isValidPassword } from "@/lib/validators";
import { useState } from "react";
import { isValidPhoneNumber } from "react-phone-number-input";
import { Link, useNavigate } from "react-router";
import { api } from "@/lib/api"

export function RegisterForm() {
  const [cpf, setCpf] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [phone, setPhone] = useState("");

  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();

    const dados = Object.fromEntries(new FormData(event.currentTarget));
    const newErrors = {};

    if (!isValidBirthDate(dados.birthDate)) {
      newErrors.birthDate = "Informe uma data de nascimento válida.";
    }

    if (!isValidPassword(dados.password)) {
      newErrors.password = "A senha deve ter entre 8 e 64 caracteres.";
    }

    if (dados.password !== dados.confirmPassword) {
      newErrors.confirmPassword = "As senhas não são iguais.";
    }

    if (!isValidCpf(dados.cpf)) {
      newErrors.cpf = "Informe um CPF válido.";
    }

    if (!isValidPhoneNumber(phone)) {
      newErrors.phone = "Informe um telefone válido.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    dados.birthDate = toIsoDate(dados.birthDate);
    dados.phone = phone;

    dados.terms = dados.terms === "on";

    try {
      await api.post("/auth/register", dados);
      navigate("/login");
    }catch (error){
      const response = error.response?.data;
      setErrors(
        response?.errors ?? {
          form: response?.message ?? "Não foi possível conectar. Tente novamente."
        }
      )
    }
  }

  return (
    <Card className="w-full max-w-md p-5 shadow-xl/30 sm:p-7">
      <AuthHeader
        title="Bem-vindo"
        description="Cadastre-se para agendar seus horários com mais rapidez."
      />
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <FormField id="name" label="Nome completo" autoComplete="name" error={errors.name} />
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            id="cpf"
            label="CPF"
            inputMode="numeric"
            placeholder="000.000.000-00"
            autoComplete="off"
            value={cpf}
            onChange={(event) => setCpf(formatCpf(event.target.value))}
            error={errors.cpf}
          />
          <FormField
            id="birthDate"
            label="Data de nascimento"
            autoComplete="bday"
            inputMode="numeric"
            placeholder="dd/mm/aaaa"
            value={birthDate}
            onChange={(event) => setBirthDate(formatDate(event.target.value))}
            error={errors.birthDate}
          />
        </div>
        <PhoneField
          value={phone}
          onChange={setPhone}
          placeholder="Número com DDD"
          error={errors.phone}
        />
        <EmailField error={errors.email} />
        <PasswordField
          autoComplete="new-password"
          description="Use entre 8 e 64 caracteres."
          error={errors.password}
        />

        <PasswordField
          id="confirmPassword"
          label="Confirme a senha"
          autoComplete="new-password"
          error={errors.confirmPassword}
        />

        <div className="flex items-start gap-2">
          <Checkbox id="terms" name="terms" required className="mt-0.5" />
          <label htmlFor="terms" className="text-sm text-muted-foreground">
            Li e aceito os termos de uso e a política de privacidade
          </label>
        </div>

        {errors.form && (
          <p role="alert" className="text-sm text-destructive">
            {errors.form}
          </p>
        )}
        
        <Button className="mt-6 h-11 w-full" type="submit">
          Cadastrar-se
        </Button>
      </form>

      <p className="text-center">
        Já tem uma conta?{" "}
        <Link to="/login" className="text-primary underline hover:text-primary/70">
          Entrar
        </Link>
      </p>
    </Card>
  );
}
