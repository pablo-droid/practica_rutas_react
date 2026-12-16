import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth";

export const PublicRoutes = () => {
    const {isLoged} = useAuth();

    return !isLoged ? <Outlet /> : <Navigate replace to='/dashboard'/>
};