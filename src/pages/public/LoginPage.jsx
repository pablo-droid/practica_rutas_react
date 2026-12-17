import { useAuth } from "../../hooks/useAuth.js";
import { useNavigate } from "react-router";

export const LoginPage = () => {
    const { user, isLoged, login, logout } = useAuth();

    const navigate = useNavigate();

    const handleLogin = async (event) => {
        event.preventDefault();

        try {
            await login({
                email: event.target.email.value,
                password: event.target.password.value
            });

            navigate('/dashboard', { replace: true });
        } catch (error) {
            console.log(error);
        }
    };

    const handleLogout = (event) => {
        logout();

        navigate('/home', { replace: true });
    };

    return (
        <>
            <h2>LOGIN</h2>

            {isLoged ? (
                <>
                    <p>email: {user.email}</p>
                    <button onClick={handleLogout}>Cerrar sesion</button>
                </>
            ) : (
                <form onSubmit={handleLogin}>
                    <input type='email' name='email' required placeholder='email' />
                    <input type='password' name='password' required placeholder='password' />
                    <input type='submit' value='Enviar' />
                </form>
            )}
        </>
    );
};