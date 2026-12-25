
import { Link } from 'react-router-dom'
import { demoReports } from '../../data/demoReports'

function AdminDashboard() {
  const totalReports = demoReports.length
  const submitted = demoReports.filter(
    (report) => report.status === 'Submitted'
  ).length
  const inProgress = demoReports.filter(
    (report) => report.status === 'In Progress'
  ).length
  const resolved = demoReports.filter(
    (report) => report.status === 'Resolved'
  ).length

  const statistics = [
    { title: 'Total Reports', value: totalReports, color: 'bg-blue-100 text-blue-800' },
    { title: 'Submitted', value: submitted, color: 'bg-yellow-100 text-yellow-800' },
    { title: 'In Progress', value: inProgress, color: 'bg-orange-100 text-orange-800' },
    { title: 'Resolved', value: resolved, color: 'bg-green-100 text-green-800' },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Administrator Dashboard
        </h1>
        <p className="mt-2 text-gray-600">
          Monitor and manage public infrastructure reports across the platform.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((item) => (
          <div
            key={item.title}
            className="rounded-xl bg-white p-6 shadow-sm"
          >
            <p className="text-sm font-medium text-gray-500">
              {item.title}
            </p>
            <p className="mt-3 text-3xl font-bold text-gray-800">
              {item.value}
            </p>
            <span className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${item.color}`}>
              Reports
            </span>
          </div>
        ))}
      </div>

      <section className="rounded-xl bg-white p-6 shadow-sm">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              Recent Reports
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Latest reports submitted by citizens.
            </p>
          </div>

          <Link
            to="/admin/reports"
            className="rounded-lg bg-green-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700"
          >
            Manage All Reports
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-3">Report ID</th>
                <th className="px-4 py-3">Report</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {demoReports.map((report) => (
                <tr key={report.id}>
                  <td className="px-4 py-4 font-medium text-gray-700">
                    {report.id}
                  </td>
                  <td className="px-4 py-4 text-gray-800">
                    {report.title}
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    {report.location}
                  </td>
                  <td className="px-4 py-4">
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                      {report.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default AdminDashboard
