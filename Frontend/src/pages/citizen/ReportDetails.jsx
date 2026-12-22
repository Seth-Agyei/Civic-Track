
import { Link, useParams } from 'react-router-dom'

function ReportDetails() {
  const { reportId } = useParams()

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

        <div className="border-b border-gray-200 pb-5">
          <h2 className="text-lg font-semibold text-gray-800">
            Report Information
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Report reference: {reportId}
          </p>
        </div>

        <div className="py-12 text-center">
          <h3 className="text-lg font-semibold text-gray-800">
            Report Information Unavailable
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
            The details of this report will appear here once report data
            is connected to the application.
          </p>
        </div>

      </section>

    </div>
  )
}

export default ReportDetails
