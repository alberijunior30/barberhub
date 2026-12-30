import { useAuth } from "@/features/auth/auth-context"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/layouts/Container"

export function Welcome(){
    const {user} = useAuth()
    return (
      <section>
        <Container className="flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:py-12">
          <div>
            <h1 className="text-2xl font-semibold sm:text-3xl">Olá, {user.name.split(" ")[0]}</h1>
            <p className="mt-2 text-muted-foreground">
              Marque seu próximo horário ou acompanhe os que já estão agendados.
            </p>
          </div>
          <Button className="h-11 px-6">Agendar horário</Button>
        </Container>
      </section>
    );
}