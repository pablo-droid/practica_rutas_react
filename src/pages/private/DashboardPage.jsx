import { Link, Outlet } from "react-router";
import { useAuth } from "../../hooks/useAuth.js";

export const DashboardPage = () => {
    const {user, isLoged} = useAuth();

    return (
        <>
            <h2>DASHBOARD</h2>

            {isLoged ? (
                <p>{user.email}</p>
            ) : (
                <p>No estas logeado.</p>
            )}

            <div>
                <Link to='create_products'>Editar productos</Link>
            </div>

            <Outlet />
        </>
    );
};