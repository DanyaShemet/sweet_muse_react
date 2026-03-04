import { api } from './axios'

interface LoginCredentials {
  email: string
  password: string
}

interface LoginResponse {
  token: string
}

export const authAPI = {
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>('/auth/login', credentials)
    return response.data
  },

  saveToken: (token: string): void => {
    sessionStorage.setItem('authToken', token)
  },

  removeToken: (): void => {
    sessionStorage.removeItem('authToken')
  },

  getToken: (): string | null => {
    return sessionStorage.getItem('authToken')
  },

  isAuthenticated: (): boolean => {
    return !!sessionStorage.getItem('authToken')
  },
}

export default authAPI
