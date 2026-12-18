
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");

    const usernameInput = document.getElementById("username");

    const message = document.getElementById("message");

    const loginButton = document.getElementById("loginButton");

    if (!loginForm) {
        console.error("Login form not found!");
        return;
    }

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const username = usernameInput.value.trim();

        // Validate name
        if (username.length < 2) {

            message.style.color = "red";

            message.textContent = "Please enter your full name.";

            usernameInput.focus();

            return;
        }

        // Save user name
        localStorage.setItem(
            "cartshareUser",
            JSON.stringify(username)
        );

        // Success message
        message.style.color = "green";

        message.textContent = "Login successful! Welcome " + username;

        loginButton.disabled = true;

        loginButton.textContent = "Please wait...";

        // Open dashboard
        setTimeout(function () {

            window.location.href = "dashboard.html";

        }, 800);

    });

});
