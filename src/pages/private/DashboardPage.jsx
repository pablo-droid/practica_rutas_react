import { useAuth } from "../../hooks/useAuth.js";
import { NavBar } from "../../components/NavBar";

export const DashboardPage = () => {
    const {user, isLoged} = useAuth();

    return (
        <>
            <h1>DASHBOARD</h1>

            <NavBar />

            {isLoged ? (
                <p>{user.email}</p>
            ) : (
                <p>No estas logeado.</p>
            )}
        </>
    );
};