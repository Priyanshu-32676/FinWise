import { apiClient } from './client'

export const authService = {
  async login(credentials) {
    const response = await apiClient.post('/auth/login', credentials)
    return response.data
  },

  async register(details) {
    const response = await apiClient.post('/auth/register', details)
    return response.data
  },

  async logout() {
    await apiClient.post('/auth/logout')
  },
}
