
import axios from 'axios'
import { clearAuthSession } from '../context/AuthSession'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Automatically attach the authentication token to protected requests.
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('civictrack_token')

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => Promise.reject(error)
)

// Handle expired or invalid authentication sessions.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status
    const requestUrl = error.config?.url || ''

    // Do not clear the session when login credentials are rejected.
    const isLoginRequest = requestUrl.includes('/auth/login')

    if (
     status === 401 &&
     !isLoginRequest &&
     error.config?.headers?.Authorization
     )
    {
      clearAuthSession()
      window.location.assign('/login')
    }

    return Promise.reject(error)
  }
)

export default api
