"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { authService } from '@/services/authService';
import type { Admin } from '@/types';

interface AuthContextType {
    admin: Admin | null;
    loading: boolean;
    login: (username: string, password: string) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [admin, setAdmin] = useState<Admin | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        const token = localStorage.getItem('token');
        const storedAdmin = localStorage.getItem('admin');
        if (token && storedAdmin) {
            try {
                setAdmin(JSON.parse(storedAdmin));
            } catch {
                localStorage.removeItem('token');
                localStorage.removeItem('admin');
            }
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        if (!loading && !admin && pathname !== '/login') {
            router.push('/login');
        }
    }, [admin, loading, pathname, router]);

    const login = useCallback(async (username: string, password: string) => {
        const data = await authService.login(username, password);
        localStorage.setItem('token', data.token);
        localStorage.setItem('admin', JSON.stringify(data));
        setAdmin(data);
        router.push('/dashboard');
    }, [router]);

    const logout = useCallback(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('admin');
        setAdmin(null);
        router.push('/login');
    }, [router]);

    return (
        <AuthContext.Provider
            value={{ admin, loading, login, logout, isAuthenticated: !!admin }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
