
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'
import '../../styles/track-report.css'

function TrackReports() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchReports() {
      try {
        setLoading(true)
        setError('')

        const response = await api.get('/reports/my-reports')
        const data = response.data.data

        setReports(Array.isArray(data) ? data : data?.reports || [])
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load your report tracking information.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
  }, [])

  function formatDate(date) {
    if (!date) return 'Date unavailable'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Date unavailable'
    }

    return parsedDate.toLocaleString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  function getStatusStyle(status) {
    switch (status?.toLowerCase()) {
      case 'submitted':
        return 'track-status-submitted'
      case 'under review':
        return 'track-status-under-review'
      case 'assigned':
        return 'track-status-assigned'
      case 'in progress':
        return 'track-status-in-progress'
      case 'resolved':
        return 'track-status-resolved'
      case 'rejected':
        return 'track-status-rejected'
      default:
        return 'track-status-default'
    }
  }

  return (
    <div className="track-reports-page">
      <header className="dashboard-header">
        <div>
          <h1>Track Reports</h1>
          <p>
            Follow the progress and status updates of your submitted
            infrastructure reports.
          </p>
        </div>

        <Link to="/citizen/my-reports" className="track-details-link">
          My Reports →
        </Link>
      </header>

      {loading ? (
        <section className="track-state">
          <p>Loading your report tracking information...</p>
        </section>
      ) : error ? (
        <section className="track-state track-state-error" role="alert">
          <h2>Unable to Load Reports</h2>
          <p>{error}</p>
        </section>
      ) : reports.length === 0 ? (
        <section className="track-state">
          <h2>No Reports to Track</h2>

          <p>
            Your submitted infrastructure reports and their progress
            updates will appear here.
          </p>

          <Link
            to="/citizen/submit-report"
            className="track-details-link"
          >
            Submit a Report →
          </Link>
        </section>
      ) : (
        <>
          <section className="track-summary">
            <div>
              <h2>Your Report Progress</h2>
              <p>
                Review the latest status and activity for each report.
              </p>
            </div>

            <span className="track-count">
              {reports.length} {reports.length === 1 ? 'Report' : 'Reports'}
            </span>
          </section>

          <div className="track-reports-list">
            {reports.map((report) => {
              const history = [...(report.statusHistory || [])].sort(
                (a, b) =>
                  new Date(a.createdAt) - new Date(b.createdAt)
              )

              return (
                <section
                  key={report.id}
                  className="track-report-card"
                >
                  <div className="track-report-header">
                    <div>
                      <p className="track-reference">
                        Report Reference: {report.referenceNumber || report.id}
                      </p>

                      <h3 className="track-report-title">
                        {report.title}
                      </h3>

                      <p className="track-reference">
                        {report.location || 'Location unavailable'}
                      </p>
                    </div>

                    <span
                      className={`track-status ${getStatusStyle(report.status)}`}
                    >
                      {report.status || 'Unknown'}
                    </span>
                  </div>

                  <div className="track-report-meta">
                    <div>
                      <p className="track-meta-label">Date Submitted</p>
                      <p className="track-meta-value">
                        {formatDate(report.createdAt)}
                      </p>
                    </div>

                    <div>
                      <p className="track-meta-label">Last Updated</p>
                      <p className="track-meta-value">
                        {formatDate(report.updatedAt)}
                      </p>
                    </div>
                  </div>

                  <div className="track-history">
                    <h4 className="track-history-title">
                      Status History
                    </h4>

                    {history.length > 0 ? (
                      <ol className="track-timeline">
                        {history.map((entry, index) => (
                          <li
                            key={entry.id || `${report.id}-${index}`}
                            className="track-timeline-item"
                          >
                            <span className="track-timeline-marker" />

                            <div className="track-timeline-content">
                              <p className="track-timeline-status">
                                {entry.newStatus}
                              </p>

                              <p className="track-timeline-date">
                                {formatDate(entry.createdAt)}
                              </p>

                              {entry.previousStatus &&
                                entry.previousStatus !== 'None' && (
                                  <p className="track-timeline-date">
                                    Previous status: {entry.previousStatus}
                                  </p>
                                )}

                              {entry.comment && (
                                <p className="track-timeline-comment">
                                  {entry.comment}
                                </p>
                              )}
                            </div>
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <p className="track-state">
                        No status history is available for this report yet.
                      </p>
                    )}
                  </div>

                  <div className="track-report-footer">
                    <Link
                      to={`/citizen/reports/${report.id}`}
                      className="track-details-link"
                    >
                      View Full Report Details →
                    </Link>
                  </div>
                </section>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}

export default TrackReports
