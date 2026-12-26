
import { useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'

// Reusable input icons
function Icon({ type }) {
  const icons = {
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
      </>
    ),
    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
    ),
    lock: (
      <>
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>
    ),
  }

  return (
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
      {icons[type]}
    </svg>
  )
}

// Reusable password visibility icon
function EyeIcon({ visible }) {
  return (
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
      {visible ? (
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
  )
}

const inputClass =
  'w-full rounded-lg border border-gray-300 py-3 pl-11 pr-4 text-gray-900 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100'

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
      ? 'bg-red-500'
      : strength === 3
        ? 'bg-yellow-500'
        : strength === 4
          ? 'bg-blue-500'
          : 'bg-green-600'

 const handleSubmit = async (e) => {
  e.preventDefault()

  setError('')
  setSuccess('')

  const missingRequirements = []

  if (!requirements.length) {
    missingRequirements.push('at least 8 characters')
  }

  if (!requirements.uppercase) {
    missingRequirements.push('one uppercase letter (A-Z)')
  }

  if (!requirements.lowercase) {
    missingRequirements.push('one lowercase letter (a-z)')
  }

  if (!requirements.number) {
    missingRequirements.push('one number (0-9)')
  }

  if (!requirements.special) {
    missingRequirements.push('one special character (!@#)')
  }

  if (missingRequirements.length > 0) {
    setError(
      `Your password is missing: ${missingRequirements.join(', ')}.`
    )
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
            Make your community a better place.
          </h2>

          <p className="mt-6 text-lg leading-8 text-green-100">
            Report public infrastructure problems, follow their progress,
            and help build a better Ghana.
          </p>

          <div className="mt-10 space-y-5">
            {[
              'Report infrastructure problems easily',
              'Track the progress of your reports',
              'Help responsible departments take action',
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

      {/* Registration Form */}
      <div className="flex items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-xl">

          <div className="mb-8 lg:hidden">
            <h1 className="text-2xl font-extrabold text-green-950">
              CivicTrack <span className="text-green-700">GH</span>
            </h1>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Create your account
            </h2>
            <p className="mt-2 text-gray-500">
              Join CivicTrack GH and make your voice count.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>

            {/* First Name and Last Name */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  First Name
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                    <Icon type="user" />
                  </span>
                  <input
                    type="text"
                    name="first_name"
                    placeholder="First name"
                    required
                    autoComplete="given-name"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Last Name
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                    <Icon type="user" />
                  </span>
                  <input
                    type="text"
                    name="last_name"
                    placeholder="Last name"
                    required
                    autoComplete="family-name"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                  <Icon type="email" />
                </span>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Phone Number
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                  <Icon type="phone" />
                </span>
                <input
                  type="tel"
                  name="phone_number"
                  placeholder="e.g. 0241234567"
                  required
                  autoComplete="tel"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Password
              </label>

              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                  <Icon type="lock" />
                </span>

                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Create your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="new-password"
                  className={`${inputClass} pr-12`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <EyeIcon visible={showPassword} />
                </button>
              </div>

              {password.length > 0 && (
                <div className="mt-3">
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-gray-500">Password strength</span>
                    <span className="font-semibold text-gray-700">
                      {strengthLabel}
                    </span>
                  </div>

                  <div className="h-1.5 overflow-hidden rounded-full bg-gray-200">
                    <div
                      className={`h-full rounded-full transition-all ${strengthColor}`}
                      style={{ width: `${(strength / 5) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Confirm Password
              </label>

              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                  <Icon type="lock" />
                </span>

                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirm_password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  autoComplete="new-password"
                  className={`${inputClass} pr-12`}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  aria-label={
                    showConfirmPassword
                      ? 'Hide confirm password'
                      : 'Show confirm password'
                  }
                >
                  <EyeIcon visible={showConfirmPassword} />
                </button>
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="terms"
                name="terms"
                required
                className="mt-1 h-4 w-4 accent-green-700"
              />

              <label htmlFor="terms" className="text-sm text-gray-600">
                I agree to the{' '}
                <Link
                  to="/terms"
                  className="font-medium text-green-700 hover:underline"
                >
                  Terms and Conditions
                </Link>{' '}
                and{' '}
                <Link
                  to="/privacy"
                  className="font-medium text-green-700 hover:underline"
                >
                  Privacy Policy
                </Link>.
              </label>
            </div>

            {error && (
  <div
    role="alert"
    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
  >
    {error}
  </div>
)}

{success && (
  <div
    role="status"
    className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
  >
    {success}
  </div>
)}

            {/* Submit */}
            <button
            type="submit"
            disabled={loading}
           className="w-full rounded-lg bg-green-800 py-3.5 font-semibold text-white shadow-sm transition hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
           {loading ? 'Creating Account...' : 'Create Account'}
            </button>

          </form>

          <p className="mt-7 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-green-700 hover:underline"
            >
              Sign in
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}

export default Register
