import { useState } from 'react'
import AuthContext from './AuthContext'
import { clearAuthSession } from './AuthSession'

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const token = localStorage.getItem('civictrack_token')
      const savedUser = localStorage.getItem('civictrack_user')

      if (token && savedUser) {
        return JSON.parse(savedUser)
      }

      clearAuthSession()
      return null
    } catch {
      clearAuthSession()
      return null
    }
  })

  const isAuthenticated = Boolean(user)

  function login(userData) {
    localStorage.setItem('civictrack_user', JSON.stringify(userData))
    setUser(userData)
  }

  function logout() {
    clearAuthSession()
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider