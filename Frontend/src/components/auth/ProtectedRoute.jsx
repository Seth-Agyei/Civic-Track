
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

function ProtectedRoute({ allowedRoles }) {

  const { user, isAuthenticated } = useAuth()
  const location = useLocation()

  // Redirect users who are not logged in to the login page
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    )
  }

  // Define the dashboard for each user role
  const dashboardRoutes = {
    Citizen: '/citizen/dashboard',
    Administrator: '/admin/dashboard',
    'Responsible Department Personnel': '/department/dashboard',
  }

  // Redirect users to their own dashboard if they lack permission
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <Navigate
        to={dashboardRoutes[user.role] || '/login'}
        replace
      />
    )
  }

  // Allow users with the correct role to access the requested page
  return <Outlet />
}

export default ProtectedRoute
