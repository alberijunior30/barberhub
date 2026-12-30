import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { useAuth } from "../auth-context";


export function LogoutButton(){
    const { setUser } = useAuth();
    async function handleLogout(){
        await api.post("/auth/logout")
        setUser(null)
    }
    return(
        <Button onClick={handleLogout} className="p-5">Sair</Button>
    )
}