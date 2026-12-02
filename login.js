const form = document.getElementById('form')
const username = document.getElementById('username')
const pass = document.getElementById('password')

const data = [
  { id: 1, username: 'admin', pass: 'pass', files: [{ name: "nothing",content:null },{ name: "k",content:null }]},
  { id: 2, username: 'notadmin', pass: 'pass', files: [] },
]

form.addEventListener('submit', (event) => {
  event.preventDefault()

  const inputname = username.value.trim()
  const inputpass = pass.value
  const clickedButton = event.submitter
  console.log('value is ' + clickedButton.value, 'name is' + clickedButton.name)

  if (inputname === '') {
    console.log('cant be blank')
    username.value = 'Cant be blank'
  }

  if (clickedButton.name === 'login') {
    try {
      const userdata = data.find((user) => user.username === inputname)
      console.log(userdata)
      if (userdata.pass === inputpass) {
        console.log('stuffs')
        sessionStorage.setItem('currentUser', JSON.stringify(userdata))
        window.location.href = 'gallery.html'
      }
    } catch (error) {
      console.log('user not found')
    }
  }

  if (clickedButton.name === 'register') {
    const inputname = username.value.trim()
    const inputpass = pass.value

    try {
      const userdata = data.find((user) => user.username === inputname)

      if (!userdata) {
        const nextId = data.length > 0 ? data[data.length - 1].id + 1 : 1
        data.push({
          id: nextId,
          username: inputname,
          pass: inputpass,
          files: { file1: {} },
        })
        sessionStorage.setItem(
          'currentUser',
          JSON.stringify(data[data.length - 1]),
        )
        window.location.href = 'gallery.html'
      }
    } catch (error) {
      console.log('user not found')
    }
  }
})

// function onLogin() {
//   const inputname = username.value.trim()
//   const inputpass = pass.value

//   if (inputname === '') {
//     console.log('cant be blank')
//     username.value = 'Cant be blank'
//   }
//   try {
//     const userdata = data.find((user) => user.username === inputname)
//     console.log(userdata)
//     if (userdata.pass === inputpass) {
//       console.log('stuffs')
//       sessionStorage.setItem('currentUser', JSON.stringify(userdata))
//       window.location.replace = 'gallery.html'
//     }
//   } catch (error) {
//     console.log('user not found')
//   }
// }

function onRegister() {
  const inputname = username.value.trim()
  const inputpass = pass.value

  try {
    const userdata = data.find((user) => user.username === inputname)
    if (!userdata) {
      data.join({
        id: data.length + 1,
        username: inputname,
        pass: inputpass,
        files: { file1: {} },
      })
      sessionStorage.setItem('currentUser', JSON.stringify(userdata))
      window.location.href = 'gallery.html'
    }
  } catch (error) {
    console.log('user not found')
  }
}
