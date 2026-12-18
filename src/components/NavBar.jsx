import { NavLink, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import "./NavBar.css"

export const NavBar = () => {
    const { user, isLoged, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    return (
        <nav>
            <ul>
                <li>
                    <NavLink to='/'>Home</NavLink>
                </li>
                <li>
                    <NavLink to='/features'>Features</NavLink>
                </li>

                {isLoged && user.role === 'admin' &&
                    <>
                        <li>
                            <NavLink to='/dashboard'>Dashboard</NavLink>
                        </li>
                        <li>
                            <NavLink to='/profile'>Profile</NavLink>
                        </li>
                    </>
                }

                {isLoged ? (
                    <li>
                        <button onClick={handleLogout}>Cerrar sesion</button>
                    </li>
                ) : (
                    <>
                        <li>
                            <NavLink to='/login'>Log in</NavLink>
                        </li>
                        <li>
                            <NavLink to='/register'>Register</NavLink>
                        </li>
                    </>
                )}
            </ul>

        </nav>
    );
};