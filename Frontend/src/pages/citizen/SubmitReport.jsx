
import { useState } from 'react'
import '../../styles/report-form.css'

function SubmitReport() {
  const [formData, setFormData] = useState({
    category: '',
    title: '',
    description: '',
    location: '',
    region: '',
    district: '',
    landmark: '',
    latitude: '',
    longitude: '',
  })

  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))

    setMessage('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const latitude = formData.latitude
    const longitude = formData.longitude

    if (
      (latitude !== '' && (Number(latitude) < -90 || Number(latitude) > 90)) ||
      (longitude !== '' && (Number(longitude) < -180 || Number(longitude) > 180))
    ) {
      setMessage('Please enter valid geographical coordinates.')
      setMessageType('error')
      return
    }

    if ((latitude === '') !== (longitude === '')) {
      setMessage('Please provide both latitude and longitude, or leave both empty.')
      setMessageType('error')
      return
    }

    // Backend API submission will be implemented during integration.
    setMessage(
      'Your report details have passed validation. Actual submission will be enabled when the backend API is connected.'
    )
    setMessageType('success')

    console.log('Validated report data:', formData)
  }

  return (
    <div className="report-form-page">
      <div className="report-form-header">
        <h1>Submit Infrastructure Report</h1>
        <p>
          Help improve your community by reporting damaged or faulty public
          infrastructure.
        </p>
      </div>

      <form className="report-form" onSubmit={handleSubmit}>
        <div className="report-form-section">
          <h2>Report Information</h2>
          <p>Provide details about the infrastructure problem.</p>

          <div className="report-form-group">
            <label htmlFor="category">
              Infrastructure Category <span>*</span>
            </label>
            <input
              type="text"
              id="category"
              name="category"
              placeholder="Enter the infrastructure category"
              value={formData.category}
              onChange={handleChange}
              required
            />
          </div>

          <div className="report-form-group">
            <label htmlFor="title">
              Report Title <span>*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              placeholder="Give your report a short title"
              value={formData.title}
              onChange={handleChange}
              maxLength={150}
              required
            />
            <small>{formData.title.length}/150 characters</small>
          </div>

          <div className="report-form-group">
            <label htmlFor="description">
              Description <span>*</span>
            </label>
            <textarea
              id="description"
              name="description"
              placeholder="Describe the problem, its condition and how it affects the community..."
              value={formData.description}
              onChange={handleChange}
              rows={5}
              required
            />
          </div>
        </div>

        <div className="report-form-section">
          <h2>Location Information</h2>
          <p>Tell us where the infrastructure problem is located.</p>

          <div className="report-form-group">
            <label htmlFor="location">
              Location <span>*</span>
            </label>
            <input
              type="text"
              id="location"
              name="location"
              placeholder="Enter the community or area"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="report-form-row">
            <div className="report-form-group">
              <label htmlFor="region">
                Region <span>*</span>
              </label>
              <input
                type="text"
                id="region"
                name="region"
                placeholder="Enter region"
                value={formData.region}
                onChange={handleChange}
                required
              />
            </div>

            <div className="report-form-group">
              <label htmlFor="district">
                District <span>*</span>
              </label>
              <input
                type="text"
                id="district"
                name="district"
                placeholder="Enter district"
                value={formData.district}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="report-form-group">
            <label htmlFor="landmark">Nearby Landmark (Optional)</label>
            <input
              type="text"
              id="landmark"
              name="landmark"
              placeholder="E.g. near a school, hospital or junction"
              value={formData.landmark}
              onChange={handleChange}
            />
          </div>

          <h3 className="report-form-subheading">
            Geographical Coordinates (Optional)
          </h3>

          <div className="report-form-row">
            <div className="report-form-group">
              <label htmlFor="latitude">Latitude</label>
              <input
                type="number"
                id="latitude"
                name="latitude"
                placeholder="E.g. 5.6037"
                value={formData.latitude}
                onChange={handleChange}
                min="-90"
                max="90"
                step="any"
              />
            </div>

            <div className="report-form-group">
              <label htmlFor="longitude">Longitude</label>
              <input
                type="number"
                id="longitude"
                name="longitude"
                placeholder="E.g. -0.1870"
                value={formData.longitude}
                onChange={handleChange}
                min="-180"
                max="180"
                step="any"
              />
            </div>
          </div>

          <small className="report-form-hint">
            Coordinates can help responsible departments identify the exact
            location of the reported problem.
          </small>
        </div>

        {message && (
          <div
            className={`report-form-message ${messageType}`}
            role="alert"
          >
            {message}
          </div>
        )}

        <div className="report-form-actions">
          <button type="submit" className="report-submit-button">
            Validate Report
          </button>
        </div>
      </form>
    </div>
  )
}

export default SubmitReport
