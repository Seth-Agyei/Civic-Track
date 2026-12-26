
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'

function CitizenDashboard() {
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
          'Unable to load your reports.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
  }, [])

  const inProgress = reports.filter(
    (report) => report.status === 'In Progress'
  ).length

  const resolved = reports.filter(
    (report) => report.status === 'Resolved'
  ).length

  const summaryCards = [
    {
      title: 'Total Reports',
      value: reports.length,
      description: 'All reports submitted',
      icon: '📋',
      color: 'green',
    },
    {
      title: 'In Progress',
      value: inProgress,
      description: 'Reports being addressed',
      icon: '🔄',
      color: 'amber',
    },
    {
      title: 'Resolved',
      value: resolved,
      description: 'Successfully completed',
      icon: '✓',
      color: 'blue',
    },
  ]

  function getStatusStyle(status) {
    switch (status?.toLowerCase()) {
      case 'resolved':
        return 'bg-green-100 text-green-800'

      case 'in progress':
        return 'bg-amber-100 text-amber-800'

      case 'submitted':
        return 'bg-blue-100 text-blue-800'

      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="space-y-8">

      {/* Page heading */}
      <header className="dashboard-header">
        <div>
          <h1>Citizen Dashboard</h1>

          <p>
            Welcome to CivicTrack GH. Monitor your infrastructure
            reports and follow their progress.
          </p>
        </div>

        <Link
          to="/citizen/submit-report"
          className="inline-flex items-center justify-center rounded-lg bg-green-800 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
        >
          + Submit a Report
        </Link>
      </header>

      {/* Error notification */}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {/* Summary cards */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {summaryCards.map((card) => (
          <div
            key={card.title}
            className="dashboard-card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  {card.title}
                </p>

                <p className="dashboard-stat-value">
                  {loading ? '—' : card.value}
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  {card.description}
                </p>
              </div>

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${
                  card.color === 'green'
                    ? 'bg-green-100 text-green-800'
                    : card.color === 'amber'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-blue-100 text-blue-800'
                }`}
              >
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Recent reports */}
      <section className="dashboard-card">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-gray-800">
              Recent Reports
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Your five most recently submitted infrastructure reports.
            </p>
          </div>

          <Link
            to="/citizen/my-reports"
            className="inline-flex items-center justify-center rounded-lg border border-green-800 px-4 py-2.5 text-sm font-semibold text-green-800 transition hover:bg-green-50"
          >
            View All Reports
          </Link>
        </div>

        {loading ? (
          <p className="py-10 text-center text-gray-500">
            Loading your reports...
          </p>
        ) : error ? (
          <p className="py-10 text-center text-red-600">
            Could not load reports.
          </p>
        ) : reports.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-5 py-12 text-center">
            <div className="mb-3 text-3xl">📋</div>

            <h3 className="font-semibold text-gray-800">
              No reports yet
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              When you submit an infrastructure report, it will
              appear here.
            </p>

            <Link
              to="/citizen/submit-report"
              className="mt-5 inline-flex rounded-lg bg-green-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
            >
              Submit Your First Report
            </Link>
          </div>
        ) : (
          <div className="dashboard-table-wrapper">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Report Title</th>
                  <th>Location</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {[...reports]
                  .sort(
                    (a, b) =>
                      new Date(b.createdAt) -
                      new Date(a.createdAt)
                  )
                  .slice(0, 5)
                  .map((report) => (
                    <tr key={report.id}>
                      <td>
                        <span className="font-semibold text-gray-800">
                          {report.title}
                        </span>
                      </td>

                      <td>
                        {report.location || 'Not specified'}
                      </td>

                      <td>
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(report.status)}`}
                        >
                          {report.status || 'Unknown'}
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

    </div>
  )
}

export default CitizenDashboard
