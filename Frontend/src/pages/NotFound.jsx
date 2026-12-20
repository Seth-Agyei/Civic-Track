import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center p-6">

      <h1 className="text-6xl font-bold text-green-900 mb-4">
        404
      </h1>

      <h2 className="text-2xl font-semibold mb-3">
        Page Not Found
      </h2>

      <p className="text-gray-600 mb-6">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="bg-green-900 text-white px-6 py-3 rounded-lg hover:bg-green-800"
      >
        Return Home
      </Link>

    </div>
  )
}

export default NotFound