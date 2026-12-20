import { Link } from 'react-router-dom'

function CitizenSidebar() {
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
    </aside>
  )
}

export default CitizenSidebar