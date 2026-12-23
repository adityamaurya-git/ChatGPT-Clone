import axios from 'axios'

// Empty means same origin (Vercel, or the Vite dev proxy). Set VITE_API_URL only for a separate backend.
export const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export const instance = axios.create({
    baseURL: API_URL,
    withCredentials: true,
})
