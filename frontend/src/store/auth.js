import { create } from 'zustand'
import { api } from '../lib/api'

export const useAuthStore = create((set, get) => ({
  user: null,
  token: null,
  isLoading: false,
  error: null,

  init: () => {
    try {
      const token = localStorage.getItem('token') || sessionStorage.getItem('token')
      if (token) {
        set({ token })
      }
    } catch (_) {}
  },

  login: async ({ username, password, remember }) => {
    set({ isLoading: true, error: null })
    try {
      const { data } = await api.post('/api/auth/login', { username, password })
      const token = data?.token
      if (remember) {
        localStorage.setItem('token', token)
        sessionStorage.removeItem('token')
      } else {
        sessionStorage.setItem('token', token)
        localStorage.removeItem('token')
      }
      set({ token, user: data?.user ?? null })
      return true
    } catch (error) {
      const message = error?.response?.data?.message || error?.response?.data?.error || 'Error al iniciar sesión'
      set({ error: message })
      return false
    } finally {
      set({ isLoading: false })
    }
  },

  register: async (payload) => {
    set({ isLoading: true, error: null })
    try {
      const { data } = await api.post('/api/auth/register', payload)
      return data
    } catch (error) {
      const message = error?.response?.data?.message || error?.response?.data?.error || 'Error al registrar usuario'
      set({ error: message })
      return null
    } finally {
      set({ isLoading: false })
    }
  },

  logout: () => {
    try {
      localStorage.removeItem('token')
      sessionStorage.removeItem('token')
    } catch (_) {}
   	set({ token: null, user: null })
  },
}))


