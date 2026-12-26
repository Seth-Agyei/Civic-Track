
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'

function AdminDashboard() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch all reports from the backend
  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await api.get('/reports')

        const reportData = response.data.data

        setReports(Array.isArray(reportData) ? reportData : [])
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load reports. Please try again.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
  }, [])

  // Calculate dashboard statistics
  const totalReports = reports.length

  const submitted = reports.filter(
    (report) => report.status === 'Submitted'
  ).length

  const inProgress = reports.filter(
    (report) => report.status === 'In Progress'
  ).length

  const resolved = reports.filter(
    (report) => report.status === 'Resolved'
  ).length

  const statistics = [
    {
      title: 'Total Reports',
      value: totalReports,
      color: 'bg-blue-100 text-blue-800',
    },
    {
      title: 'Submitted',
      value: submitted,
      color: 'bg-yellow-100 text-yellow-800',
    },
    {
      title: 'In Progress',
      value: inProgress,
      color: 'bg-orange-100 text-orange-800',
    },
    {
      title: 'Resolved',
      value: resolved,
      color: 'bg-green-100 text-green-800',
    },
  ]

  // Display the five most recent reports
  const recentReports = [...reports]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    )
    .slice(0, 5)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Administrator Dashboard
        </h1>

        <p className="mt-2 text-gray-600">
          Monitor and manage public infrastructure reports across the platform.
        </p>
      </div>

      {loading ? (
        <div className="rounded-xl bg-white p-8 text-center text-gray-600 shadow-sm">
          Loading dashboard data...
        </div>
      ) : error ? (
        <div className="rounded-xl bg-red-50 p-6 text-red-700">
          {error}
        </div>
      ) : (
        <>
          {/* Dashboard statistics */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {statistics.map((item) => (
              <div
                key={item.title}
                className="rounded-xl bg-white p-6 shadow-sm"
              >
                <p className="text-sm font-medium text-gray-500">
                  {item.title}
                </p>

                <p className="mt-3 text-3xl font-bold text-gray-800">
                  {item.value}
                </p>

                <span
                  className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${item.color}`}
                >
                  Reports
                </span>
              </div>
            ))}
          </div>

          {/* Recent reports */}
          <section className="rounded-xl bg-white p-6 shadow-sm">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Recent Reports
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Latest reports submitted by citizens.
                </p>
              </div>

              <Link
                to="/admin/reports"
                className="rounded-lg bg-green-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700"
              >
                Manage All Reports
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b bg-gray-50 text-gray-600">
                  <tr>
                    <th className="px-4 py-3">Report ID</th>
                    <th className="px-4 py-3">Report</th>
                    <th className="px-4 py-3">Location</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {recentReports.length > 0 ? (
                    recentReports.map((report) => (
                      <tr key={report.id}>
                        <td className="px-4 py-4 font-medium text-gray-700">
                          {report.id}
                        </td>

                        <td className="px-4 py-4 text-gray-800">
                          {report.title}
                        </td>

                        <td className="px-4 py-4 text-gray-600">
                          {report.location || 'Not specified'}
                        </td>

                        <td className="px-4 py-4">
                          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                            {report.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="4"
                        className="px-4 py-8 text-center text-gray-500"
                      >
                        No reports have been submitted yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  )
}

export default AdminDashboard
