import React, { createContext, useContext, useEffect, useState } from "react";

// Types
export interface User {
    id: string | number;
    name: string;
    email: string;
}

interface AuthContextType {
    currentUser: User | null;
    signup: (name: string, email: string, pass: string) => Promise<any>;
    login: (email: string, pass: string) => Promise<any>;
    logout: () => void;
    resetPassword: (email: string) => Promise<any>;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_URL = "/api/auth";

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for stored token on load
        try {
            const storedUser = localStorage.getItem('user');
            const token = localStorage.getItem('token');
            if (storedUser && token) {
                setCurrentUser(JSON.parse(storedUser));
            }
        } catch (err) {
            console.error("Error parsing stored user", err);
        } finally {
            setLoading(false);
        }
    }, []);

    const signup = async (name: string, email: string, pass: string) => {
        const res = await fetch(`${API_URL}/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password: pass })
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Signup failed');

        // Allow auto-login after signup? behavior matches firebase usually
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setCurrentUser(data.user);
        return data.user;
    };

    const login = async (email: string, pass: string) => {
        const res = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password: pass })
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Login failed');

        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setCurrentUser(data.user);
        return data.user;
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setCurrentUser(null);
    };

    const resetPassword = async (email: string) => {
        console.warn("Password reset not implemented in SQL backend yet.");
        // Mock success for now
        return Promise.resolve();
    };

    const value = {
        currentUser,
        signup,
        login,
        logout,
        resetPassword,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}
