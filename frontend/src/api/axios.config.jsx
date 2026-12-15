import axios from 'axios'

// Backend URL: set VITE_API_URL in Vercel (Project Settings -> Environment Variables).
export const API_URL = (import.meta.env.VITE_API_URL || "https://chatgpt-clone-ped1.onrender.com").replace(/\/$/, "");

export const instance = axios.create({
    baseURL: API_URL,
    withCredentials: true,
})
