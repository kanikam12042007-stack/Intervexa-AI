// SHOW AND HIDE PASSWORD

function togglePassword(id, icon) {

    const password = document.getElementById(id);

    if (password.type === "password") {
        password.type = "text";
        icon.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        password.type = "password";
        icon.classList.replace("fa-eye-slash", "fa-eye");
    }

}


// REGISTRATION

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("fullName").value.trim();

        let email = document.getElementById("registerEmail").value.trim();

        let password = document.getElementById("registerPassword").value;

        let confirm = document.getElementById("confirmPassword").value;

        if (password !== confirm) {
            alert("Passwords do not match!");
            return;
        }

        // Save demo account in browser storage
        localStorage.setItem("userName", name);
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userPassword", password);

        alert("Registration successful!");

        window.location.href = "login.html";

    });

}


// LOGIN

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let email = document.getElementById("loginEmail").value.trim();

        let password = document.getElementById("loginPassword").value;

        let savedEmail = localStorage.getItem("userEmail");

        let savedPassword = localStorage.getItem("userPassword");

        if (email === savedEmail && password === savedPassword) {

            alert("Login Successful! Welcome to Interview Mate AI.");

            window.location.href = "interview.html";

        } else {

            alert("Invalid email or password. Please register first.");

        }

    });

}