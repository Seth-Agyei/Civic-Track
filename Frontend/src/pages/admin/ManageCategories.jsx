import { useEffect, useMemo, useState } from 'react'
import api from '../../services/api'
import '../../styles/manage-categories.css'

const initialForm = {
  name: '',
  description: '',
  departmentId: '',
}

function getResponseData(response) {
  return response.data?.data ?? []
}

function ManageCategories() {
  const [categories, setCategories] = useState([])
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

    async function loadData() {
      try {
        setLoading(true)
        setError('')

        const [categoriesResponse, departmentsResponse] =
          await Promise.all([
            api.get('/categories'),
            api.get('/departments'),
          ])

        if (!isMounted) return

        const categoryData = getResponseData(categoriesResponse)
        const departmentData = getResponseData(departmentsResponse)

        setCategories(
          Array.isArray(categoryData) ? categoryData : []
        )

        setDepartments(
          Array.isArray(departmentData) ? departmentData : []
        )
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message ||
              'Unable to load categories and departments.'
          )
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadData()

    return () => {
      isMounted = false
    }
  }, [])

  async function refreshCategories() {
    const response = await api.get('/categories')
    const data = getResponseData(response)

    setCategories(Array.isArray(data) ? data : [])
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

  function handleEdit(category) {
    setForm({
      name: category.name ?? '',
      description: category.description ?? '',
      departmentId: String(
        category.departmentId ?? category.department?.id ?? ''
      ),
    })

    setEditingId(category.id)
    setError('')
    setSuccess('')

    window.scrollTo({ top: 0, behavior: 'smooth' })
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

      const categoryData = {
        name: form.name.trim(),
        description: form.description.trim(),
        departmentId: Number(form.departmentId),
      }

      if (editingId) {
        await api.patch(
          `/categories/${editingId}`,
          categoryData
        )

        setSuccess('Category updated successfully.')
      } else {
        await api.post('/categories', categoryData)

        setSuccess('Category created successfully.')
      }

      resetForm()
      await refreshCategories()
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to save category. Please try again.'
      )
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(category) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${category.name}"?`
    )

    if (!confirmed) return

    setError('')
    setSuccess('')

    try {
      await api.delete(`/categories/${category.id}`)

      setSuccess('Category deleted successfully.')

      if (String(editingId) === String(category.id)) {
        resetForm()
      }

      await refreshCategories()
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to delete this category.'
      )
    }
  }

  const filteredCategories = useMemo(() => {
    const searchTerm = search.toLowerCase()

    return categories.filter((category) => {
      return [
        category.name,
        category.description,
        category.department?.name,
      ].some((value) =>
        String(value ?? '').toLowerCase().includes(searchTerm)
      )
    })
  }, [categories, search])

  function getDepartmentName(category) {
    return (
      category.department?.name ||
      departments.find(
        (department) =>
          String(department.id) ===
          String(category.departmentId)
      )?.name ||
      'Not assigned'
    )
  }

  return (
    <div className="manage-categories">
      {/* Page heading */}
      <header className="category-page-header">
        <div>
          <h1>Manage Categories</h1>

          <p>
            Create and manage the infrastructure issue categories
            citizens can select when submitting reports.
          </p>
        </div>

        <div className="category-total">
          <span>Total Categories</span>
          <strong>{categories.length}</strong>
        </div>
      </header>

      {/* Feedback messages */}
      {error && (
        <div role="alert" className="category-alert category-error">
          {error}
        </div>
      )}

      {success && (
        <div role="status" className="category-alert category-success">
          {success}
        </div>
      )}

      {/* Category form */}
      <section className="category-card category-form-card">
        <div className="category-card-heading">
          <h2>
            {editingId ? 'Edit Category' : 'Create Category'}
          </h2>

          <p>Every category must be assigned to a department.</p>
        </div>

        <form onSubmit={handleSubmit} className="category-form">
          <div className="category-form-grid">
            <div className="category-field">
              <label htmlFor="categoryName">
                Category Name <span>*</span>
              </label>

              <input
                id="categoryName"
                name="name"
                value={form.name}
                onChange={handleChange}
                maxLength={50}
                required
                placeholder="Enter category name"
              />
            </div>

            <div className="category-field">
              <label htmlFor="departmentId">
                Responsible Department <span>*</span>
              </label>

              <select
                id="departmentId"
                name="departmentId"
                value={form.departmentId}
                onChange={handleChange}
                required
              >
                <option value="">Select a department</option>

                {departments.map((department) => (
                  <option
                    key={department.id}
                    value={department.id}
                  >
                    {department.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="category-field">
            <label htmlFor="categoryDescription">
              Description
            </label>

            <textarea
              id="categoryDescription"
              name="description"
              value={form.description}
              onChange={handleChange}
              maxLength={255}
              rows={3}
              placeholder="Describe the type of infrastructure issue"
            />
          </div>

          <div className="category-form-actions">
            <button
              type="submit"
              disabled={saving || departments.length === 0}
              className="category-primary-btn"
            >
              {saving
                ? 'Saving...'
                : editingId
                  ? 'Update Category'
                  : 'Create Category'}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="category-cancel-btn"
              >
                Cancel
              </button>
            )}
          </div>

          {departments.length === 0 && !loading && (
            <p className="category-warning">
              No departments are available. Create a department
              before adding categories.
            </p>
          )}
        </form>
      </section>

      {/* Categories table */}
      <section className="category-card category-list-card">
        <div className="category-list-heading">
          <div>
            <h2>Existing Categories</h2>

            <p>
              {categories.length}{' '}
              {categories.length === 1
                ? 'category'
                : 'categories'} registered
            </p>
          </div>

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search categories..."
            aria-label="Search categories"
            className="category-search"
          />
        </div>

        {loading ? (
          <div className="category-empty-state">
            <p>Loading categories...</p>
          </div>
        ) : error && categories.length === 0 ? (
          <div className="category-empty-state">
            <p>Categories could not be loaded.</p>
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="category-empty-state">
            <p>
              {search
                ? 'No matching categories found.'
                : 'No categories have been created yet.'}
            </p>

            <span>
              {search
                ? 'Try a different search term.'
                : 'Use the form above to create your first category.'}
            </span>
          </div>
        ) : (
          <div className="category-table-wrapper">
            <table className="category-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Department</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredCategories.map((category) => (
                  <tr key={category.id}>
                    <td className="category-name">
                      {category.name}
                    </td>

                    <td>
                      {category.description || 'No description'}
                    </td>

                    <td>
                      <span className="category-department">
                        {getDepartmentName(category)}
                      </span>
                    </td>

                    <td>
                      <div className="category-table-actions">
                        <button
                          type="button"
                          onClick={() => handleEdit(category)}
                          className="category-edit-btn"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(category)}
                          className="category-delete-btn"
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

export default ManageCategories