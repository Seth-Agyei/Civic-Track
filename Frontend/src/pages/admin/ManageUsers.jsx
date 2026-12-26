
import { useEffect, useMemo, useState } from 'react'
import api from '../../services/api'
import '../../styles/admin.css'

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
    const timer = setTimeout(() => {
      loadData()
    }, 0)

    return () => clearTimeout(timer)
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
        `${user.firstName} ${user.lastName}'s account has been ${
          isActive ? 'deactivated' : 'activated'
        } successfully.`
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
    () => users.filter((user) => user.role?.name === 'Citizen'),
    [users]
  )

  const personnel = useMemo(
    () =>
      users.filter(
        (user) => user.role?.name === 'Responsible Department Personnel'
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

  const filteredCitizens = filterUsers(citizens, citizenSearch, citizenStatus)
  const filteredPersonnel = filterUsers(
    personnel,
    personnelSearch,
    personnelStatus
  )

  const activeUsers = users.filter(
    (user) => user.status?.toLowerCase() === 'active'
  ).length

  function renderUserTable(userList, isPersonnel = false) {
    if (loading) {
      return <p className="admin-table-message">Loading users...</p>
    }

    if (userList.length === 0) {
      return <p className="admin-table-message">No matching users found.</p>
    }

    return (
      <div className="admin-table-scroll">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              {isPersonnel && <th>Department</th>}
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {userList.map((user) => {
              const isActive = user.status?.toLowerCase() === 'active'

              return (
                <tr key={user.id}>
                  <td className="admin-user-name">
                    {user.firstName} {user.lastName}
                  </td>
                  <td>{user.email}</td>
                  <td>{user.phoneNumber || 'Not provided'}</td>

                  {isPersonnel && (
                    <td>
                      {user.departmentPersonnel?.department?.name ||
                        'Not assigned'}
                    </td>
                  )}

                  <td>
                    <span
                      className={`admin-status ${
                        isActive ? 'admin-status-active' : 'admin-status-inactive'
                      }`}
                    >
                      {user.status || 'Unknown'}
                    </span>
                  </td>

                  <td>
                    <button
                      type="button"
                      onClick={() => handleStatusChange(user)}
                      disabled={updatingUserId === user.id}
                      className={`admin-action-button ${
                        isActive
                          ? 'admin-action-deactivate'
                          : 'admin-action-activate'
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
    <div className="admin-page">
      <header className="admin-page-header">
        <div>
          <span className="admin-eyebrow">ADMINISTRATION</span>
          <h1>Manage Users</h1>
          <p>
            Create department personnel accounts and manage registered
            citizens and staff.
          </p>
        </div>
      </header>

      {error && (
        <div role="alert" className="admin-alert admin-alert-error">
          {error}
        </div>
      )}

      {success && (
        <div role="status" className="admin-alert admin-alert-success">
          {success}
        </div>
      )}

      <section className="admin-stat-grid">
        <article className="admin-stat-card">
          <span className="admin-stat-label">Total Users</span>
          <strong>{users.length}</strong>
          <span className="admin-stat-note">Registered accounts</span>
        </article>

        <article className="admin-stat-card">
          <span className="admin-stat-label">Citizens</span>
          <strong>{citizens.length}</strong>
          <span className="admin-stat-note">Citizen accounts</span>
        </article>

        <article className="admin-stat-card">
          <span className="admin-stat-label">Department Personnel</span>
          <strong>{personnel.length}</strong>
          <span className="admin-stat-note">Department staff accounts</span>
        </article>

        <article className="admin-stat-card admin-stat-highlight">
          <span className="admin-stat-label">Active Accounts</span>
          <strong>{activeUsers}</strong>
          <span className="admin-stat-note">Currently active</span>
        </article>
      </section>

      <section className="admin-panel">
        <div className="admin-panel-heading">
          <div>
            <span className="admin-section-kicker">STAFF ACCESS</span>
            <h2>Create Department Personnel</h2>
            <p>
              Create an account and assign the staff member to a department.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="admin-form">
          <div className="admin-form-grid">
            <div className="admin-field">
              <label htmlFor="firstName">First Name</label>
              <input
                id="firstName"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                required
                placeholder="Enter first name"
              />
            </div>

            <div className="admin-field">
              <label htmlFor="lastName">Last Name</label>
              <input
                id="lastName"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                required
                placeholder="Enter last name"
              />
            </div>

            <div className="admin-field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="staff@example.com"
              />
            </div>

            <div className="admin-field">
              <label htmlFor="phoneNumber">Phone Number</label>
              <input
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                value={form.phoneNumber}
                onChange={handleChange}
                required
                placeholder="Enter phone number"
              />
            </div>

            <div className="admin-field">
              <label htmlFor="password">Temporary Password</label>
              <input
                id="password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                minLength={8}
                required
                placeholder="At least 8 characters"
              />
            </div>

            <div className="admin-field">
              <label htmlFor="departmentId">Department</label>
              <select
                id="departmentId"
                name="departmentId"
                value={form.departmentId}
                onChange={handleChange}
                required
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

          <div className="admin-form-footer">
            <p>The account will be created with the department personnel role.</p>
            <button
              type="submit"
              className="admin-primary-button"
              disabled={saving || loading}
            >
              {saving ? 'Creating Account...' : 'Create Personnel Account'}
            </button>
          </div>
        </form>
      </section>

      <section className="admin-panel admin-user-section">
        <div className="admin-panel-heading">
          <div>
            <span className="admin-section-kicker">CITIZEN ACCOUNTS</span>
            <h2>Citizen Management</h2>
            <p>{citizens.length} registered citizen account(s).</p>
          </div>
        </div>

        <div className="admin-filter-row">
          <input
            type="search"
            value={citizenSearch}
            onChange={(event) => setCitizenSearch(event.target.value)}
            placeholder="Search name, email or phone..."
            aria-label="Search citizens"
          />

          <select
            value={citizenStatus}
            onChange={(event) => setCitizenStatus(event.target.value)}
            aria-label="Filter citizens by status"
          >
            <option value="All">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        {renderUserTable(filteredCitizens)}
      </section>

      <section className="admin-panel admin-user-section">
        <div className="admin-panel-heading">
          <div>
            <span className="admin-section-kicker">STAFF ACCOUNTS</span>
            <h2>Department Personnel Management</h2>
            <p>{personnel.length} department personnel account(s).</p>
          </div>
        </div>

        <div className="admin-filter-row">
          <input
            type="search"
            value={personnelSearch}
            onChange={(event) => setPersonnelSearch(event.target.value)}
            placeholder="Search name, email or phone..."
            aria-label="Search department personnel"
          />

          <select
            value={personnelStatus}
            onChange={(event) => setPersonnelStatus(event.target.value)}
            aria-label="Filter personnel by status"
          >
            <option value="All">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        {renderUserTable(filteredPersonnel, true)}
      </section>
    </div>
  )
}

export default ManageUsers
