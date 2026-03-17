import React, { createContext, useContext, useState, useEffect } from 'react';
import api, { MOCK_DATA } from './api';

interface User {
    id: string;
    name: string;
    email: string;
    role: string;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (credentials: any) => Promise<void>;
    demoLogin: (customName?: string, customRole?: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const data: any = await api.get('/auth/me');
                setUser(data.user);
            } catch (err) {
                console.warn('Session check failed, staying on login.');
                setUser(null);
            } finally {
                setLoading(false);
            }
        };
        checkAuth();
    }, []);

    const login = async (credentials: any) => {
        try {
            const data: any = await api.post('/auth/login', credentials);
            setUser(data.user);
        } catch (err: any) {
            if (err === 'Something went wrong') {
                console.warn('Backend down during login. Triggering Demo Mode.');
                demoLogin();
                return;
            }
            throw err;
        }
    };

    const demoLogin = (customName?: string, customRole?: string) => {
        const defaultDemo = MOCK_DATA['/auth/me'].user;
        setUser({
            ...defaultDemo,
            name: customName || defaultDemo.name,
            role: customRole || defaultDemo.role
        });
    };

    const logout = async () => {
        try {
            await api.post('/auth/logout');
        } catch (err) {
            console.error('Logout API failed', err);
        } finally {
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, demoLogin, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
