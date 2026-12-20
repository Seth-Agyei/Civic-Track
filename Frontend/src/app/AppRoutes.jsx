
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import CitizenLayout from './layouts/CitizenLayout'
import AdminLayout from './layouts/AdminLayout'
import DepartmentLayout from './layouts/DepartmentLayout'

import Placeholder from '../pages/Placeholder'
import NotFound from '../pages/NotFound'

import Login from '../pages/auth/Login'
import Register from '../pages/auth/Register'

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Authentication Routes */}
       <Route 
         path="/login" element={<Login />} 
       />
        
        <Route 
         path="/register" element={<Register />} 
        />

        {/* Citizen Routes */}
        <Route path="/citizen" element={<CitizenLayout />}>
          <Route
            path="dashboard"
            element={<Placeholder title="Citizen Dashboard" />}
          />

          <Route
            path="submit-report"
            element={<Placeholder title="Submit Report" />}
          />

          <Route
            path="my-reports"
            element={<Placeholder title="My Reports" />}
          />

          <Route
            path="track-reports"
            element={<Placeholder title="Track Reports" />}
          />

          <Route
            path="notifications"
            element={<Placeholder title="Notifications" />}
          />

          <Route
            path="profile"
            element={<Placeholder title="My Profile" />}
          />
        </Route>

        {/* Administrator Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route
            path="dashboard"
            element={<Placeholder title="Administrator Dashboard" />}
          />

          <Route
            path="reports"
            element={<Placeholder title="Manage Reports" />}
          />

          <Route
            path="users"
            element={<Placeholder title="Manage Users" />}
          />

          <Route
            path="departments"
            element={<Placeholder title="Manage Departments" />}
          />

          <Route
            path="categories"
            element={<Placeholder title="Manage Categories" />}
          />
        </Route>

        {/* Responsible Department Personnel Routes */}
        <Route path="/department" element={<DepartmentLayout />}>
          <Route
            path="dashboard"
            element={<Placeholder title="Department Dashboard" />}
          />

          <Route
            path="assigned-reports"
            element={<Placeholder title="Assigned Reports" />}
          />

          <Route
            path="completed-reports"
            element={<Placeholder title="Completed Reports" />}
          />
        </Route>

        {/* Undefined Routes */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
