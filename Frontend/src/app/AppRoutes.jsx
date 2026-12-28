
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import ProtectedRoute from '../components/auth/ProtectedRoute'

import CitizenLayout from './layouts/CitizenLayout'
import AdminLayout from './layouts/AdminLayout'
import DepartmentLayout from './layouts/DepartmentLayout'

import Placeholder from '../pages/Placeholder'
import NotFound from '../pages/NotFound'

import Login from '../pages/auth/Login'
import Register from '../pages/auth/Register'

import CitizenDashboard from '../pages/citizen/CitizenDashboard'
import MyReports from '../pages/citizen/MyReports'
import ReportDetails from '../pages/citizen/ReportDetails'
import SubmitReport from '../pages/citizen/SubmitReport'

import AdminDashboard from '../pages/admin/AdminDashboard'
import ManageReports from '../pages/admin/ManageReports'
import ManageUsers from '../pages/admin/ManageUsers'

import ManageCategories from '../pages/admin/ManageCategories'
import ManageDepartments from '../pages/admin/ManageDepartments'

import DepartmentDashboard from '../pages/department/DepartmentDashboard';
import AssignedReports from '../pages/department/AssignedReports';
import CompletedReports from '../pages/department/CompletedReports';

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default Route */}
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        {/* Authentication Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Citizen Routes */}
        <Route element={<ProtectedRoute allowedRoles={['Citizen']} />}>
          <Route path="/citizen" element={<CitizenLayout />}>
            <Route
              path="dashboard"
              element={<CitizenDashboard />}
            />

            <Route
              path="submit-report"
              element={<SubmitReport />}
            />

            <Route
              path="my-reports"
              element={<MyReports />}
            />

            <Route
              path="reports/:reportId"
              element={<ReportDetails />}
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
        </Route>

        {/* Administrator Routes */}
        <Route element={<ProtectedRoute allowedRoles={['Administrator']} />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route
              path="dashboard"
              element={<AdminDashboard />}
            />

            <Route
              path="reports"
              element={<ManageReports />}
            />

            <Route
              path="users"
              element={<ManageUsers />}
            />

            <Route
             path="departments"
             element={<ManageDepartments />}
            />
            <Route
             path="categories"
             element={<ManageCategories />}
            />
          </Route>
        </Route>

        {/* Responsible Department Personnel Routes */}
        <Route
          element={
            <ProtectedRoute
              allowedRoles={['Responsible Department Personnel']}
            />
          }
        >
          <Route path="/department" element={<DepartmentLayout />}>
            <Route
              path="dashboard"
              element={<DepartmentDashboard />}
            />

            <Route
              path="assigned-reports"
              element={<AssignedReports />}
            />

            <Route
              path="completed-reports"
              element={<CompletedReports />}
            />
          </Route>
        </Route>

        {/* Unauthorized Access */}
        <Route
          path="/unauthorized"
          element={
            <Placeholder title="You are not authorized to access this page." />
          }
        />

        {/* Undefined Routes */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
