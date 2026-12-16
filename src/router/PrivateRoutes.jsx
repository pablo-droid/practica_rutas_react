import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth";

export const PrivateRoutes = ({requiredRole}) => {
    const {user, isLoged} = useAuth();

    return (
        <>
            {(isLoged && user.role === requiredRole) ? (
                <Outlet />
            ) : (
                <Navigate replace to='/login' />
            )}
        </>
    );
};