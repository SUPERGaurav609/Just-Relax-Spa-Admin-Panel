import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL;

if (!API_BASE_URL) {
  console.warn("VITE_API_URL is not set in .env. Please configure your environment variables.");
}

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("spa_admin_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  login: async (username, password) => {
    const res = await api.post("/api/auth/login", { username, password });
    if (res.data.success && res.data.token) {
      localStorage.setItem("spa_admin_token", res.data.token);
      localStorage.setItem("spa_admin_user", JSON.stringify(res.data.user));
    }
    return res.data;
  },
  logout: () => {
    localStorage.removeItem("spa_admin_token");
    localStorage.removeItem("spa_admin_user");
  },
  getCurrentUser: () => {
    const raw = localStorage.getItem("spa_admin_user");
    return raw ? JSON.parse(raw) : null;
  },
  isAuthenticated: () => {
    return !!localStorage.getItem("spa_admin_token");
  },
  changePassword: async (currentPassword, newPassword) => {
    const res = await api.post("/api/auth/change-password", {
      currentPassword,
      newPassword,
    });
    return res.data;
  },
};

export const enquiryService = {
  getEnquiries: async (params = {}) => {
    const res = await api.get("/api/enquiries", { params });
    return res.data;
  },
  updateStatus: async (id, status) => {
    const res = await api.patch(`/api/enquiries/${id}`, { status });
    return res.data;
  },
  deleteEnquiry: async (id) => {
    const res = await api.delete(`/api/enquiries/${id}`);
    return res.data;
  },
  getStats: async () => {
    const res = await api.get("/api/stats");
    return res.data;
  },
};

export default api;
