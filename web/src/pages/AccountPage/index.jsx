import { Header } from "@/components/layouts/Header"
import { Button } from "@/components/ui/button"
import { Link } from "react-router"
import { Welcome } from "@/features/account/Welcome"
import { Container } from "@/components/layouts/Container"
import { Appointments } from "@/features/account/Appointments"

export function AccountPage(){

    return(
        <>
            <Header actions={
                <div className="flex gap-4 items-center">
                    <Link to="/">Início</Link>
                    <Button className="p-5">Sair</Button>
                </div>}/>

            <main>
                <Container>
                    <Welcome/>
                    <Appointments />
                </Container>
            </main>
        </>
    )
}