import { createContext, use, useContext, useEffect, useState } from "react";
import api from "../lib/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [authUser, setAuthUser] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const checkUser = async () => {
            try {
                setLoading(true);
                setError(null);
                const res = await api.get("/users/me");
                const data = res.data;
                const user = data.user;
                setAuthUser(user);
            } catch (error) {
                console.log("error loading auth user", error);
                setError("Failed to load user session");
                // Don't set authUser to null here to allow for demo mode
            } finally {
                setLoading(false);
            }
        };
        checkUser();
    }, []);

    const login = async (userData) => {
        setLoading(true);
        setError(null);
        try {
            const res = await api.post("/auth/login", userData);
            const { user } = res.data;
            if (!user) setError(res.data.message);
            setAuthUser(user);
            setMessage("Login successful");
            return { success: true, user: user };
        } catch (error) {
            console.log("error during login", error);
            setError(error.message || "Login failed");
            return { success: false, error: error.message };
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        setLoading(true);
        try {
            // Try to call logout API
            try {
                const res = await api.post("/auth/logout");
                console.log(res.data);
                if (res.data.message) {
                    setMessage(res.data.message);
                }
            } catch (apiError) {
                console.log("API logout failed, proceeding with local logout");
            }
            // Clear local state and storage
            setAuthUser(null);
            setMessage("Logged out successfully");
        } catch (error) {
            console.log(error.message);
            setError("Logout failed");
        } finally {
            setLoading(false);
        }
    };

    const clearError = () => {
        setError(null);
    };

    const clearMessage = () => {
        setMessage("");
    };

    // Check for demo user on mount
    useEffect(() => {
        const demoUser = localStorage.getItem('demoUser');
        if (demoUser && !authUser) {
            try {
                const user = JSON.parse(demoUser);
                setAuthUser(user);
            } catch (e) {
                localStorage.removeItem('demoUser');
            }
        }
    }, [authUser]);

    return (
        <AuthContext.Provider value={{
            authUser,
            setAuthUser,
            loading,
            message,
            error,
            setLoading,
            login,
            logout,
            clearError,
            clearMessage
        }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuthContext = () => {
    const context = useContext(AuthContext);
    if (!context) {
        console.log("useAuth must be within AuthProvider");
        throw new Error("useAuth must be within AuthProvider");
    }
    return context;
};