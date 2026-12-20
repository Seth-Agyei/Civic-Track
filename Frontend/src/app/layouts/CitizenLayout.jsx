import { Outlet } from 'react-router-dom'
import CitizenSidebar from '../../components/navigation/CitizenSidebar'

function CitizenLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      <CitizenSidebar />

      <main className="flex-1 p-8">
        <Outlet />
      </main>

    </div>
  )
}

export default CitizenLayout