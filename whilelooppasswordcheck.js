let username;
let password;
let loggedin = false

while (!loggedin) {
    username = window.prompt(`Please enter your username:`)
    password = window.prompt(`Please enter your password:`)

    if (username === "myUsername" && password === "myPassword") {
        console.log(`You are logged in!`)
        document.getElementById('myh1').textContent = `Welcome ${username}`
        loggedin = true
    }

    else {
        console.log(`Wrong username or password!!`)
    }
    }
