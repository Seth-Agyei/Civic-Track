import { Link } from 'react-router-dom'

function AdminSidebar() {
  return (
    <aside className="w-64 min-h-screen bg-green-900 text-white p-6">

      <h1 className="text-2xl font-bold mb-8">
        CivicTrack GH
      </h1>

      <nav className="flex flex-col gap-5">
        <Link to="/admin/dashboard">Dashboard</Link>
        <Link to="/admin/reports">Manage Reports</Link>
        <Link to="/admin/users">Manage Users</Link>
        <Link to="/admin/departments">Manage Departments</Link>
        <Link to="/admin/categories">Manage Categories</Link>
      </nav>

    </aside>
  )
}

export default AdminSidebar