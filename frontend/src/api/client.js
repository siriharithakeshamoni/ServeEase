import axios from 'axios'

// In development, Vite proxies /api to the backend (see vite.config.js).
// In production set VITE_API_URL to the deployed API address.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
})

// Turns an Axios error into a message that is safe and useful to show the user.
export const getErrorMessage = (error, fallback = 'Something went wrong. Please try again.') =>
  error?.response?.data?.message || (error?.request ? 'Cannot reach the server. Check your connection and try again.' : fallback)

export default api
