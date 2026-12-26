
import { useEffect, useMemo, useState } from 'react'
import api from '../../services/api'

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  phoneNumber: '',
  password: '',
  departmentId: '',
}

function getResponseData(response) {
  return response.data?.data ?? []
}

function ManageUsers() {
  const [users, setUsers] = useState([])
  const [departments, setDepartments] = useState([])
  const [form, setForm] = useState(initialForm)

  const [citizenSearch, setCitizenSearch] = useState('')
  const [personnelSearch, setPersonnelSearch] = useState('')
  const [citizenStatus, setCitizenStatus] = useState('All')
  const [personnelStatus, setPersonnelStatus] = useState('All')

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [updatingUserId, setUpdatingUserId] = useState(null)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function loadData() {
    try {
      setLoading(true)
      setError('')

      const [usersResponse, departmentsResponse] = await Promise.all([
        api.get('/users'),
        api.get('/departments'),
      ])

      const userData = getResponseData(usersResponse)
      const departmentData = getResponseData(departmentsResponse)

      setUsers(Array.isArray(userData) ? userData : [])
      setDepartments(Array.isArray(departmentData) ? departmentData : [])
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load users and departments.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  function handleChange(event) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    setError('')
    setSuccess('')

    if (!form.departmentId) {
      setError('Please select a department.')
      return
    }

    try {
      setSaving(true)

      // The backend identifies the personnel role automatically.
      await api.post('/users/add', {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        phoneNumber: form.phoneNumber.trim(),
        password: form.password,
        departmentId: Number(form.departmentId),
      })

      setSuccess('Department personnel account created successfully.')
      setForm(initialForm)

      await loadData()
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to create the department personnel account.'
      )
    } finally {
      setSaving(false)
    }
  }

  async function handleStatusChange(user) {
    const isActive = user.status?.toLowerCase() === 'active'

    const action = isActive ? 'deactivate' : 'activate'
    const actionLabel = isActive ? 'Deactivate' : 'Activate'

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${user.firstName} ${user.lastName}'s account?`
    )

    if (!confirmed) return

    try {
      setError('')
      setSuccess('')
      setUpdatingUserId(user.id)

      await api.patch(`/users/${user.id}/${action}`)

      setSuccess(
        `${user.firstName} ${user.lastName}'s account has been ${isActive ? 'deactivated' : 'activated'} successfully.`
      )

      await loadData()
    } catch (err) {
      setError(
        err.response?.data?.message ||
        `Unable to ${action} this account.`
      )
    } finally {
      setUpdatingUserId(null)
    }
  }

  const citizens = useMemo(
    () => users.filter(
      (user) => user.role?.name === 'Citizen'
    ),
    [users]
  )

  const personnel = useMemo(
    () => users.filter(
      (user) =>
        user.role?.name === 'Responsible Department Personnel'
    ),
    [users]
  )

  function filterUsers(userList, search, status) {
    const searchValue = search.trim().toLowerCase()

    return userList.filter((user) => {
      const fullName =
        `${user.firstName || ''} ${user.lastName || ''}`.toLowerCase()

      const matchesSearch =
        !searchValue ||
        fullName.includes(searchValue) ||
        user.email?.toLowerCase().includes(searchValue) ||
        user.phoneNumber?.toLowerCase().includes(searchValue)

      const matchesStatus =
        status === 'All' ||
        user.status?.toLowerCase() === status.toLowerCase()

      return matchesSearch && matchesStatus
    })
  }

  const filteredCitizens = filterUsers(
    citizens,
    citizenSearch,
    citizenStatus
  )

  const filteredPersonnel = filterUsers(
    personnel,
    personnelSearch,
    personnelStatus
  )

  function renderUserTable(userList, isPersonnel = false) {
    if (loading) {
      return (
        <p className="px-5 py-10 text-center text-gray-500">
          Loading users...
        </p>
      )
    }

    if (userList.length === 0) {
      return (
        <p className="px-5 py-10 text-center text-gray-500">
          No matching users found.
        </p>
      )
    }

    return (
      <div className="overflow-x-auto">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-5 py-4">Name</th>
              <th className="px-5 py-4">Email</th>
              <th className="px-5 py-4">Phone</th>

              {isPersonnel && (
                <th className="px-5 py-4">Department</th>
              )}

              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {userList.map((user) => {
              const isActive =
                user.status?.toLowerCase() === 'active'

              return (
                <tr key={user.id}>
                  <td className="px-5 py-4 font-medium text-gray-800">
                    {user.firstName} {user.lastName}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {user.email}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {user.phoneNumber || 'Not provided'}
                  </td>

                  {isPersonnel && (
                    <td className="px-5 py-4 text-gray-600">
                      {user.departmentPersonnel?.department?.name ||
                        'Not assigned'}
                    </td>
                  )}

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        isActive
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {user.status || 'Unknown'}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => handleStatusChange(user)}
                      disabled={updatingUserId === user.id}
                      className={`rounded-lg px-3 py-2 text-xs font-semibold text-white disabled:opacity-50 ${
                        isActive
                          ? 'bg-red-600 hover:bg-red-700'
                          : 'bg-green-700 hover:bg-green-800'
                      }`}
                    >
                      {updatingUserId === user.id
                        ? 'Please wait...'
                        : isActive
                          ? 'Deactivate'
                          : 'Activate'}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    )
  }

  return (
    <div className="space-y-7">

      {/* Page heading */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Manage Users
        </h1>

        <p className="mt-2 text-gray-600">
          Search, create and manage Citizen and Department Personnel accounts.
        </p>
      </div>

      {/* Notifications */}
      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700"
        >
          {success}
        </div>
      )}

      {/* User statistics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Users</p>
          <p className="mt-2 text-3xl font-bold text-gray-800">
            {users.length}
          </p>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Citizens</p>
          <p className="mt-2 text-3xl font-bold text-gray-800">
            {citizens.length}
          </p>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Department Personnel</p>
          <p className="mt-2 text-3xl font-bold text-gray-800">
            {personnel.length}
          </p>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Active Accounts</p>
          <p className="mt-2 text-3xl font-bold text-green-700">
            {users.filter(
              (user) => user.status?.toLowerCase() === 'active'
            ).length}
          </p>
        </div>
      </div>

      {/* Create Department Personnel */}
      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-800">
          Create Department Personnel
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Create an account and assign the staff member to a department.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="firstName" className="mb-2 block text-sm font-medium text-gray-700">
                First Name
              </label>

              <input
                id="firstName"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
                placeholder="Enter first name"
              />
            </div>

            <div>
              <label htmlFor="lastName" className="mb-2 block text-sm font-medium text-gray-700">
                Last Name
              </label>

              <input
                id="lastName"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
                placeholder="Enter last name"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
                placeholder="staff@example.com"
              />
            </div>

            <div>
              <label htmlFor="phoneNumber" className="mb-2 block text-sm font-medium text-gray-700">
                Phone Number
              </label>

              <input
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                value={form.phoneNumber}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
                placeholder="Enter phone number"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-700">
                Temporary Password
              </label>

              <input
                id="password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                minLength={8}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
                placeholder="Create a temporary password"
              />
            </div>

            <div>
              <label htmlFor="departmentId" className="mb-2 block text-sm font-medium text-gray-700">
                Department
              </label>

              <select
                id="departmentId"
                name="departmentId"
                value={form.departmentId}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3"
              >
                <option value="">Select department</option>

                {departments.map((department) => (
                  <option key={department.id} value={department.id}>
                    {department.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving || loading}
            className="rounded-lg bg-green-800 px-6 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-60"
          >
            {saving ? 'Creating Account...' : 'Create Personnel Account'}
          </button>
        </form>
      </section>

      {/* Citizen Management */}
      <section className="overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="text-xl font-bold text-gray-800">
            Citizen Management
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Search and manage registered Citizens.
            {' '}{citizens.length} account(s).
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <input
              type="search"
              value={citizenSearch}
              onChange={(event) => setCitizenSearch(event.target.value)}
              placeholder="Search name, email or phone..."
              className="w-full rounded-lg border border-gray-300 px-4 py-3"
            />

            <select
              value={citizenStatus}
              onChange={(event) => setCitizenStatus(event.target.value)}
              className="rounded-lg border border-gray-300 bg-white px-4 py-3"
            >
              <option value="All">All statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        {renderUserTable(filteredCitizens)}
      </section>

      {/* Department Personnel Management */}
      <section className="overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="text-xl font-bold text-gray-800">
            Department Personnel Management
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Search and manage Department Personnel accounts.
            {' '}{personnel.length} account(s).
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <input
              type="search"
              value={personnelSearch}
              onChange={(event) => setPersonnelSearch(event.target.value)}
              placeholder="Search name, email or phone..."
              className="w-full rounded-lg border border-gray-300 px-4 py-3"
            />

            <select
              value={personnelStatus}
              onChange={(event) => setPersonnelStatus(event.target.value)}
              className="rounded-lg border border-gray-300 bg-white px-4 py-3"
            >
              <option value="All">All statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        {renderUserTable(filteredPersonnel, true)}
      </section>

    </div>
  )
}

export default ManageUsers
