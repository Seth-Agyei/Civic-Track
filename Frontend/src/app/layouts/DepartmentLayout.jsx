import { Outlet } from 'react-router-dom'
import DepartmentSidebar from '../../components/navigation/DepartmentSidebar'

function DepartmentLayout() {
  return (
    <div className="dashboard-layout">
      <DepartmentSidebar />

      <main className="dashboard-main">
        <div className="dashboard-content">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default DepartmentLayout