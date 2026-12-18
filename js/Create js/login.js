
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const message = document.getElementById("message");

    if (username === "") {
        message.textContent = "Please enter your name";
        return;
    }

    saveData("cartshareUser", username);

    message.style.color = "green";
    message.textContent = "Login successful! Welcome " + username;

    setTimeout(function() {
        window.location.href = "dashboard.html";
    }, 1000);

});
