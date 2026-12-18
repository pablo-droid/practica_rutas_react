import { useAuth } from "../../hooks/useAuth.js";

export const ProfilePage = () => {
    const {user, isLoged} = useAuth();

    return (
        <>
            <h2>PROFILE</h2>

            {isLoged ? (
                <p>{user.email}</p>
            ) : (
                <p>No estas logeado.</p>
            )}
        </>
    );
};