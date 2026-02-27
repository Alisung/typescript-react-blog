import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
    username: string;
    password: string;
}

interface AuthContextType {
    isLoggedIn: boolean;
    currentUser: string | null;
    users: User[];
    login: (username: string, password: string) => boolean;
    signup: (username: string, password: string) => boolean;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
    const [currentUser, setCurrentUser] = useState<string | null>(null);
    const [users, setUsers] = useState<User[]>([]);

    const signup = (username: string, password: string): boolean => {
        const existingUser = users.find(user => user.username === username);
        if (existingUser) {
            return false;
        }
        setUsers([...users, { username, password }]);
        return true;
    };

    const login = (username: string, password: string): boolean => {
        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
            setIsLoggedIn(true);
            setCurrentUser(username);
            return true;
        }
        return false;
    };

    const logout = () => {
        setIsLoggedIn(false);
        setCurrentUser(null);
    };

    return (
        <AuthContext.Provider value={{ isLoggedIn, currentUser, users, login, signup, logout }}>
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
