import { useNavigate } from "react-router";
import { NavBar } from "../../components/NavBar";

export const LoginPage = () => {
    const navigate = useNavigate();

    const handleLogin = (event) => {
        event.preventDefault();
        navigate('/dashboard', {replace: true});
    };

    return (
        <>
            <h1>LOGIN</h1>

            <NavBar />

            <form onSubmit={handleLogin}>
                <input type='email' required placeholder='email'/>
                <input type='password' required placeholder='password'/>
                <input type='submit' value='Enviar'/>
            </form>
        </>
    );
};