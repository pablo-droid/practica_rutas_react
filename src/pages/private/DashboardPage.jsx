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
        </>
    );
};