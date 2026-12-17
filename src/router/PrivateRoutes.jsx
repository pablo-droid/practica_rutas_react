import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth";

export const PrivateRoutes = ({requiredRole}) => {
    const {user, isLoged, isLoading} = useAuth();

    return (
        <>
            {isLoading ? (
                <p>Now loading...</p>
            ) : !isLoged ? (
                <Navigate replace to='/login' />
            ) : user.role !== requiredRole ? (
                <Navigate replace to='/home' />
            ) : (
                <Outlet />
            )}
        </>
    );
};