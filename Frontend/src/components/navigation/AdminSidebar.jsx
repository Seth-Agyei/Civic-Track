import { NavLink, useNavigate } from 'react-router-dom'
import useAuth from '../../context/useAuth'

function AdminSidebar() {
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
        <p>ADMIN PORTAL</p>
      </div>

      <nav className="dashboard-nav">
        <NavLink to="/admin/dashboard">
          Dashboard
        </NavLink>

        <NavLink to="/admin/reports">
          Manage Reports
        </NavLink>

        <NavLink to="/admin/users">
          Manage Users
        </NavLink>

        <NavLink to="/admin/departments">
          Manage Departments
        </NavLink>

        <NavLink to="/admin/categories">
          Manage Categories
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

export default AdminSidebar