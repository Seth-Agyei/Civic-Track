
import { useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'
import '../../styles/auth.css'

function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const requirements = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  }

  const strength = Object.values(requirements).filter(Boolean).length

  const strengthLabel =
    password.length === 0
      ? ''
      : strength <= 2
        ? 'Weak'
        : strength === 3
          ? 'Fair'
          : strength === 4
            ? 'Good'
            : 'Strong'

  const strengthColor =
    strength <= 2
      ? 'auth-strength-weak'
      : strength === 3
        ? 'auth-strength-fair'
        : strength === 4
          ? 'auth-strength-good'
          : 'auth-strength-strong'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    const missingRequirements = []

    if (!requirements.length) missingRequirements.push('at least 8 characters')
    if (!requirements.uppercase) missingRequirements.push('one uppercase letter (A-Z)')
    if (!requirements.lowercase) missingRequirements.push('one lowercase letter (a-z)')
    if (!requirements.number) missingRequirements.push('one number (0-9)')
    if (!requirements.special) missingRequirements.push('one special character (!@#)')

    if (missingRequirements.length > 0) {
      setError(`Your password is missing: ${missingRequirements.join(', ')}.`)
      return
    }

    if (password !== confirmPassword) {
      setError('Your passwords do not match. Please try again.')
      return
    }

    const form = e.currentTarget
    const formData = new FormData(form)

    const registrationData = {
      firstName: formData.get('first_name'),
      lastName: formData.get('last_name'),
      email: formData.get('email'),
      phoneNumber: formData.get('phone_number'),
      password,
    }

    setLoading(true)

    try {
      await api.post('/users', registrationData)

      setSuccess('Account created successfully! You can now sign in.')

      form.reset()
      setPassword('')
      setConfirmPassword('')
      setShowPassword(false)
      setShowConfirmPassword(false)
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Registration failed. Please check your connection and try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-brand-panel">
        <div className="auth-brand-decoration auth-decoration-one" />
        <div className="auth-brand-decoration auth-decoration-two" />

        <div className="auth-brand-content">
          <Link to="/login" className="auth-brand-name">
            CivicTrack <span>GH</span>
          </Link>

          <p className="auth-brand-tagline">
            Building better communities together.
          </p>

          <div className="auth-brand-message">
            <span className="auth-brand-label">
              YOUR COMMUNITY. YOUR VOICE. YOUR IMPACT.
            </span>

            <h2>Make your community a better place.</h2>

            <p>
              Report public infrastructure problems, follow their progress,
              and help build a better Ghana.
            </p>

            <ul className="auth-benefits">
              <li><span aria-hidden="true">✓</span> Report infrastructure problems easily</li>
              <li><span aria-hidden="true">✓</span> Track the progress of your reports</li>
              <li><span aria-hidden="true">✓</span> Help responsible departments take action</li>
            </ul>
          </div>
        </div>

        <p className="auth-copyright">
          © 2026 CivicTrack GH. All rights reserved.
        </p>
      </section>

      <section className="auth-form-panel auth-register-panel">
        <div className="auth-mobile-brand">
          <Link to="/login" className="auth-brand-name">
            CivicTrack <span>GH</span>
          </Link>
          <p>Building better communities together.</p>
        </div>

        <div className="auth-form-container auth-register-container">
          <div className="auth-form-heading">
            <span className="auth-form-eyebrow">JOIN CIVICTRACK GH</span>
            <h1>Create your account</h1>
            <p>Join CivicTrack GH and make your voice count.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-register-grid">
              <div className="auth-field">
                <label htmlFor="first_name">First Name</label>
                <input
                  id="first_name"
                  type="text"
                  name="first_name"
                  placeholder="First name"
                  required
                  autoComplete="given-name"
                />
              </div>

              <div className="auth-field">
                <label htmlFor="last_name">Last Name</label>
                <input
                  id="last_name"
                  type="text"
                  name="last_name"
                  placeholder="Last name"
                  required
                  autoComplete="family-name"
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="register_email">Email Address</label>
              <input
                id="register_email"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
                autoComplete="email"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="phone_number">Phone Number</label>
              <input
                id="phone_number"
                type="tel"
                name="phone_number"
                placeholder="e.g. 0241234567"
                required
                autoComplete="tel"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="register_password">Password</label>

              <div className="auth-password-wrapper">
                <input
                  id="register_password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Create your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  className="auth-password-toggle"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              {password.length > 0 && (
                <div className="auth-password-strength">
                  <div className="auth-strength-heading">
                    <span>Password strength</span>
                    <strong>{strengthLabel}</strong>
                  </div>

                  <div className="auth-strength-track">
                    <div
                      className={`auth-strength-bar ${strengthColor}`}
                      style={{ width: `${(strength / 5) * 100}%` }}
                    />
                  </div>

                  <ul className="auth-password-requirements">
                    {[
                      ['length', 'At least 8 characters'],
                      ['uppercase', 'One uppercase letter'],
                      ['lowercase', 'One lowercase letter'],
                      ['number', 'One number'],
                      ['special', 'One special character'],
                    ].map(([key, label]) => (
                      <li
                        key={key}
                        className={requirements[key] ? 'requirement-met' : ''}
                      >
                        <span>{requirements[key] ? '✓' : '○'}</span>
                        {label}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="auth-field">
              <label htmlFor="confirm_password">Confirm Password</label>

              <div className="auth-password-wrapper">
                <input
                  id="confirm_password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirm_password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  className="auth-password-toggle"
                  onClick={() => setShowConfirmPassword((current) => !current)}
                  aria-label={
                    showConfirmPassword
                      ? 'Hide confirm password'
                      : 'Show confirm password'
                  }
                >
                  {showConfirmPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <label className="auth-terms">
              <input type="checkbox" name="terms" required />
              <span>
                I agree to the{' '}
                <Link to="/terms">Terms and Conditions</Link>
                {' '}and{' '}
                <Link to="/privacy">Privacy Policy</Link>.
              </span>
            </label>

            {error && (
              <div className="auth-error" role="alert">
                {error}
              </div>
            )}

            {success && (
              <div className="auth-success" role="status">
                {success}
              </div>
            )}

            <button
              type="submit"
              className="auth-submit-button"
              disabled={loading}
            >
              {loading ? 'Creating account...' : 'Create Account'}
              {!loading && <span aria-hidden="true">→</span>}
            </button>
          </form>

          <p className="auth-register-prompt">
            Already have an account?{' '}
            <Link to="/login">Sign in</Link>
          </p>
        </div>

        <p className="auth-mobile-copyright">
          © 2026 CivicTrack GH. All rights reserved.
        </p>
      </section>
    </main>
  )
}

export default Register
