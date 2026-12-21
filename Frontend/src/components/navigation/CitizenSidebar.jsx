
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

function CitizenSidebar() {

  const { logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <aside className="w-64 min-h-screen bg-green-900 text-white p-6">

      <h1 className="text-2xl font-bold mb-8">
        CivicTrack GH
      </h1>

      <nav className="flex flex-col gap-5">
        <Link to="/citizen/dashboard">Dashboard</Link>
        <Link to="/citizen/submit-report">Submit Report</Link>
        <Link to="/citizen/my-reports">My Reports</Link>
        <Link to="/citizen/track-reports">Track Reports</Link>
        <Link to="/citizen/notifications">Notifications</Link>
        <Link to="/citizen/profile">My Profile</Link>
      </nav>

      <button
        type="button"
        onClick={handleLogout}
        className="mt-10 w-full rounded-lg bg-green-800 px-4 py-3 text-left font-medium transition hover:bg-green-700"
      >
        Logout
      </button>

    </aside>
  )
}

export default CitizenSidebar
