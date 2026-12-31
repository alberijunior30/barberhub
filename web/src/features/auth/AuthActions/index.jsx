import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "react-router";
import { useAuth } from "../auth-context";

export function AuthActions() {
    const {user, isLoading} = useAuth()

    if (isLoading){
        return null
    }

    if (!user){
        return (
            <Link to="/login" className={cn(buttonVariants(), "p-5")}>
            Entrar
            </Link> 
        );
    }
    return(<Link to="/account" className={cn(buttonVariants(), "p-5")}>
      Minha conta
    </Link>)
}
