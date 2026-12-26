
import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import useAuth from '../../context/useAuth'
import api from '../../services/api'

function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const inputClass =
    'w-full rounded-lg border border-gray-300 py-3 pl-11 pr-12 text-gray-900 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100'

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

      // Send the login details to the backend.
      const response = await api.post('/auth/login', credentials)

      // Extract the token and user returned by the backend.
      const { token, user } = response.data.data

      // Save the token for future protected API requests.
      localStorage.setItem('civictrack_token', token)

      // Update the application's authentication state.
      login(user)

      // Redirect according to the user's actual role.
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
      const message =
        err.response?.data?.message ||
        'Login failed. Please check your connection and try again.'

      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 lg:grid lg:grid-cols-2">

      {/* Branding Section */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-green-950 p-12 text-white lg:flex">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full border border-white/10" />

        <div className="relative z-10">
          <h1 className="text-3xl font-extrabold tracking-tight">
            CivicTrack <span className="text-green-400">GH</span>
          </h1>
          <p className="mt-2 text-sm text-green-200">
            Building better communities together.
          </p>
        </div>

        <div className="relative z-10 max-w-lg">
          <div className="mb-6 inline-flex rounded-full bg-green-800 px-4 py-2 text-sm text-green-100">
            Your community. Your voice. Your impact.
          </div>

          <h2 className="text-5xl font-bold leading-tight">
            Welcome back to your community.
          </h2>

          <p className="mt-6 text-lg leading-8 text-green-100">
            Sign in to report public infrastructure problems, monitor your
            reports, and help make your community better.
          </p>

          <div className="mt-10 space-y-5">
            {[
              'Submit infrastructure reports',
              'Track the progress of your reports',
              'Stay informed about community improvements',
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-700 text-sm">
                  ✓
                </span>
                <span className="text-green-50">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-sm text-green-300">
          © 2026 CivicTrack GH. All rights reserved.
        </p>
      </div>

      {/* Login Form */}
      <div className="flex items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-md">

          {/* Mobile Branding */}
          <div className="mb-8 lg:hidden">
            <h1 className="text-2xl font-extrabold text-green-950">
              CivicTrack <span className="text-green-700">GH</span>
            </h1>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Welcome back
            </h2>
            <p className="mt-2 text-gray-500">
              Sign in to continue to your CivicTrack account.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>

            {/* Email Address */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Email Address
              </label>

              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </span>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Password
              </label>

              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className={inputClass}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {showPassword ? (
                      <>
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                        <circle cx="12" cy="12" r="3" />
                      </>
                    ) : (
                      <>
                        <path d="m3 3 18 18" />
                        <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                        <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a16 16 0 0 1-3.1 3.9" />
                        <path d="M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7a10 10 0 0 0 4-.8" />
                      </>
                    )}
                  </svg>
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="remember"
                name="remember"
                className="h-4 w-4 accent-green-700"
              />
              <label
                htmlFor="remember"
                className="text-sm text-gray-600"
              >
                Remember me
              </label>
            </div>

            {/* Error Message */}
            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-green-800 py-3.5 font-semibold text-white shadow-sm transition hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>

          </form>

          {/* Register Link */}
          <p className="mt-7 text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="font-semibold text-green-700 hover:underline"
            >
              Register
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}

export default Login
