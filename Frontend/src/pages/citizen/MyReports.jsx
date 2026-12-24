import { Link } from 'react-router-dom'
import { demoReports } from '../../data/demoReports'

function MyReports() {
  const reports = demoReports

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Submitted':
        return 'bg-blue-100 text-blue-700'

      case 'In Progress':
        return 'bg-yellow-100 text-yellow-700'

      case 'Resolved':
        return 'bg-green-100 text-green-700'

      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          My Reports
        </h1>

        <p className="mt-2 text-gray-600">
          View your submitted infrastructure reports and monitor their progress.
        </p>
      </div>

      {/* Reports section */}
      <section className="overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="border-b border-gray-200 px-6 py-5">
          <h2 className="text-lg font-semibold text-gray-800">
            All Reports
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            A record of the infrastructure issues you have reported.
          </p>
        </div>

        {reports.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-6 py-4 font-semibold">
                    Report
                  </th>
                  <th className="px-6 py-4 font-semibold">
                    Location
                  </th>
                  <th className="px-6 py-4 font-semibold">
                    Date Submitted
                  </th>
                  <th className="px-6 py-4 font-semibold">
                    Status
                  </th>
                  <th className="px-6 py-4 font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {reports.map((report) => (
                  <tr
                    key={report.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-800">
                        {report.title}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {report.id}
                      </p>
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {report.location}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {report.dateSubmitted}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(report.status)}`}
                      >
                        {report.status}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <Link
                        to={`/citizen/reports/${report.id}`}
                        className="font-medium text-green-700 hover:text-green-800"
                      >
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
              <span className="text-2xl text-gray-500">
                !
              </span>
            </div>

            <h3 className="mt-5 text-lg font-semibold text-gray-800">
              No Reports Yet
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
              You have not submitted any infrastructure reports.
              Once you submit a report, it will appear here so you can
              monitor its progress.
            </p>

            <Link
              to="/citizen/submit-report"
              className="mt-6 inline-block rounded-lg bg-green-700 px-5 py-3 text-sm font-medium text-white transition hover:bg-green-800"
            >
              Submit a Report
            </Link>
          </div>
        )}
      </section>
    </div>
  )
}

export default MyReports