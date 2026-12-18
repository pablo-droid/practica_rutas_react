import { useAuth } from "../../hooks/useAuth.js";
import { useNavigate } from "react-router";

export const LoginPage = () => {
    const { user, login, logout } = useAuth();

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

    return (
        <>
            <h2>LOGIN</h2>

            <form onSubmit={handleLogin}>
                <input type='email' name='email' required placeholder='email' />
                <input type='password' name='password' required placeholder='password' />
                <input type='submit' value='Enviar' />
            </form>
        </>
    );
};