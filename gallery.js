// gallery.js
window.addEventListener('DOMContentLoaded', () => {
  const rawUser = sessionStorage.getItem('currentUser')

  // Protect the route: kick them back to login if no data is found
  if (!rawUser) {
    window.location.href = 'login.html'
    return
  }

  // Parse the JSON string back into a JavaScript object
  const user = JSON.parse(rawUser)
  console.log(user)

  // Display the user's info on the gallery page
  document.getElementById('profileview').textContent =
    `Welcome, ${user.username}!`
})

function logout() {
  sessionStorage.clear()
  window.location.href('login.html')
}
