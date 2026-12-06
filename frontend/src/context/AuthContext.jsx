
import { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

    // Restore saved user safely
    const [user, setUser] = useState(() => {
        try {
            const token = localStorage.getItem("token");
            const savedUser = localStorage.getItem("user");

            if (!token || !savedUser) {
                return null;
            }

            return JSON.parse(savedUser);

        } catch (error) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            return null;
        }
    });

    const [loading, setLoading] = useState(false);

    // Login
    const login = async (email, password) => {
        setLoading(true);

        try {
            const response = await api.post("/auth/login", {
                email,
                password
            });

            const result = response.data?.data ?? response.data;

            if (!result.token) {
                throw new Error("Login response does not contain a token.");
            }

            localStorage.setItem("token", result.token);
            localStorage.setItem("user", JSON.stringify(result));

            setUser(result);

            return result;

        } finally {
            setLoading(false);
        }
    };

    // Register
    const register = async (userData) => {
        const response = await api.post("/auth/register", userData);
        return response.data;
    };

    // Logout
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout,
                isAuthenticated: !!user
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

// Custom authentication hook
export const useAuth = () => {
    return useContext(AuthContext);
};

