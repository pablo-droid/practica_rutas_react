import { useState } from "react";
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [isLoged, setIsLoged] = useState(null);

    const login = (userData) => {
        setUser(userData);
        setIsLoged(true);
    };

    const logout = () => {
        setUser(null);
        setIsLoged(false);
    };

    return (
        <AuthContext.Provider value={{user, isLoged, login, logout}}>
            {children}
        </AuthContext.Provider>
    );
};