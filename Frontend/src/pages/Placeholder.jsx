function Placeholder({ title }) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h1 className="text-2xl font-bold text-green-900 mb-3">
        {title}
      </h1>

      <p className="text-gray-600">
        This page is under development.
      </p>
    </div>
  )
}

export default Placeholder