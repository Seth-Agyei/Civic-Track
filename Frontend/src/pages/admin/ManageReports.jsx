
import { useEffect, useMemo, useState } from 'react'
import api from '../../services/api'
import '../../styles/admin.css'

const statuses = [
  'Submitted',
  'Under Review',
  'Assigned',
  'In Progress',
  'Resolved',
  'Rejected',
]

function getResponseData(response) {
  return response.data?.data ?? []
}

function getLatestAssignment(report) {
  const assignments = report.assignments ?? []

  return assignments.length > 0
    ? assignments[assignments.length - 1]
    : null
}

function getStatusClass(status) {
  switch (status) {
    case 'Submitted':
      return 'admin-report-status-submitted'
    case 'Under Review':
      return 'admin-report-status-review'
    case 'Assigned':
      return 'admin-report-status-assigned'
    case 'In Progress':
      return 'admin-report-status-progress'
    case 'Resolved':
      return 'admin-report-status-resolved'
    case 'Rejected':
      return 'admin-report-status-rejected'
    default:
      return 'admin-report-status-default'
  }
}

function formatDate(date) {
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

function ManageReports() {
  const [reports, setReports] = useState([])
  const [personnel, setPersonnel] = useState([])

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [selectedReport, setSelectedReport] = useState(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [savingReportId, setSavingReportId] = useState(null)

  useEffect(() => {
    let isMounted = true

    async function loadData() {
      try {
        setLoading(true)
        setError('')

        const [reportsResponse, usersResponse] = await Promise.all([
          api.get('/reports'),
          api.get('/users'),
        ])

        if (!isMounted) return

        const reportData = getResponseData(reportsResponse)
        const userData = getResponseData(usersResponse)

        setReports(Array.isArray(reportData) ? reportData : [])

        const departmentPersonnel = Array.isArray(userData)
          ? userData.filter(
              (user) =>
                user.role?.name === 'Responsible Department Personnel' &&
                user.status === 'active' &&
                user.departmentPersonnel
            )
          : []

        setPersonnel(departmentPersonnel)
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message ||
              'Unable to load reports. Please try again.'
          )
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadData()

    return () => {
      isMounted = false
    }
  }, [])

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const searchTerm = search.trim().toLowerCase()

      const searchValues = [
        report.id,
        report.title,
        report.location,
        report.district,
        report.category?.name,
      ]

      const matchesSearch = searchValues.some((value) =>
        String(value ?? '').toLowerCase().includes(searchTerm)
      )

      const matchesStatus =
        statusFilter === 'All' || report.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [reports, search, statusFilter])

  function getAssignedPersonnel(report) {
    const assignment = getLatestAssignment(report)

    if (!assignment) return null

    return personnel.find(
      (user) =>
        String(user.departmentPersonnel.userId) ===
        String(assignment.assignTo)
    )
  }

  async function handleAssign(reportId, userId) {
    if (!userId) return

    try {
      setSavingReportId(reportId)
      setError('')

      const assignedUser = personnel.find(
        (user) => String(user.id) === String(userId)
      )

      if (!assignedUser?.departmentPersonnel) {
        setError('The selected user has no department personnel record.')
        return
      }

      await api.post(`/reports/${reportId}/assign`, {
        assignTo: assignedUser.departmentPersonnel.userId,
      })

      const response = await api.get('/reports')
      const updatedReports = getResponseData(response)

      setReports(Array.isArray(updatedReports) ? updatedReports : [])

      setSelectedReport((current) => {
        if (!current || String(current.id) !== String(reportId)) {
          return current
        }

        return (
          updatedReports.find(
            (report) => String(report.id) === String(reportId)
          ) ?? current
        )
      })
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to assign this report. Please try again.'
      )
    } finally {
      setSavingReportId(null)
    }
  }

  async function handleStatusUpdate(reportId, newStatus) {
    try {
      setSavingReportId(reportId)
      setError('')

      await api.patch(`/reports/${reportId}/status`, {
        status: newStatus,
        comment: `Status updated to ${newStatus} by Administrator.`,
      })

      setReports((currentReports) =>
        currentReports.map((report) =>
          String(report.id) === String(reportId)
            ? { ...report, status: newStatus }
            : report
        )
      )

      setSelectedReport((current) =>
        current && String(current.id) === String(reportId)
          ? { ...current, status: newStatus }
          : current
      )
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to update report status. Please try again.'
      )
    } finally {
      setSavingReportId(null)
    }
  }

  const totalReports = reports.length
  const submittedReports = reports.filter(
    (report) => report.status === 'Submitted'
  ).length
  const activeReports = reports.filter(
    (report) => report.status === 'In Progress'
  ).length
  const resolvedReports = reports.filter(
    (report) => report.status === 'Resolved'
  ).length

  const selectedAssignedUser = selectedReport
    ? getAssignedPersonnel(selectedReport)
    : null

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <div>
          <span className="admin-eyebrow">REPORT ADMINISTRATION</span>
          <h1>Manage Reports</h1>
          <p>
            Review citizen reports, assign responsible personnel and monitor
            progress.
          </p>
        </div>
      </header>

      {error && (
        <div role="alert" className="admin-alert admin-alert-error">
          {error}
        </div>
      )}

      <section className="admin-stat-grid">
        <article className="admin-stat-card">
          <span className="admin-stat-label">Total Reports</span>
          <strong>{totalReports}</strong>
          <span className="admin-stat-note">All submitted reports</span>
        </article>

        <article className="admin-stat-card">
          <span className="admin-stat-label">Submitted</span>
          <strong>{submittedReports}</strong>
          <span className="admin-stat-note">Awaiting review</span>
        </article>

        <article className="admin-stat-card">
          <span className="admin-stat-label">In Progress</span>
          <strong>{activeReports}</strong>
          <span className="admin-stat-note">Currently being addressed</span>
        </article>

        <article className="admin-stat-card admin-stat-highlight">
          <span className="admin-stat-label">Resolved</span>
          <strong>{resolvedReports}</strong>
          <span className="admin-stat-note">Successfully addressed</span>
        </article>
      </section>

      <section className="admin-panel">
        <div className="admin-panel-heading">
          <div>
            <span className="admin-section-kicker">REPORT DIRECTORY</span>
            <h2>All Reports</h2>
            <p>Search, filter, assign and update submitted reports.</p>
          </div>
        </div>

        <div className="admin-report-filters">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by ID, title, category or location..."
            aria-label="Search reports"
          />

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter reports by status"
          >
            <option value="All">All statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="admin-report-count">
          Showing <strong>{filteredReports.length}</strong> of{' '}
          <strong>{reports.length}</strong> reports
        </div>

        <div className="admin-table-scroll">
          <table className="admin-table admin-reports-table">
            <thead>
              <tr>
                <th>Report ID</th>
                <th>Report Details</th>
                <th>Location</th>
                <th>Department / Personnel</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6">
                    <p className="admin-table-message">Loading reports...</p>
                  </td>
                </tr>
              ) : filteredReports.length === 0 ? (
                <tr>
                  <td colSpan="6">
                    <p className="admin-table-message">
                      {reports.length === 0
                        ? 'No reports have been submitted yet.'
                        : 'No reports match your search or selected filter.'}
                    </p>
                  </td>
                </tr>
              ) : (
                filteredReports.map((report) => {
                  const assignedUser = getAssignedPersonnel(report)
                  const isSaving = savingReportId === report.id

                  return (
                    <tr key={report.id}>
                      <td className="admin-report-id">{report.id}</td>

                      <td>
                        <p className="admin-user-name">{report.title}</p>
                        <span className="admin-report-category">
                          {report.category?.name || 'Uncategorized'}
                        </span>
                      </td>

                      <td>
                        {report.location || report.district || 'Not provided'}
                      </td>

                      <td>
                        <select
                          aria-label={`Assign personnel for report ${report.id}`}
                          value={assignedUser?.id ?? ''}
                          disabled={isSaving || personnel.length === 0}
                          onChange={(event) =>
                            handleAssign(report.id, event.target.value)
                          }
                          className="admin-report-select"
                        >
                          <option value="">
                            {personnel.length === 0
                              ? 'No personnel available'
                              : 'Select personnel'}
                          </option>

                          {personnel.map((user) => (
                            <option key={user.id} value={user.id}>
                              {user.firstName} {user.lastName}
                              {' — '}
                              {user.departmentPersonnel.department?.name ||
                                'Department not assigned'}
                            </option>
                          ))}
                        </select>

                        {assignedUser && (
                          <p className="admin-report-department">
                            {assignedUser.departmentPersonnel.department?.name}
                          </p>
                        )}
                      </td>

                      <td>
                        <select
                          aria-label={`Update status for report ${report.id}`}
                          value={report.status}
                          disabled={isSaving}
                          onChange={(event) =>
                            handleStatusUpdate(report.id, event.target.value)
                          }
                          className={`admin-report-status-select ${getStatusClass(report.status)}`}
                        >
                          {statuses.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td>
                        <button
                          type="button"
                          onClick={() => setSelectedReport(report)}
                          className="admin-report-details-button"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedReport && (
        <div
          className="admin-modal-backdrop"
          onClick={() => setSelectedReport(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-details-title"
            className="admin-report-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="admin-report-modal-header">
              <div>
                <span className="admin-section-kicker">REPORT DETAILS</span>
                <p className="admin-report-modal-id">{selectedReport.id}</p>
                <h2 id="report-details-title">{selectedReport.title}</h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedReport(null)}
                aria-label="Close report details"
                className="admin-modal-close"
              >
                &times;
              </button>
            </div>

            <div className="admin-report-modal-content">
              <div className="admin-detail-item">
                <span>Category</span>
                <p>{selectedReport.category?.name || 'Not available'}</p>
              </div>

              <div className="admin-detail-item">
                <span>Description</span>
                <p>
                  {selectedReport.description || 'No description available'}
                </p>
              </div>

              <div className="admin-detail-item">
                <span>Location</span>
                <p>
                  {[
                    selectedReport.location,
                    selectedReport.district,
                    selectedReport.region,
                  ]
                    .filter(Boolean)
                    .join(', ') || 'Not provided'}
                </p>
              </div>

              <div className="admin-detail-item">
                <span>Date Submitted</span>
                <p>{formatDate(selectedReport.createdAt)}</p>
              </div>

              <div className="admin-detail-item">
                <span>Assigned Personnel</span>
                <p>
                  {selectedAssignedUser
                    ? `${selectedAssignedUser.firstName} ${selectedAssignedUser.lastName}`
                    : 'Not yet assigned'}
                </p>
              </div>

              <div className="admin-detail-item">
                <span>Current Status</span>
                <p>
                  <span
                    className={`admin-report-status-badge ${getStatusClass(selectedReport.status)}`}
                  >
                    {selectedReport.status || 'Unknown'}
                  </span>
                </p>
              </div>
            </div>

            <div className="admin-report-modal-footer">
              <button
                type="button"
                onClick={() => setSelectedReport(null)}
                className="admin-primary-button"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ManageReports
