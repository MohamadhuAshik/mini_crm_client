import { createContext, useContext } from "react";
import apiServices from "../api/api";
import { useState } from "react";
import { useEffect } from "react";



const AuthContext = createContext()


export const AuthProider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [authLoading, setAuthLoading] = useState(true);

   const checkAuth = async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            setAuthLoading(false);
            return;
        }

        try {
            const response = await apiServices.getProfile();

            setUser(response.user);
            setIsAuthenticated(true);

        } catch (error) {
            console.error("Authentication failed:", error);

           
            if (error.response?.status === 401) {
                localStorage.removeItem("token");
                setUser(null);
                setIsAuthenticated(false);
            }

        } finally {
            setAuthLoading(false);
        }
    };

      const login = async (payload) => {
        const response = await apiServices.loginUser(payload);
        const token = response.token;
         console.log("token",token)
        if (!token) {
            throw new Error("Token not found in login response");
        }
        localStorage.setItem("token", token);
        const profileResponse = await apiServices.getProfile();
        setUser(profileResponse?.user);
        setIsAuthenticated(true);
        return profileResponse;
    };

    useEffect(() => {
        checkAuth();
    }, []);

    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
        setIsAuthenticated(false);
    };
    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated,
            authLoading, 
            login,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    )

}

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
};

