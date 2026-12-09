import axios from 'axios';

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '');
const apiBaseUrl = configuredApiUrl
    ? `${configuredApiUrl}${/\/api$/i.test(configuredApiUrl) ? '' : '/api'}`
    : import.meta.env.DEV
        ? 'http://localhost:5000/api'
        : '/api';

const api = axios.create({
    baseURL: apiBaseUrl,
    headers: {
        'Content-Type': 'application/json'
    },
    withCredentials: true
});

// Automatically attach JWT to protected requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('pulseworks_token');

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

export default api;