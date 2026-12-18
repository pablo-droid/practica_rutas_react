import { Link, Outlet } from "react-router";

export const FeaturesPage = () => {
    return (
        <>
            <h2>FEATURES</h2>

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