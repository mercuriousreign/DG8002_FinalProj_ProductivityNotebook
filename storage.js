// storage.js
const SEED_USERS = [
  { id: 1, username: 'admin', pass: 'pass', files: [] },
  { id: 2, username: 'notadmin', pass: 'pass', files: [] },
]

function getUsers() {
  const raw = localStorage.getItem('users')
  if (!raw) {
    localStorage.setItem('users', JSON.stringify(SEED_USERS))
    return structuredClone(SEED_USERS)
  }
  return JSON.parse(raw)
}

function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users))
}

function getCurrentUser() {
  const id = Number(sessionStorage.getItem('currentUserId'))
  return getUsers().find((u) => u.id === id)
}

function getCurrentFile() {
  const user = getCurrentUser()
  const fileId = Number(sessionStorage.getItem('projectId'))
  return user?.files.find((f) => f.id === fileId)
}

function updateCurrentFile(changes) {
  const users = getUsers()
  const userId = Number(sessionStorage.getItem('currentUserId'))
  const fileId = Number(sessionStorage.getItem('projectId'))
  const file = users
    .find((u) => u.id === userId)
    .files.find((f) => f.id === fileId)
  Object.assign(file, changes, { updatedAt: Date.now() })
  saveUsers(users)
}
