
import { useState } from 'react'
import AuthContext from './AuthContext'

function AuthProvider({ children }) {
  // Restore the previous login session when the application starts.
  const [user, setUser] = useState(() => {
    try {
      const token = localStorage.getItem('civictrack_token')
      const savedUser = localStorage.getItem('civictrack_user')

      if (token && savedUser) {
        return JSON.parse(savedUser)
      }

      return null
    } catch {
      localStorage.removeItem('civictrack_token')
      localStorage.removeItem('civictrack_user')
      return null
    }
  })

  const isAuthenticated = Boolean(user)

  // Save the authenticated user.
  function login(userData) {
    localStorage.setItem('civictrack_user', JSON.stringify(userData))
    setUser(userData)
  }

  // Clear the authentication session.
  function logout() {
    localStorage.removeItem('civictrack_token')
    localStorage.removeItem('civictrack_user')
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
