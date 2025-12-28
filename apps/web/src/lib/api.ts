import axios from "axios";
import { auth } from "./firebase";

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001",
});

api.interceptors.request.use(async (config) => {
    // 1. Try Firebase Auth
    const user = auth.currentUser;
    if (user) {
        const token = await user.getIdToken();
        config.headers.Authorization = `Bearer ${token}`;
    } else {
        // 2. Try Manual/Dev Token (if set)
        // Check if window is defined (client-side)
        if (typeof window !== "undefined") {
            const manualToken = localStorage.getItem("auth_token_manual");
            if (manualToken) {
                config.headers.Authorization = `Bearer ${manualToken}`;
            }
        }
    }
    return config;
});

export default api;
