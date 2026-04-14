// LOGIN
// LOGIN
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    let storedUser = localStorage.getItem("username");
    let storedPass = localStorage.getItem("password");

    if (user === storedUser && pass === storedPass) {
        alert("Login Successful ✅");

        // ✅ Redirect to HOME page (CHANGE HERE)
        window.location.href = "home.html";

    } else {
        document.getElementById("error").innerText = "Invalid Username or Password ❌";
    }
}

// SIGNUP
function signup() {
    let user = document.getElementById("newUser").value;
    let pass = document.getElementById("newPass").value;

    if (user === "" || pass === "") {
        document.getElementById("msg").innerText = "Please fill all fields ⚠️";
        return;
    }

    localStorage.setItem("username", user);
    localStorage.setItem("password", pass);

    document.getElementById("msg").innerText = "Account created successfully ✅";

    // ✅ Optional: auto redirect to login
    setTimeout(() => {
        window.location.href = "login.html";
    }, 1500);
}