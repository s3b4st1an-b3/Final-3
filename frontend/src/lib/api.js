import axios from 'axios'

const API_BASE_URL = 'https://final-3-lb25.onrender.com'

export const api = axios.create({
  baseURL: API_BASE_URL,
})

api.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  } catch (_) {}
  return config
})

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error?.response?.status === 401) {
      // token inválido/expirado
      // opcional: redirigir o limpiar sesión desde quien consuma
    }
    return Promise.reject(error)
  }
)

export const setTokenPersistence = (target = 'local') => {
  const from = target === 'session' ? sessionStorage : localStorage
  const toClear = target === 'session' ? localStorage : sessionStorage
  const token = from.getItem('token')
  if (token) {
    toClear.removeItem('token')
  }
}


