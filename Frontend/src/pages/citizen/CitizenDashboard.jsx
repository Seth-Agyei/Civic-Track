import { Link } from 'react-router-dom'

function CitizenDashboard() {
  const summaryCards = [
    {
      title: 'Total Reports',
      value: '—',
      description: 'All reports submitted',
    },
    {
      title: 'In Progress',
      value: '—',
      description: 'Reports being addressed',
    },
    {
      title: 'Resolved',
      value: '—',
      description: 'Successfully completed',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Dashboard heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Citizen Dashboard
        </h1>

        <p className="mt-2 text-gray-600">
          Welcome to CivicTrack. Monitor your infrastructure reports
          and track their progress.
        </p>
      </div>

      {/* Summary cards */}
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
              {card.value}
            </p>

            <p className="mt-2 text-sm text-gray-500">
              {card.description}
            </p>
          </div>
        ))}
      </div>

      {/* Recent reports */}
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

        {/* Empty state */}
        <div className="py-10 text-center">
          <p className="font-medium text-gray-700">
            No reports to display yet.
          </p>

          <p className="mt-2 text-sm text-gray-500">
            Your submitted reports will appear here.
          </p>
        </div>
      </section>
    </div>
  )
}

export default CitizenDashboard
