
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'

function MyReports() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchReports() {
      try {
        const response = await api.get('/reports/my-reports')
        const data = response.data.data

        setReports(
          Array.isArray(data) ? data : data?.reports || []
        )
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load your reports. Please try again.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
  }, [])

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case 'submitted':
        return 'bg-blue-100 text-blue-800'

      case 'in progress':
        return 'bg-amber-100 text-amber-800'

      case 'resolved':
        return 'bg-green-100 text-green-800'

      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const formatDate = (date) => {
    if (!date) return 'Not available'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Not available'
    }

    return parsedDate.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <div className="space-y-8">

      {/* Page heading */}
      <header className="dashboard-header">
        <div>
          <h1>My Reports</h1>

          <p>
            View your submitted infrastructure reports and monitor
            their progress.
          </p>
        </div>

        <Link
          to="/citizen/submit-report"
          className="inline-flex items-center justify-center rounded-lg bg-green-800 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
        >
          + Submit a Report
        </Link>
      </header>

      {/* Report statistics */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="dashboard-card">
          <p className="text-sm font-medium text-gray-500">
            Total Reports
          </p>

          <p className="dashboard-stat-value">
            {loading ? '—' : reports.length}
          </p>
        </div>

        <div className="dashboard-card">
          <p className="text-sm font-medium text-gray-500">
            In Progress
          </p>

          <p className="dashboard-stat-value text-amber-600">
            {loading
              ? '—'
              : reports.filter(
                  (report) => report.status === 'In Progress'
                ).length}
          </p>
        </div>

        <div className="dashboard-card">
          <p className="text-sm font-medium text-gray-500">
            Resolved
          </p>

          <p className="dashboard-stat-value text-green-700">
            {loading
              ? '—'
              : reports.filter(
                  (report) => report.status === 'Resolved'
                ).length}
          </p>
        </div>
      </section>

      {/* Reports table */}
      <section className="dashboard-card">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800">
            All Reports
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            A record of the infrastructure issues you have reported.
          </p>
        </div>

        {loading ? (
          <div className="py-16 text-center text-gray-500">
            Loading your reports...
          </div>
        ) : error ? (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-5 py-10 text-center text-sm text-red-700"
          >
            {error}
          </div>
        ) : reports.length > 0 ? (
          <div className="dashboard-table-wrapper">
            <table className="dashboard-table min-w-[750px]">
              <thead>
                <tr>
                  <th>Report</th>
                  <th>Location</th>
                  <th>Date Submitted</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {reports.map((report) => (
                  <tr key={report.id}>
                    <td>
                      <p className="font-semibold text-gray-800">
                        {report.title}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {report.referenceNumber || report.id}
                      </p>
                    </td>

                    <td>
                      {report.location || 'Not specified'}
                    </td>

                    <td>
                      {formatDate(report.createdAt)}
                    </td>

                    <td>
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(report.status)}`}
                      >
                        {report.status || 'Unknown'}
                      </span>
                    </td>

                    <td>
                      <Link
                        to={`/citizen/reports/${report.id}`}
                        className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
                      >
                        View Details →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-5 py-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
              <span className="text-2xl text-green-800">
                !
              </span>
            </div>

            <h3 className="mt-5 text-lg font-semibold text-gray-800">
              No Reports Yet
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
              You have not submitted any infrastructure reports.
              Once you submit a report, it will appear here so you
              can monitor its progress.
            </p>

            <Link
              to="/citizen/submit-report"
              className="mt-6 inline-flex rounded-lg bg-green-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
            >
              Submit a Report
            </Link>
          </div>
        )}
      </section>
    </div>
  )
}

export default MyReports
