import { useAuth } from "../auth-context";
import { Navigate, Outlet } from "react-router";

export function ProtecteRoute(){
    const {user, isLoading} = useAuth()

    if (isLoading){
        return null
    }

    if (!user){
        return <Navigate to="/login" replace />
    }

    return <Outlet/>
}