import { NavLink, useNavigate } from 'react-router-dom'
import useAuth from '../../context/useAuth'

function DepartmentSidebar() {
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
        <p>DEPARTMENT PORTAL</p>
      </div>

      <nav className="dashboard-nav">
        <NavLink to="/department/dashboard">
          Dashboard
        </NavLink>

        <NavLink to="/department/assigned-reports">
          Assigned Reports
        </NavLink>

        <NavLink to="/department/completed-reports">
          Completed Reports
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

export default DepartmentSidebar