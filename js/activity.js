
// ======================================
// CARTSHARE - ACTIVITY HISTORY
// ======================================

function getActivityRooms() {

    try {
        return JSON.parse(
            localStorage.getItem("cartshareRooms") || "[]"
        );
    } catch (error) {
        return [];
    }
}

// Get current username
function getActivityUser() {

    const user = localStorage.getItem("cartshareUser");

    if (!user) return "Guest";

    try {
        return JSON.parse(user);
    } catch (error) {
        return user;
    }
}

// Add activity to room
function addActivity(action) {

    const code = localStorage.getItem("activeRoom");

    const rooms = getActivityRooms();

    const room = rooms.find(r => r.code === code);

    if (!room) return;

    if (!Array.isArray(room.activities)) {
        room.activities = [];
    }

    room.activities.push({

        user: getActivityUser(),

        action: action,

        time: new Date().toLocaleString()

    });

    localStorage.setItem(
        "cartshareRooms",
        JSON.stringify(rooms)
    );

}

// Display activity history
function displayActivities() {

    const list = document.getElementById("activitiesList");

    if (!list) return;

    const code = localStorage.getItem("activeRoom");

    const rooms = getActivityRooms();

    const room = rooms.find(r => r.code === code);

    list.innerHTML = "";

    if (!room) {

        list.textContent = "Shopping room not found.";

        return;

    }

    const codeDisplay = document.getElementById("activityRoomCode");

    if (codeDisplay) {
        codeDisplay.textContent = room.code;
    }

    const activities = Array.isArray(room.activities)
        ? room.activities
        : [];

    if (activities.length === 0) {

        list.textContent = "No activities yet.";

        return;

    }

    // Show newest activity first
    [...activities].reverse().forEach(function (activity) {

        const card = document.createElement("div");

        card.className = "activity-card";

        const heading = document.createElement("h4");

        heading.textContent = "👤 " + activity.user;

        const description = document.createElement("p");

        description.textContent = activity.action;

        const time = document.createElement("small");

        time.textContent = "🕒 " + activity.time;

        card.appendChild(heading);

        card.appendChild(description);

        card.appendChild(time);

        list.appendChild(card);

    });

}

// Page loading
document.addEventListener("DOMContentLoaded", function () {

    displayActivities();

});

// Back to room
function backToRoom() {

    window.location.href = "room.html";

}
