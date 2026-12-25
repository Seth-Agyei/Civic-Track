
import { useMemo, useState } from 'react'
import { demoReports } from '../../data/demoReports'

const departments = [
  'Roads & Bridges',
  'Street Lighting',
  'Water & Sewerage',
  'Waste Management',
  'Drainage',
  'Municipal Works',
]

const statuses = ['Submitted', 'In Progress', 'Resolved']

function ManageReports() {
  const [reports, setReports] = useState(
    demoReports.map((report) => ({
      ...report,
      assignedDepartment: '',
    }))
  )

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [selectedReport, setSelectedReport] = useState(null)

  function updateReport(reportId, field, value) {
    setReports((currentReports) =>
      currentReports.map((report) =>
        report.id === reportId
          ? { ...report, [field]: value }
          : report
      )
    )
  }

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const searchTerm = search.toLowerCase()

      const matchesSearch = [
        report.id,
        report.title,
        report.location,
        report.category,
      ].some((value) => value.toLowerCase().includes(searchTerm))

      const matchesStatus =
        statusFilter === 'All' || report.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [reports, search, statusFilter])

  function statusStyle(status) {
    switch (status) {
      case 'Submitted':
        return 'bg-yellow-100 text-yellow-800'
      case 'In Progress':
        return 'bg-blue-100 text-blue-800'
      case 'Resolved':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Manage Reports
        </h1>
        <p className="mt-2 text-gray-600">
          Review citizen reports, assign responsible departments and update progress.
        </p>
      </div>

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
                <th className="px-5 py-4">Department</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredReports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 font-semibold text-gray-700">
                    {report.id}
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-semibold text-gray-800">
                      {report.title}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {report.category}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {report.location}
                  </td>

                  <td className="px-5 py-4">
                    <select
                      aria-label={`Assign department for ${report.id}`}
                      value={report.assignedDepartment}
                      onChange={(event) =>
                        updateReport(
                          report.id,
                          'assignedDepartment',
                          event.target.value
                        )
                      }
                      className="max-w-44 rounded-lg border border-gray-300 px-2 py-2 text-xs"
                    >
                      <option value="">Unassigned</option>
                      {departments.map((department) => (
                        <option key={department} value={department}>
                          {department}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="px-5 py-4">
                    <select
                      aria-label={`Update status for ${report.id}`}
                      value={report.status}
                      onChange={(event) =>
                        updateReport(report.id, 'status', event.target.value)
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
              ))}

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
                <p className="mt-1 text-gray-800">{selectedReport.category}</p>
              </div>

              <div>
                <p className="font-semibold text-gray-500">Description</p>
                <p className="mt-1 leading-relaxed text-gray-800">
                  {selectedReport.description}
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-500">Location</p>
                <p className="mt-1 text-gray-800">{selectedReport.location}</p>
              </div>

              <div>
                <p className="font-semibold text-gray-500">Date Submitted</p>
                <p className="mt-1 text-gray-800">
                  {selectedReport.dateSubmitted}
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-500">Assigned Department</p>
                <p className="mt-1 text-gray-800">
                  {selectedReport.assignedDepartment || 'Not yet assigned'}
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-500">Current Status</p>
                <p className="mt-1 text-gray-800">{selectedReport.status}</p>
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
