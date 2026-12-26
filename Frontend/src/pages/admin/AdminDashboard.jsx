
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'
import '../../styles/admin.css'

function getStatusClass(status) {
  const normalizedStatus = status?.toLowerCase()

  if (normalizedStatus === 'resolved') return 'admin-status admin-status-active'
  if (normalizedStatus === 'in progress') return 'admin-report-status-progress'
  if (normalizedStatus === 'submitted') return 'admin-report-status-submitted'
  if (normalizedStatus === 'rejected') return 'admin-report-status-rejected'

  return 'admin-report-status-default'
}

function formatDate(date) {
  if (!date) return 'Date unavailable'

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) return 'Date unavailable'

  return parsedDate.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function AdminDashboard() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchReports() {
      try {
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

  const totalReports = reports.length

  const submitted = reports.filter(
    (report) => report.status?.toLowerCase() === 'submitted'
  ).length

  const inProgress = reports.filter(
    (report) => report.status?.toLowerCase() === 'in progress'
  ).length

  const resolved = reports.filter(
    (report) => report.status?.toLowerCase() === 'resolved'
  ).length

  const statistics = [
    {
      title: 'Total Reports',
      value: totalReports,
      description: 'All reports received',
      icon: '📋',
      className: 'admin-stat-highlight',
    },
    {
      title: 'Submitted',
      value: submitted,
      description: 'Awaiting review',
      icon: '📥',
    },
    {
      title: 'In Progress',
      value: inProgress,
      description: 'Currently being addressed',
      icon: '⚙️',
    },
    {
      title: 'Resolved',
      value: resolved,
      description: 'Successfully addressed',
      icon: '✓',
    },
  ]

  const recentReports = [...reports]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    )
    .slice(0, 5)

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <div>
          <p className="admin-eyebrow">
            CIVICTRACK GH / ADMINISTRATION
          </p>

          <h1>Administrator Dashboard</h1>

          <p className="admin-page-description">
            Monitor public infrastructure reports and review platform activity.
          </p>
        </div>

        <Link to="/admin/reports" className="admin-primary-button">
          Manage Reports <span aria-hidden="true">→</span>
        </Link>
      </header>

      <section className="admin-construction-notice">
        <span className="admin-construction-icon" aria-hidden="true">
          🚧
        </span>

        <div>
          <h2>Dashboard under construction</h2>
          <p>
            This dashboard currently provides report statistics and recent
            report activity. Additional administrative dashboard features
            are still being developed.
          </p>
        </div>
      </section>

      {loading ? (
        <div className="admin-panel admin-dashboard-message">
          <div className="admin-loading-indicator" aria-hidden="true" />
          <p>Loading dashboard data...</p>
        </div>
      ) : error ? (
        <div className="admin-dashboard-error" role="alert">
          <strong>Unable to load dashboard</strong>
          <p>{error}</p>
        </div>
      ) : (
        <>
          <section className="admin-dashboard-section">
            <div className="admin-section-heading">
              <div>
                <p className="admin-section-kicker">PLATFORM ACTIVITY</p>
                <h2>Report Overview</h2>
                <p>
                  A summary of reports submitted across the platform.
                </p>
              </div>
            </div>

            <div className="admin-stat-grid">
              {statistics.map((item) => (
                <article
                  key={item.title}
                  className={`admin-stat-card ${item.className || ''}`}
                >
                  <div className="admin-stat-top">
                    <span>{item.title}</span>
                    <span
                      className="admin-dashboard-stat-icon"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                  </div>

                  <p className="admin-stat-value">{item.value}</p>
                  <p className="admin-stat-description">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="admin-panel admin-dashboard-recent">
            <div className="admin-panel-heading">
              <div>
                <p className="admin-section-kicker">LATEST ACTIVITY</p>
                <h2>Recent Reports</h2>
                <p>
                  The five most recently submitted reports.
                </p>
              </div>

              <Link
                to="/admin/reports"
                className="admin-secondary-button"
              >
                View All Reports →
              </Link>
            </div>

            <div className="admin-table-scroll">
              <table className="admin-table admin-dashboard-table">
                <thead>
                  <tr>
                    <th>Report ID</th>
                    <th>Report Details</th>
                    <th>Location</th>
                    <th>Date Submitted</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {recentReports.length > 0 ? (
                    recentReports.map((report) => (
                      <tr key={report.id}>
                        <td className="admin-report-id">
                          #{report.id}
                        </td>

                        <td>
                          <span className="admin-dashboard-report-title">
                            {report.title || 'Untitled report'}
                          </span>
                        </td>

                        <td>{report.location || 'Not specified'}</td>

                        <td>{formatDate(report.createdAt)}</td>

                        <td>
                          <span className={getStatusClass(report.status)}>
                            {report.status || 'Unknown'}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="admin-table-message">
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
