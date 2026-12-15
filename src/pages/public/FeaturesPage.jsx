import { Link, Outlet } from "react-router";
import { NavBar } from "../../components/NavBar";

export const FeaturesPage = () => {
    return (
        <>
            <h1>FEATURES</h1>

            <NavBar />

            <div>
                <Link to='products'>Productos</Link>
            </div>
            <div>
                <Link to='services'>Servicios</Link>
            </div>

            <Outlet />
        </>
    );
};