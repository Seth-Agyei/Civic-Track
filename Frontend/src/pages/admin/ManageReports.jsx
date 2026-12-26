
import { useEffect, useMemo, useState } from 'react'
import api from '../../services/api'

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

function ManageReports() {
  const [reports, setReports] = useState([])
  const [personnel, setPersonnel] = useState([])

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [selectedReport, setSelectedReport] = useState(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [savingReportId, setSavingReportId] = useState(null)

  // Retrieve reports and responsible department personnel.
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

        // Only active users with a department personnel record
        // can receive report assignments.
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

  // Search and status filtering.
  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const searchTerm = search.toLowerCase()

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

  // Find the user currently assigned to a report.
  function getAssignedPersonnel(report) {
    const assignment = getLatestAssignment(report)

    if (!assignment) return null

    return personnel.find(
      (user) =>
        String(user.departmentPersonnel.userId) ===
        String(assignment.assignTo)
    )
  }

  // Assign a report to department personnel.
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

      // Refresh reports so the latest assignment is displayed.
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

  // Update a report's status.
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

  function statusStyle(status) {
    switch (status) {
      case 'Submitted':
        return 'bg-yellow-100 text-yellow-800'
      case 'Under Review':
        return 'bg-orange-100 text-orange-800'
      case 'Assigned':
        return 'bg-purple-100 text-purple-800'
      case 'In Progress':
        return 'bg-blue-100 text-blue-800'
      case 'Resolved':
        return 'bg-green-100 text-green-800'
      case 'Rejected':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  function formatDate(date) {
    if (!date) return 'Not available'

    return new Date(date).toLocaleDateString()
  }

  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Manage Reports
        </h1>
        <p className="mt-2 text-gray-600">
          Review citizen reports, assign responsible personnel and update progress.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <section className="rounded-xl bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by ID, report title, category or location..."
            className="min-w-0 flex-1 rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
          />

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700"
          >
            <option value="All">All Statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <p className="mt-4 text-sm text-gray-500">
          Showing {filteredReports.length} of {reports.length} reports
        </p>
      </section>

      <section className="overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-5 py-4">Report ID</th>
                <th className="px-5 py-4">Report Details</th>
                <th className="px-5 py-4">Location</th>
                <th className="px-5 py-4">Department / Personnel</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan="6" className="px-5 py-10 text-center text-gray-500">
                    Loading reports...
                  </td>
                </tr>
              ) : (
                <>
                  {filteredReports.map((report) => {
                    const assignedUser = getAssignedPersonnel(report)

                    return (
                      <tr key={report.id} className="hover:bg-gray-50">
                        <td className="px-5 py-4 font-semibold text-gray-700">
                          {report.id}
                        </td>

                        <td className="px-5 py-4">
                          <p className="font-semibold text-gray-800">
                            {report.title}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            {report.category?.name || 'Uncategorized'}
                          </p>
                        </td>

                        <td className="px-5 py-4 text-gray-600">
                          {report.location || report.district || 'Not provided'}
                        </td>

                        <td className="px-5 py-4">
                          <select
                            aria-label={`Assign personnel for report ${report.id}`}
                            value={assignedUser?.id ?? ''}
                            disabled={
                              savingReportId === report.id ||
                              personnel.length === 0
                            }
                            onChange={(event) =>
                              handleAssign(report.id, event.target.value)
                            }
                            className="max-w-64 rounded-lg border border-gray-300 px-2 py-2 text-xs disabled:bg-gray-100"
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
                            <p className="mt-1 text-xs text-gray-500">
                              {assignedUser.departmentPersonnel.department?.name}
                            </p>
                          )}
                        </td>

                        <td className="px-5 py-4">
                          <select
                            aria-label={`Update status for report ${report.id}`}
                            value={report.status}
                            disabled={savingReportId === report.id}
                            onChange={(event) =>
                              handleStatusUpdate(report.id, event.target.value)
                            }
                            className={`rounded-full px-3 py-2 text-xs font-semibold ${statusStyle(report.status)}`}
                          >
                            {statuses.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td className="px-5 py-4">
                          <button
                            type="button"
                            onClick={() => setSelectedReport(report)}
                            className="rounded-lg border border-green-800 px-3 py-2 text-xs font-semibold text-green-800 transition hover:bg-green-50"
                          >
                            View Details
                          </button>
                        </td>
                      </tr>
                    )
                  })}

                  {filteredReports.length === 0 && (
                    <tr>
                      <td
                        colSpan="6"
                        className="px-5 py-10 text-center text-gray-500"
                      >
                        No reports match your search.
                      </td>
                    </tr>
                  )}
                </>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedReport && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedReport(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-details-title"
            className="w-full max-w-xl rounded-xl bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-green-800">
                  {selectedReport.id}
                </p>
                <h2
                  id="report-details-title"
                  className="mt-1 text-2xl font-bold text-gray-800"
                >
                  {selectedReport.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedReport(null)}
                aria-label="Close report details"
                className="text-2xl text-gray-500 hover:text-gray-800"
              >
                &times;
              </button>
            </div>

            <div className="mt-6 space-y-4 text-sm">
              <div>
                <p className="font-semibold text-gray-500">Category</p>
                <p className="mt-1 text-gray-800">
                  {selectedReport.category?.name || 'Not available'}
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-500">Description</p>
                <p className="mt-1 leading-relaxed text-gray-800">
                  {selectedReport.description || 'No description available'}
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-500">Location</p>
                <p className="mt-1 text-gray-800">
                  {[
                    selectedReport.location,
                    selectedReport.district,
                    selectedReport.region,
                  ]
                    .filter(Boolean)
                    .join(', ') || 'Not provided'}
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-500">Date Submitted</p>
                <p className="mt-1 text-gray-800">
                  {formatDate(selectedReport.createdAt)}
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-500">Assigned Personnel</p>
                <p className="mt-1 text-gray-800">
                  {getAssignedPersonnel(selectedReport)
                    ? `${getAssignedPersonnel(selectedReport).firstName} ${getAssignedPersonnel(selectedReport).lastName}`
                    : 'Not yet assigned'}
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-500">Current Status</p>
                <span
                  className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(selectedReport.status)}`}
                >
                  {selectedReport.status}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedReport(null)}
              className="mt-7 w-full rounded-lg bg-green-800 px-4 py-3 font-semibold text-white hover:bg-green-700"
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ManageReports
