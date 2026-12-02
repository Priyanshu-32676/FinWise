import axios from 'axios'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '/api'

export const apiClient = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  timeout: 15000,
})

export function getApiErrorMessage(error) {
  if (error.response?.status === 401) {
    return 'Your session has expired. Sign in again to continue.'
  }

  const data = error.response?.data
  if (typeof data === 'string' && data.trim()) {
    return data
  }

  if (data && typeof data === 'object') {
    const messages = Object.values(data)
      .filter((value) => typeof value === 'string' && value.trim())
      .join(' ')
    if (messages) {
      return messages
    }
  }

  if (error.message === 'Network Error') {
    return 'Could not reach FinWise. Check that the backend is running and try again.'
  }

  return error.message || 'Something went wrong. Please try again.'
}
