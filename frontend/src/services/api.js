import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const registerUser = async (userData) => {
    try {
        const response = await api.post('/register', userData);
        return response.data;
    } catch (error) {
        console.error("Registration error:", error);
        throw error;
    }
};

export const loginUser = async (biometricData) => {
    try {
        const response = await api.post('/login', biometricData);
        return response.data; // Should return token/user info
    } catch (error) {
        console.error("Login error:", error);
        throw error;
    }
};

export const getReputation = async (userId) => {
    try {
        const response = await api.get(`/reputation/${userId}`);
        return response.data;
    } catch (error) {
        console.error("Get reputation error:", error);
        throw error;
    }
};

export default api;
