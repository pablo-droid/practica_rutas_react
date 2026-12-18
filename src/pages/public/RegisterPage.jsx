import { useAuth } from "../../hooks/useAuth";

export const RegisterPage = () => {
    const {register} = useAuth();

    const handleLogin = async (event) => {
        event.preventDefault();

        try {
            await register(
                event.target.name.value,
                event.target.email.value,
                event.target.password.value
            );

            navigate('/home', { replace: true });
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <>
            <h2>REGISTER</h2>

            <form onSubmit={handleLogin}>
                <input type='text' name='name' required placeholder='name' />
                <input type='email' name='email' required placeholder='email' />
                <input type='password' name='password' required placeholder='password' />
                <input type='submit' value='Enviar' />
            </form>
        </>
    );
}