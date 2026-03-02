import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const token = localStorage.getItem('accessToken');
        if (storedUser && token) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error("Failed to parse user", e);
                localStorage.removeItem('user');
            }
        }
        setLoading(false);
    }, []);

    const login = async (username, password) => {
        try {
            const response = await api.post('/login',
                {
                    "username": username,
                    "password": password
                });
            const { accessToken, refreshToken, name, roleId } = response.data;

            // Use the name from backend, fallback to username
            // Also store RoleId
            // The API returns user.Name separate from the object? The user said:
            // return Ok(new { accessToken, refreshToken, user.Name, user.RoleId });
            // This suggests the response body is { accessToken: "...", refreshToken: "...", Name: "...", RoleId: ... }
            // Wait, the user provided C# snippet: `return Ok(new { accessToken, refreshToken, user.Name, user.RoleId });`
            // If `user.Name` is correct C#, it creates a property "Name".
            // So response.data has { accessToken, refreshToken, Name, RoleId }

            const userObj = {
                username,
                name: response.data.Name || name || username,
                roleId: response.data.roleId
            };


            localStorage.setItem('accessToken', accessToken);
            localStorage.setItem('refreshToken', refreshToken);
            localStorage.setItem('user', JSON.stringify(userObj));
            setUser(userObj);
            return { success: true };
        } catch (error) {
            console.error("Login Error", error);
            return {
                success: false,
                message: typeof error.response?.data === 'string'
                    ? error.response.data
                    : "Invalid credentials"
            };
        }
    };

    const register = async (name, username, password) => {
        try {
            await api.post('/register', {
                "name": name,
                "username": username,
                "password": password
            });
            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: typeof error.response?.data === 'string'
                    ? error.response.data
                    : "Registration failed"
            };
        }
    };

    const logout = async () => {
        try {
            const refreshToken = localStorage.getItem('refreshToken');
            if (refreshToken) {
                await api.post('/logout', { Token: refreshToken });
            }
        } catch (e) {
            console.error("Logout error", e);
        } finally {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            localStorage.removeItem('user');
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
