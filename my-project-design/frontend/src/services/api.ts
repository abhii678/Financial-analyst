import axios from 'axios';

// API base URL - backend runs on port 8000
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptors to add auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Handle 401 Unauthorized errors (e.g., token expired)
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            // We can't use useNavigate here, but we can clear the state 
            // and the AuthProvider will pick it up or we can redirect manually
            // window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authApi = {
    register: (data: { email: string; password: string; full_name?: string }) =>
        api.post('/api/auth/register', data),
    login: (data: { email: string; password: string }) =>
        api.post('/api/auth/login', data),
    getMe: () => api.get('/api/auth/me'),
    logout: () => {
        localStorage.removeItem('token');
        return api.post('/api/auth/logout');
    },
};

// Stock Market API
export const stocksApi = {
    getStocks: (symbols?: string) =>
        api.get('/api/stocks', { params: symbols ? { symbols } : undefined }),
    getQuote: (symbol: string) => api.get(`/api/stocks/quote/${symbol}`),
    getMarketOverview: () => api.get('/api/stocks/market/overview'),
};

// Portfolio API
export const portfolioApi = {
    getPortfolios: () => api.get('/api/portfolios'),
    createPortfolio: (data: { name: string; description?: string; currency?: string }) =>
        api.post('/api/portfolios', data),
    getPortfolio: (id: number) => api.get(`/api/portfolios/${id}`),
    getHoldings: (portfolioId: number) => api.get(`/api/portfolios/${portfolioId}/holdings`),
    addHolding: (portfolioId: number, data: { symbol: string; quantity: number; average_cost: number }) =>
        api.post(`/api/portfolios/${portfolioId}/holdings`, data),
};

// Watchlist API
export const watchlistApi = {
    getWatchlists: () => api.get('/api/watchlists'),
    createWatchlist: (data: { name: string; symbols?: string[] }) =>
        api.post('/api/watchlists', data),
    updateWatchlist: (id: number, data: { name?: string; symbols?: string[] }) =>
        api.put(`/api/watchlists/${id}`, data),
    deleteWatchlist: (id: number) => api.delete(`/api/watchlists/${id}`),
};

// AI Chat API
export const aiApi = {
    chat: (message: string, history: { role: string; content: string }[] = [], context?: any) =>
        api.post('/api/ai/chat', { message, conversation_history: history, context }),
};

export default api;
