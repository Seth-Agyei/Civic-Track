
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../../services/api'

function ReportDetails() {
  const { reportId } = useParams()

  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const statuses = ['Submitted', 'In Progress', 'Resolved']

  useEffect(() => {
    async function fetchReport() {
      try {
        setLoading(true)
        setError('')

        const response = await api.get(`/reports/${reportId}`)
        const data = response.data.data

        setReport(data?.report || data)
      } catch (err) {
        setError(
          err.response?.data?.message ||
            'Unable to load this report.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchReport()
  }, [reportId])

  const formatDate = (date) => {
    if (!date) return 'Not available'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Not available'
    }

    return parsedDate.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    })
  }

  const currentStatus = report?.status || 'Submitted'
  const normalizedStatus = currentStatus.toLowerCase()

  const currentStep = statuses.findIndex(
    (status) => status.toLowerCase() === normalizedStatus
  )

  const getStatusStyle = () => {
    switch (normalizedStatus) {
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

  const categoryName =
    typeof report?.category === 'object'
      ? report.category?.name ||
        report.category?.categoryName ||
        'Not available'
      : report?.category ||
        report?.categoryName ||
        'Not available'

  if (loading) {
    return (
      <div className="dashboard-card py-12 text-center">
        <p className="font-medium text-gray-600">
          Loading report details...
        </p>
      </div>
    )
  }

  if (error || !report) {
    return (
      <div className="dashboard-card py-12 text-center">
        <h1 className="text-xl font-bold text-gray-800">
          Report Not Found
        </h1>

        <p className="mt-3 text-sm text-gray-500">
          {error || 'The requested report could not be found.'}
        </p>

        <Link
          to="/citizen/my-reports"
          className="mt-6 inline-block rounded-lg bg-green-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-900"
        >
          Back to My Reports
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-7">

      {/* Page heading */}
      <header className="dashboard-header">
        <div>
          <Link
            to="/citizen/my-reports"
            className="mb-3 inline-block text-sm font-semibold text-green-800 hover:text-green-950"
          >
            ← Back to My Reports
          </Link>

          <h1>Report Details</h1>

          <p>
            View your submitted infrastructure report and follow its progress.
          </p>
        </div>
      </header>

      {/* Report overview */}
      <section className="dashboard-card">

        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gray-200 pb-6">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
              Report Reference
            </p>

            <p className="text-sm font-semibold text-green-800">
              {report.referenceNumber || report.id}
            </p>

            <h2 className="mt-3 text-xl font-bold text-gray-900">
              {report.title || 'Untitled Report'}
            </h2>
          </div>

          <span
            className={`rounded-full px-4 py-2 text-xs font-bold ${getStatusStyle()}`}
          >
            {currentStatus}
          </span>
        </div>

        {/* Report information */}
        <div className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              Category
            </p>
            <p className="mt-2 font-semibold text-gray-800">
              {categoryName}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              Location
            </p>
            <p className="mt-2 font-semibold text-gray-800">
              {report.location || 'Not available'}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              Date Submitted
            </p>
            <p className="mt-2 font-semibold text-gray-800">
              {formatDate(report.createdAt)}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              Region
            </p>
            <p className="mt-2 font-semibold text-gray-800">
              {report.region || 'Not available'}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              District
            </p>
            <p className="mt-2 font-semibold text-gray-800">
              {report.district || 'Not available'}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              Current Status
            </p>
            <p className="mt-2 font-semibold text-gray-800">
              {currentStatus}
            </p>
          </div>

        </div>

        {/* Description */}
        <div className="mt-8 border-t border-gray-200 pt-6">
          <h3 className="text-sm font-bold text-gray-800">
            Report Description
          </h3>

          <p className="mt-3 whitespace-pre-line text-sm leading-7 text-gray-600">
            {report.description || 'No description provided.'}
          </p>
        </div>

      </section>

      {/* Report progress */}
      <section className="dashboard-card">

        <div className="border-b border-gray-100 pb-5">
          <h2 className="text-lg font-bold text-gray-900">
            Report Progress
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Track the stages of your infrastructure report.
          </p>
        </div>

        <ol className="mt-7 space-y-7">
          {statuses.map((status, index) => {
            const completed =
              currentStep >= 0 && index <= currentStep

            const isCurrent = index === currentStep

            return (
              <li key={status} className="flex items-start gap-4">

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                    completed
                      ? 'bg-green-800 text-white'
                      : 'border-2 border-gray-200 bg-white text-gray-400'
                  }`}
                >
                  {completed ? '✓' : index + 1}
                </div>

                <div className="pt-1">
                  <p
                    className={`font-semibold ${
                      isCurrent
                        ? 'text-green-800'
                        : completed
                          ? 'text-gray-800'
                          : 'text-gray-400'
                    }`}
                  >
                    {status}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    {isCurrent
                      ? 'Current status'
                      : completed
                        ? 'Completed'
                        : 'Pending'}
                  </p>
                </div>

              </li>
            )
          })}
        </ol>

        {currentStep === -1 && (
          <p className="mt-5 rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
            The report has a status that is not included in the standard progress stages.
          </p>
        )}

      </section>

      {/* Return link */}
      <div className="flex justify-end">
        <Link
          to="/citizen/my-reports"
          className="rounded-lg border border-green-800 px-5 py-3 text-sm font-semibold text-green-800 transition hover:bg-green-50"
        >
          Return to My Reports
        </Link>
      </div>

    </div>
  )
}

export default ReportDetails
