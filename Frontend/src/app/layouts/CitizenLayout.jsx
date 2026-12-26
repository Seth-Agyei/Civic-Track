import { Outlet } from 'react-router-dom'
import CitizenSidebar from '../../components/navigation/CitizenSidebar'

function CitizenLayout() {
  return (
    <div className="dashboard-layout">
      <CitizenSidebar />

      <main className="dashboard-main">
        <div className="dashboard-content">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default CitizenLayout