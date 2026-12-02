// gallery.js

window.addEventListener('DOMContentLoaded', () => {
  const user = getCurrentUser()
  if (!user) {
    window.location.href = 'login.html'
    return
  }
  const gallery = document.getElementById('showcase')
  document.getElementById('createnew').addEventListener('click', () => {
    const name = prompt('Notebook name?')
    if (!name) return
    const users = getUsers()
    const me = users.find((u) => u.id === user.id)
    const newFile = { id: Date.now(), name, content: null, updatedAt: null }
    me.files.push(newFile)
    saveUsers(users)
    sessionStorage.setItem('projectId', newFile.id)
    window.location.href = 'whiteboard.html'
  })
  // Protect the route: kick them back to login if no data is found

  // Display the user's info on the gallery page
  document.getElementById('profileview').textContent =
    `Welcome, ${user.username}!`

  user.files.forEach((file) => {
    const item = document.createElement('div')
    const itemname = document.createElement('div')
    const itemicon = document.createElement('div')
    itemicon.className =
      'bg-[url(icons/clipart-0061%204.svg)] w-20 h-20 bg-contain bg-no-repeat'
    itemname.className = 'text-xl'
    itemname.innerText = file.name
    console.log('files', file.name)
    item.className =
      'item h-fit justify-items-center hover:scale-105 transition-all'
    item.appendChild(itemicon)
    item.appendChild(itemname)
    item.addEventListener('click', () => {
      sessionStorage.setItem('projectId', file.id)
      window.location.href = 'whiteboard.html'
    })
    gallery.appendChild(item)
  })
})

function logout() {
  sessionStorage.clear()
  window.location.href = 'login.html'
}
