export function clearAuthSession() {
  localStorage.removeItem('civictrack_token')
  localStorage.removeItem('civictrack_user')
}