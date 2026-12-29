
import useAuth from '../../context/useAuth'
import '../../styles/my-profile.css'

function MyProfile() {
  const { user } = useAuth()

  const fullName = [user?.firstName, user?.lastName]
    .filter(Boolean)
    .join(' ')

  const initials = [user?.firstName, user?.lastName]
    .filter(Boolean)
    .map((name) => name.charAt(0).toUpperCase())
    .join('')

  return (
    <div className="profile-page">
      <header className="dashboard-header">
        <div>
          <h1>My Profile</h1>
          <p>View your CivicTrack account information.</p>
        </div>
      </header>

      {!user ? (
        <section className="profile-error">
          Unable to retrieve your account information. Please sign in again.
        </section>
      ) : (
        <>
          <section className="profile-overview">
            <div className="profile-avatar">
              {initials || 'CT'}
            </div>

            <div>
              <h2 className="profile-name">
                {fullName || 'CivicTrack User'}
              </h2>

              <p className="profile-email">
                {user.email || 'Email not available'}
              </p>

              <span className="profile-role">
                {user.role || 'Role not available'}
              </span>
            </div>
          </section>

          <section className="profile-information">
            <div className="profile-section-heading">
              <h2>Personal Information</h2>
              <p>Your registered account details.</p>
            </div>

            <div className="profile-details-grid">
              <div className="profile-detail">
                <p className="profile-detail-label">First Name</p>
                <p className="profile-detail-value">
                  {user.firstName || 'Not available'}
                </p>
              </div>

              <div className="profile-detail">
                <p className="profile-detail-label">Last Name</p>
                <p className="profile-detail-value">
                  {user.lastName || 'Not available'}
                </p>
              </div>

              <div className="profile-detail">
                <p className="profile-detail-label">Email Address</p>
                <p className="profile-detail-value">
                  {user.email || 'Not available'}
                </p>
              </div>

              <div className="profile-detail">
                <p className="profile-detail-label">Account Role</p>
                <p className="profile-detail-value">
                  {user.role || 'Not available'}
                </p>
              </div>
            </div>
          </section>

          <section className="profile-notice">
            <div className="profile-notice-icon">i</div>

            <div>
              <h2>About your profile</h2>
              <p>
                Your account information is displayed here for reference.
                Profile editing is not currently available.
              </p>
            </div>
          </section>
        </>
      )}
    </div>
  )
}

export default MyProfile
