import { useAuth } from "../../hooks/useAuth.js";

export const ProfilePage = () => {
    const {user, isLoged} = useAuth();

    return (
        <>
            <h1>PROFILE</h1>

            {isLoged ? (
                <p>{user.email}</p>
            ) : (
                <p>No estas logeado.</p>
            )}
        </>
    );
};