
// ========================================
// CARTSHARE - ROOM MANAGEMENT
// ========================================


// GET CURRENT USER
function getCurrentUser() {
    const user = localStorage.getItem("cartshareUser");

    if (!user) {
        return null;
    }

    try {
        return JSON.parse(user);
    } catch (error) {
        return user;
    }
}


// GET ALL ROOMS
function getRooms() {
    try {
        return JSON.parse(
            localStorage.getItem("cartshareRooms") || "[]"
        );
    } catch (error) {
        return [];
    }
}


// SAVE ROOMS
function saveRooms(rooms) {
    localStorage.setItem(
        "cartshareRooms",
        JSON.stringify(rooms)
    );
}


// GENERATE UNIQUE ROOM CODE
function generateRoomCode() {
    return Math.random()
        .toString(36)
        .substring(2, 8)
        .toUpperCase();
}


// ========================================
// CREATE ROOM
// ========================================

function createRoom() {

    const username = getCurrentUser();

    if (!username) {
        alert("Please login first!");
        window.location.href = "index.html";
        return;
    }

    const rooms = getRooms();

    let roomCode;

    // Generate unique code
    do {
        roomCode = generateRoomCode();
    } while (rooms.some(room => room.code === roomCode));

    // Create new room
    const newRoom = {
        code: roomCode,
        createdBy: username,
        members: [username],
        items: [],
        activities: [
            {
                user: username,
                action: "created the room",
                time: new Date().toLocaleString()
            }
        ]
    };

    rooms.push(newRoom);

    saveRooms(rooms);

    // Do not open room automatically
    localStorage.removeItem("activeRoom");

    // Show generated room code
    alert(
        "Room Created Successfully!\n\n" +
        "Your Room Code: " + roomCode +
        "\n\nPlease enter this code in Join Room to open your room."
    );

}


// ========================================
// JOIN ROOM
// ========================================

function joinRoom() {

    const username = getCurrentUser();

    const input = document.getElementById("roomCode");

    const message = document.getElementById("dashboardMessage");

    if (!username) {
        alert("Please login first!");
        window.location.href = "index.html";
        return;
    }

    if (!input) {
        alert("Room Code input not found!");
        return;
    }

    const code = input.value.trim().toUpperCase();

    if (!code) {

        if (message) {
            message.textContent = "Please enter Room Code.";
            message.style.color = "red";
        } else {
            alert("Please enter Room Code.");
        }

        return;
    }

    const rooms = getRooms();

    const room = rooms.find(
        r => r.code === code
    );

    // Check room exists
    if (!room) {

        if (message) {
            message.textContent = "Invalid Room Code! Please try again.";
            message.style.color = "red";
        } else {
            alert("Invalid Room Code! Please try again.");
        }

        return;
    }

    // Check members array
    if (!room.members) {
        room.members = [];
    }

    // Add user if not already a member
    if (!room.members.includes(username)) {

        room.members.push(username);

        if (!room.activities) {
            room.activities = [];
        }

        room.activities.push({
            user: username,
            action: "joined the room",
            time: new Date().toLocaleString()
        });

        saveRooms(rooms);
    }

    // Set active room only after successful joining
    localStorage.setItem("activeRoom", code);

    window.location.href = "room.html";

}


// ========================================
// DISPLAY ROOM DETAILS
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    const username = getCurrentUser();

    const welcomeUser = document.getElementById("welcomeUser");

    if (welcomeUser && username) {
        welcomeUser.textContent = "Welcome, " + username + "!";
    }

    const roomDisplay = document.getElementById("roomCodeDisplay");

    // Run only on Shopping Room page
    if (!roomDisplay) {
        return;
    }

    const activeCode = localStorage.getItem("activeRoom");

    // Do not allow opening without joining
    if (!activeCode) {
        alert("Please enter Room Code to access the Shopping Room.");
        window.location.href = "dashboard.html";
        return;
    }

    const rooms = getRooms();

    const currentRoom = rooms.find(
        room => room.code === activeCode
    );

    // Check room exists
    if (!currentRoom) {

        localStorage.removeItem("activeRoom");

        alert("Room Not Found! Please join using a valid Room Code.");

        window.location.href = "dashboard.html";
        return;
    }

    // Check user is a member
    if (!currentRoom.members ||
        !currentRoom.members.includes(username)) {

        localStorage.removeItem("activeRoom");

        alert("You are not a member of this room.");

        window.location.href = "dashboard.html";
        return;
    }

    // Display room code
    roomDisplay.textContent = currentRoom.code;

    // Display room members
    const membersList = document.getElementById("membersList");

    if (membersList) {

        membersList.innerHTML = "";

        currentRoom.members.forEach(function (member) {

            const li = document.createElement("li");

            li.textContent = "👤 " + member;

            membersList.appendChild(li);

        });

    }

});


// ========================================
// COPY ROOM CODE
// ========================================

function copyRoomCode() {

    const code = localStorage.getItem("activeRoom");

    if (!code) {
        alert("Room Code not found!");
        return;
    }

    if (navigator.clipboard && window.isSecureContext) {

        navigator.clipboard.writeText(code)

            .then(function () {
                alert("Room Code copied successfully: " + code);
            })

            .catch(function () {
                alert("Your Room Code: " + code);
            });

    } else {

        alert("Your Room Code: " + code);

    }

}


// ========================================
// LOGOUT
// ========================================

function logout() {

    localStorage.removeItem("cartshareUser");

    localStorage.removeItem("activeRoom");

    window.location.href = "index.html";

}


// ========================================
// BACK TO DASHBOARD
// ========================================

function goToDashboard() {

    localStorage.removeItem("activeRoom");

    window.location.href = "dashboard.html";

}
