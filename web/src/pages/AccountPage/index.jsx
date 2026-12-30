import { Header } from "@/components/layouts/Header"
import { Link } from "react-router"
import { Welcome } from "@/features/account/Welcome"
import { Container } from "@/components/layouts/Container"
import { Appointments } from "@/features/account/Appointments"
import { LogoutButton } from "@/features/auth/LogoutButton"

export function AccountPage(){

    return(
        <>
            <Header actions={
                <div className="flex gap-4 items-center">
                    <Link to="/">Início</Link>
                    <LogoutButton />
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