import { useEffect, useState } from "react";
import { AuthContext } from "../auth-context";
import { api } from "@/lib/api";

export function AuthProvider({children}){
    const [user, setUser] = useState(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(()=>{
        api
        .get("/auth/me")
        .then((response)=>setUser(response.data))
        .catch(()=>setUser(null))
        .finally(()=>setIsLoading(false))
    
    },[])

    return (
        <AuthContext.Provider value={{user, setUser, isLoading}}>{children}</AuthContext.Provider>
    )
}