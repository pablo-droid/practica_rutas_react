import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";
import { useFetch } from "../hooks/useFetch";

export const AuthProvider = ({ children }) => {
    const { isLoading, createUser, loginUser, logoutUser, getUserProfile } = useFetch();

    const [user, setUser] = useState(null);

    const [isLoged, setIsLoged] = useState(() => {
        return Boolean(user);
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await getUserProfile();
                if (response.ok) {
                    const {email, role} = response.data;
                    setUser({ email, role });
                    setIsLoged(true);
                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchData();
    }, []);

    const register = async (name, email, password) => {
        const response = await createUser(name, email, password);
        if (response.ok) {
            const {email, role} = response.data;
            setUser({ email, role });
            setIsLoged(true);
        }
    }

    const login = async (userData) => {
        const response = await loginUser(userData.email, userData.password);
        if (response.ok) {
            const {email, role} = response.data;
            setUser({ email, role });
            setIsLoged(true);
        }
    };

    const logout = async () => {
        const response = await logoutUser();
        if (response.ok) {
            setUser(null);
            setIsLoged(false);
        }
    };

    return (
        <AuthContext.Provider value={{ user, isLoged, register, login, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
};