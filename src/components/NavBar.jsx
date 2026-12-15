import { NavLink } from "react-router";
import "./NavBar.css"

export const NavBar = () => {
    return (
        <nav>
            <ul>
                <li>
                    <NavLink to='/'>Home</NavLink>
                </li>
                <li>
                    <NavLink to='/features'>Features</NavLink>
                </li>
                <li>
                    <NavLink to='/login'>Log in</NavLink>
                </li>
                <li>
                    <NavLink to='/dashboard'>Dashboard</NavLink>
                </li>
                <li>
                    <NavLink to='/profile'>Profile</NavLink>
                </li>
            </ul>
        </nav>
    );
};