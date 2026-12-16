import { useAuth } from "../../hooks/useAuth.js";
import { NavBar } from "../../components/NavBar";

export const ProfilePage = () => {
    const {user, isLoged} = useAuth();

    return (
        <>
            <h1>PROFILE</h1>

            <NavBar />

            {isLoged ? (
                <p>{user.email}</p>
            ) : (
                <p>No estas logeado.</p>
            )}
        </>
    );
};