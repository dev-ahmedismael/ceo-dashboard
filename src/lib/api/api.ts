import axios from "axios";
import { getLocaleFromPath } from "../utils/getLocaleFromPath";
import Cookies from "js-cookie";


const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api",
})

api.interceptors.request.use((config) => {
    const locale = getLocaleFromPath();

    if (locale) {
        config.headers["Accept-Language"] = locale;
    }

    return config;
});

api.interceptors.request.use((config) => {
    const token = Cookies.get("auth_token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;
