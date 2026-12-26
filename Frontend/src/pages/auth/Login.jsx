
import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import useAuth from '../../context/useAuth'
import api from '../../services/api'
import '../../styles/auth.css'

function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const formData = new FormData(e.currentTarget)

      const credentials = {
        email: formData.get('email'),
        password: formData.get('password'),
      }

      const response = await api.post('/auth/login', credentials)
      const { token, user } = response.data.data

      localStorage.setItem('civictrack_token', token)
      login(user)

      const dashboardByRole = {
        Citizen: '/citizen/dashboard',
        Administrator: '/admin/dashboard',
        'Responsible Department Personnel': '/department/dashboard',
      }

      const redirectTo =
        location.state?.from?.pathname ||
        dashboardByRole[user.role] ||
        '/login'

      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Login failed. Please check your connection and try again.'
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

            <h2>Welcome back to your community.</h2>

            <p>
              Sign in to report public infrastructure problems, monitor your
              reports, and help make your community better.
            </p>

            <ul className="auth-benefits">
              <li>
                <span aria-hidden="true">✓</span>
                Submit infrastructure reports
              </li>
              <li>
                <span aria-hidden="true">✓</span>
                Track the progress of your reports
              </li>
              <li>
                <span aria-hidden="true">✓</span>
                Stay informed about community improvements
              </li>
            </ul>
          </div>
        </div>

        <p className="auth-copyright">
          © 2026 CivicTrack GH. All rights reserved.
        </p>
      </section>

      <section className="auth-form-panel">
        <div className="auth-mobile-brand">
          <Link to="/login" className="auth-brand-name">
            CivicTrack <span>GH</span>
          </Link>
          <p>Building better communities together.</p>
        </div>

        <div className="auth-form-container">
          <div className="auth-form-heading">
            <span className="auth-form-eyebrow">WELCOME BACK</span>
            <h1>Sign in to your account</h1>
            <p>
              Enter your account details to continue to CivicTrack.
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-field">
              <label htmlFor="email">Email Address</label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
                autoComplete="email"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="password">Password</label>

              <div className="auth-password-wrapper">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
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
            </div>

            <label className="auth-remember">
              <input type="checkbox" name="remember" />
              <span>Remember me</span>
            </label>

            {error && (
              <div className="auth-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="auth-submit-button"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
              {!loading && <span aria-hidden="true">→</span>}
            </button>
          </form>

          <p className="auth-register-prompt">
            Don't have an account?{' '}
            <Link to="/register">Create an account</Link>
          </p>
        </div>

        <p className="auth-mobile-copyright">
          © 2026 CivicTrack GH. All rights reserved.
        </p>
      </section>
    </main>
  )
}

export default Login
