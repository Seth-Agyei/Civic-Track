import { NavLink, useNavigate } from 'react-router-dom'
import useAuth from '../../context/useAuth'

function CitizenSidebar() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <aside className="dashboard-sidebar">
      <div className="dashboard-brand">
        <h1>CivicTrack GH</h1>
        <p>CITIZEN PORTAL</p>
      </div>

      <nav className="dashboard-nav">
        <NavLink to="/citizen/dashboard">
          Dashboard
        </NavLink>

        <NavLink to="/citizen/submit-report">
          Submit Report
        </NavLink>

        <NavLink to="/citizen/my-reports">
          My Reports
        </NavLink>

        <NavLink to="/citizen/track-reports">
          Track Reports
        </NavLink>

        <NavLink to="/citizen/notifications">
          Notifications
        </NavLink>

        <NavLink to="/citizen/profile">
          My Profile
        </NavLink>
      </nav>

      <button
        type="button"
        onClick={handleLogout}
        className="dashboard-logout"
      >
        Logout
      </button>
    </aside>
  )
}

export default CitizenSidebar