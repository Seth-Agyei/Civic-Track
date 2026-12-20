import { Link } from 'react-router-dom'

function DepartmentSidebar() {
  return (
    <aside className="w-64 min-h-screen bg-green-900 text-white p-6">

      <h1 className="text-2xl font-bold mb-8">
        CivicTrack GH
      </h1>

      <nav className="flex flex-col gap-5">
        <Link to="/department/dashboard">
          Dashboard
        </Link>

        <Link to="/department/assigned-reports">
          Assigned Reports
        </Link>

        <Link to="/department/completed-reports">
          Completed Reports
        </Link>
      </nav>

    </aside>
  )
}

export default DepartmentSidebar