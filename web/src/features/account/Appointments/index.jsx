import { Container } from "@/components/layouts/Container";
import { Card } from "@/components/ui/card";
import { Calendar } from "lucide-react";


export function Appointments(){
    return(
        <section>
            <Container>
                <h2 className="mb-4 text-xl font-semibold">Próximos agendamentos</h2>
                <Card className="flex flex-col items-center text-center px-6 py-12">
                    <Calendar className="text-muted-foreground"/>
                    <p className="font-medium">Você ainda não tem horários marcados.</p>
                    <p className="text-sm text-muted-foreground">Quando você agendar, o horário aparece aqui.</p>
                </Card>
            </Container>
        </section>
    )
}