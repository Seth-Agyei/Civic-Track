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

    return new Date(date).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    })
  }

  if (loading) {
    return (
      <div className="rounded-xl bg-white p-8 text-center shadow-sm">
        <p className="text-gray-600">Loading report details...</p>
      </div>
    )
  }

  if (error || !report) {
    return (
      <div className="rounded-xl bg-white p-8 text-center shadow-sm">
        <h1 className="text-xl font-bold text-gray-800">
          Report Not Found
        </h1>

        <p className="mt-2 text-gray-600">
          {error || 'The requested report could not be found.'}
        </p>

        <Link
          to="/citizen/my-reports"
          className="mt-6 inline-block text-green-700"
        >
          Back to My Reports
        </Link>
      </div>
    )
  }

  const currentStatus = report.status || 'Submitted'
  const currentStep = statuses.indexOf(currentStatus)

  const categoryName =
    typeof report.category === 'object'
      ? report.category?.name || report.category?.categoryName || 'Not available'
      : report.category || report.categoryName || 'Not available'

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div>
        <Link
          to="/citizen/my-reports"
          className="text-sm font-medium text-green-700 hover:text-green-800"
        >
          ← Back to My Reports
        </Link>

        <h1 className="mt-4 text-2xl font-bold text-gray-800">
          Report Details
        </h1>

        <p className="mt-2 text-gray-600">
          View information and monitor the progress of your report.
        </p>
      </div>

      {/* Report information */}
      <section className="rounded-xl bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-5">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              {report.title}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Report reference: {report.referenceNumber || report.id}
            </p>
          </div>

          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-800">
            {currentStatus}
          </span>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm text-gray-500">Category</p>
            <p className="mt-1 font-medium text-gray-800">
              {categoryName}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Location</p>
            <p className="mt-1 font-medium text-gray-800">
              {report.location || 'Not available'}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Date Submitted</p>
            <p className="mt-1 font-medium text-gray-800">
              {formatDate(report.createdAt)}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Current Status</p>
            <p className="mt-1 font-medium text-gray-800">
              {currentStatus}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Region</p>
            <p className="mt-1 font-medium text-gray-800">
              {report.region || 'Not available'}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">District</p>
            <p className="mt-1 font-medium text-gray-800">
              {report.district || 'Not available'}
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-gray-200 pt-5">
          <p className="text-sm text-gray-500">Description</p>

          <p className="mt-2 text-gray-700">
            {report.description}
          </p>
        </div>
      </section>

      {/* Status tracking */}
      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-800">
          Report Progress
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Follow the progress of your infrastructure report.
        </p>

        <ol className="mt-6 space-y-6">
          {statuses.map((status, index) => {
            const completed = currentStep >= 0 && index <= currentStep

            return (
              <li key={status} className="flex items-center gap-4">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    completed
                      ? 'bg-green-700 text-white'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {completed ? '✓' : index + 1}
                </div>

                <div>
                  <p className="font-medium text-gray-800">
                    {status}
                  </p>

                  <p className="text-sm text-gray-500">
                    {index === currentStep
                      ? 'Current status'
                      : index < currentStep
                        ? 'Completed'
                        : 'Pending'}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}

export default ReportDetails