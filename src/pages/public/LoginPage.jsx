import { useAuth } from "../../hooks/useAuth.js";
import { useNavigate } from "react-router";
import { NavBar } from "../../components/NavBar";

export const LoginPage = () => {
    const {user, isLoged, login, logout} = useAuth();

    const navigate = useNavigate();

    const handleLogin = (event) => {
        event.preventDefault();

        login({
            email: event.target.email.value,
            password: event.target.password.value,
            role: 'admin'
        });

        navigate('/dashboard', {replace: true});
    };

    const handleLogout = (event) => {
        logout();

        navigate('/home', {replace: true});
    };

    return (
        <>
            <h1>LOGIN</h1>

            <NavBar />

            {isLoged ? (
                <>
                    <p>email: {user.email}</p>
                    <button onClick={handleLogout}>Cerrar sesion</button>
                </>
            ) : (
                <form onSubmit={handleLogin}>
                    <input type='email' name='email' required placeholder='email'/>
                    <input type='password' name='password' required placeholder='password'/>
                    <input type='submit' value='Enviar'/>
                </form>
            )}
        </>
    );
};