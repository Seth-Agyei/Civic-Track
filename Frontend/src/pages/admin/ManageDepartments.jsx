
import { useEffect, useMemo, useState } from 'react'
import api from '../../services/api'
import '../../styles/manage-departments.css'

const initialForm = {
  name: '',
  description: '',
  email: '',
  phoneNumber: '',
}

function getResponseData(response) {
  return response.data?.data ?? []
}

function ManageDepartments() {
  const [departments, setDepartments] = useState([])
  const [form, setForm] = useState(initialForm)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    let isMounted = true

    async function loadDepartments() {
      try {
        setLoading(true)
        setError('')

        const response = await api.get('/departments')

        if (!isMounted) return

        const data = getResponseData(response)

        setDepartments(Array.isArray(data) ? data : [])
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message ||
              'Unable to load departments.'
          )
        }
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadDepartments()

    return () => {
      isMounted = false
    }
  }, [])

  async function refreshDepartments() {
    const response = await api.get('/departments')
    const data = getResponseData(response)

    setDepartments(Array.isArray(data) ? data : [])
  }

  function handleChange(event) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  function resetForm() {
    setForm(initialForm)
    setEditingId(null)
  }

  function handleEdit(department) {
    setForm({
      name: department.name ?? '',
      description: department.description ?? '',
      email: department.email ?? '',
      phoneNumber: department.phoneNumber ?? '',
    })

    setEditingId(department.id)
    setError('')
    setSuccess('')

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    setError('')
    setSuccess('')

    try {
      setSaving(true)

      const departmentData = {
        name: form.name.trim(),
        description: form.description.trim(),
        email: form.email.trim(),
        phoneNumber: form.phoneNumber.trim(),
      }

      if (editingId) {
        await api.patch(
          `/departments/${editingId}`,
          departmentData
        )

        setSuccess('Department updated successfully.')
      } else {
        await api.post('/departments', departmentData)

        setSuccess('Department created successfully.')
      }

      resetForm()
      await refreshDepartments()
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to save department. Please try again.'
      )
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(department) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${department.name}"?`
    )

    if (!confirmed) return

    setError('')
    setSuccess('')

    try {
      await api.delete(`/departments/${department.id}`)

      setSuccess('Department deleted successfully.')

      if (String(editingId) === String(department.id)) {
        resetForm()
      }

      await refreshDepartments()
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to delete this department.'
      )
    }
  }

  const filteredDepartments = useMemo(() => {
    const searchTerm = search.toLowerCase()

    return departments.filter((department) =>
      [
        department.name,
        department.description,
        department.email,
        department.phoneNumber,
      ].some((value) =>
        String(value ?? '').toLowerCase().includes(searchTerm)
      )
    )
  }, [departments, search])

  return (
    <div className="manage-departments">
      <header className="department-page-header">
        <div>
          <h1>Manage Departments</h1>

          <p>
            Create and manage the departments responsible for
            resolving public infrastructure issues.
          </p>
        </div>

        <div className="department-total">
          <span>Total Departments</span>
          <strong>{departments.length}</strong>
        </div>
      </header>

      {error && (
        <div role="alert" className="department-alert department-error">
          {error}
        </div>
      )}

      {success && (
        <div role="status" className="department-alert department-success">
          {success}
        </div>
      )}

      <section className="department-card">
        <div className="department-card-heading">
          <h2>
            {editingId ? 'Edit Department' : 'Create Department'}
          </h2>

          <p>Enter the department details below.</p>
        </div>

        <form onSubmit={handleSubmit} className="department-form">
          <div className="department-form-grid">
            <div className="department-field">
              <label htmlFor="departmentName">
                Department Name <span>*</span>
              </label>

              <input
                id="departmentName"
                name="name"
                value={form.name}
                onChange={handleChange}
                maxLength={100}
                required
                placeholder="Enter department name"
              />
            </div>

            <div className="department-field">
              <label htmlFor="departmentEmail">
                Email Address <span>*</span>
              </label>

              <input
                id="departmentEmail"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                maxLength={255}
                required
                placeholder="department@example.com"
              />
            </div>

            <div className="department-field">
              <label htmlFor="departmentPhone">
                Phone Number <span>*</span>
              </label>

              <input
                id="departmentPhone"
                name="phoneNumber"
                type="tel"
                value={form.phoneNumber}
                onChange={handleChange}
                maxLength={20}
                required
                placeholder="Enter phone number"
              />
            </div>
          </div>

          <div className="department-field">
            <label htmlFor="departmentDescription">
              Description
            </label>

            <textarea
              id="departmentDescription"
              name="description"
              value={form.description}
              onChange={handleChange}
              maxLength={255}
              rows={3}
              placeholder="Describe the department's responsibilities"
            />
          </div>

          <div className="department-form-actions">
            <button
              type="submit"
              disabled={saving}
              className="department-primary-btn"
            >
              {saving
                ? 'Saving...'
                : editingId
                  ? 'Update Department'
                  : 'Create Department'}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="department-cancel-btn"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="department-card department-list-card">
        <div className="department-list-heading">
          <div>
            <h2>Existing Departments</h2>

            <p>
              {departments.length}{' '}
              {departments.length === 1
                ? 'department'
                : 'departments'} registered
            </p>
          </div>

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search departments..."
            aria-label="Search departments"
            className="department-search"
          />
        </div>

        {loading ? (
          <div className="department-empty-state">
            <p>Loading departments...</p>
          </div>
        ) : error && departments.length === 0 ? (
          <div className="department-empty-state">
            <p>Departments could not be loaded.</p>
          </div>
        ) : filteredDepartments.length === 0 ? (
          <div className="department-empty-state">
            <p>
              {search
                ? 'No matching departments found.'
                : 'No departments have been created yet.'}
            </p>

            <span>
              {search
                ? 'Try a different search term.'
                : 'Use the form above to create your first department.'}
            </span>
          </div>
        ) : (
          <div className="department-table-wrapper">
            <table className="department-table">
              <thead>
                <tr>
                  <th>Department</th>
                  <th>Description</th>
                  <th>Email</th>
                  <th>Phone Number</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredDepartments.map((department) => (
                  <tr key={department.id}>
                    <td className="department-name">
                      {department.name}
                    </td>

                    <td>
                      {department.description || 'No description'}
                    </td>

                    <td>{department.email}</td>

                    <td>{department.phoneNumber}</td>

                    <td>
                      <div className="department-table-actions">
                        <button
                          type="button"
                          onClick={() => handleEdit(department)}
                          className="department-edit-btn"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(department)}
                          className="department-delete-btn"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}

export default ManageDepartments
