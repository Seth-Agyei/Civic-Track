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

        setReports(Array.isArray(data) ? data : data?.reports || [])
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
    },
    {
      title: 'In Progress',
      value: inProgress,
      description: 'Reports being addressed',
    },
    {
      title: 'Resolved',
      value: resolved,
      description: 'Successfully completed',
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Citizen Dashboard
        </h1>

        <p className="mt-2 text-gray-600">
          Welcome to CivicTrack. Monitor your infrastructure reports
          and track their progress.
        </p>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {summaryCards.map((card) => (
          <div
            key={card.title}
            className="rounded-xl bg-white p-6 shadow-sm"
          >
            <h2 className="text-sm font-medium text-gray-500">
              {card.title}
            </h2>

            <p className="mt-3 text-3xl font-bold text-gray-800">
              {loading ? '—' : card.value}
            </p>

            <p className="mt-2 text-sm text-gray-500">
              {card.description}
            </p>
          </div>
        ))}
      </div>

      <section className="rounded-xl bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Recent Reports
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Keep track of your submitted infrastructure reports.
            </p>
          </div>

          <Link
            to="/citizen/my-reports"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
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
          <div className="py-10 text-center">
            <p className="font-medium text-gray-700">
              No reports to display yet.
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Your submitted reports will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {[...reports]
              .sort(
                (a, b) =>
                  new Date(b.createdAt) - new Date(a.createdAt)
              )
              .slice(0, 5)
              .map((report) => (
                <div
                  key={report.id}
                  className="flex items-center justify-between py-4"
                >
                  <div>
                    <h3 className="font-medium text-gray-800">
                      {report.title}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {report.location}
                    </p>
                  </div>

                  <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                    {report.status}
                  </span>
                </div>
              ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default CitizenDashboard