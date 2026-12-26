import { Outlet } from 'react-router-dom'
import AdminSidebar from '../../components/navigation/AdminSidebar'

function AdminLayout() {
  return (
    <div className="dashboard-layout">
      <AdminSidebar />

      <main className="dashboard-main">
        <div className="dashboard-content">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default AdminLayout