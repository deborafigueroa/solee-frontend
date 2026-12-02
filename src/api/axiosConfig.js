import axios from "axios";

// En producción, VITE_API_URL vale "/api" (Vercel reenvía al backend).
// En desarrollo local, si no existe la variable, se usa el backend local.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;