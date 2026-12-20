import { Outlet } from 'react-router-dom'
import DepartmentSidebar from '../../components/navigation/DepartmentSidebar'

function DepartmentLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      <DepartmentSidebar />

      <main className="flex-1 p-8">
        <Outlet />
      </main>

    </div>
  )
}

export default DepartmentLayout