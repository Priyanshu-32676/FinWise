import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { authService } from '../services/api/authService'
import { getApiErrorMessage } from '../services/api/client'

const AuthContext = createContext(null)
const USER_STORAGE_KEY = 'finwise.auth.user'

function getStoredUser() {
  try {
    const storedUser = sessionStorage.getItem(USER_STORAGE_KEY)
    return storedUser ? JSON.parse(storedUser) : null
  } catch {
    sessionStorage.removeItem(USER_STORAGE_KEY)
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser)
  const [logoutNotice, setLogoutNotice] = useState('')
  const [logoutError, setLogoutError] = useState('')

  const login = useCallback(async (credentials) => {
    const authenticatedUser = await authService.login(credentials)
    sessionStorage.setItem(USER_STORAGE_KEY, JSON.stringify(authenticatedUser))
    setUser(authenticatedUser)
    setLogoutNotice('')
    setLogoutError('')
    return authenticatedUser
  }, [])

  const register = useCallback((details) => authService.register(details), [])

  const logout = useCallback(async () => {
    setLogoutError('')
    setLogoutNotice('')
    try {
      await authService.logout()
    } catch (requestError) {
      setLogoutError(`The server session could not be cleared: ${getApiErrorMessage(requestError)}`)
      return false
    }

    sessionStorage.removeItem(USER_STORAGE_KEY)
    setUser(null)
    setLogoutNotice('You have been securely signed out.')
    return true
  }, [])

  const clearLogoutError = useCallback(() => setLogoutError(''), [])
  const value = useMemo(
    () => ({ user, login, register, logout, logoutNotice, logoutError, clearLogoutError }),
    [user, login, register, logout, logoutNotice, logoutError, clearLogoutError],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider.')
  }
  return context
}
