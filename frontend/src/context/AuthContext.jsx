/**
 * ============================================================
 * Authentication Context
 * ============================================================
 *
 * Stores the authenticated user and JWT token.
 * Makes authentication available to the entire app.
 */

import { createContext, useEffect, useState } from "react";
import { getMe, login as loginRequest } from "../api/authApi";

export const AuthContext = createContext();

export function AuthProvider({ children }) {

    /**
     * Logged-in user.
     */
    const [user, setUser] = useState(null);

    /**
     * JWT token.
     * Load it from localStorage when the app starts.
     */
    const [token, setToken] = useState(
        localStorage.getItem("token")
    );

    /**
     * Show a loading screen while we verify
     * whether a stored token is still valid.
     */
    const [loading, setLoading] = useState(true);

    /**
     * ------------------------------------------------------------
     * Login
     * ------------------------------------------------------------
     */
    const login = async (credentials) => {

        const response = await loginRequest(credentials);

        const jwt = response.data.token;

        localStorage.setItem("token", jwt);

        setToken(jwt);

        const me = await getMe(jwt);

        setUser(me.data.user);
    };

    /**
     * ------------------------------------------------------------
     * Logout
     * ------------------------------------------------------------
     */
    const logout = () => {

        localStorage.removeItem("token");

        setToken(null);

        setUser(null);

    };

    /**
     * ------------------------------------------------------------
     * Verify existing token when the app starts.
     * ------------------------------------------------------------
     */
    useEffect(() => {

        const verifyUser = async () => {

            if (!token) {

                setLoading(false);

                return;

            }

            try {

                const response = await getMe(token);

                setUser(response.data.user);

            } catch (error) {

                console.log("Token expired.");

                logout();

            }

            setLoading(false);

        };

        verifyUser();

    }, []);

    return (

        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                login,
                logout,
                isAuthenticated: !!user
            }}
        >

            {children}

        </AuthContext.Provider>

    );

}