
// ========================================
// CARTSHARE - SHOPPING CART MANAGEMENT
// ========================================

// GET ACTIVE SHOPPING ROOM
function getActiveShoppingRoom() {
    const activeCode = localStorage.getItem("activeRoom");

    if (!activeCode) {
        return null;
    }

    const rooms = getRooms();

    return rooms.find(room => room.code === activeCode) || null;
}

// SAVE SHOPPING ROOM
function saveShoppingRoom(room) {
    const rooms = getRooms();

    const index = rooms.findIndex(r => r.code === room.code);

    if (index !== -1) {
        rooms[index] = room;
        saveRooms(rooms);
    }
}

// RECORD CART ACTIVITY
function recordCartActivity(action) {
    const room = getActiveShoppingRoom();

    if (!room) return;

    if (!room.activities) {
        room.activities = [];
    }

    room.activities.push({
        user: getCurrentUser(),
        action: action,
        time: new Date().toLocaleString()
    });

    saveShoppingRoom(room);
}

// ESCAPE HTML
function escapeHTML(value) {
    const div = document.createElement("div");
    div.textContent = String(value ?? "");
    return div.innerHTML;
}

// ========================================
// FREE DELIVERY TRACKER
// ========================================

function createDeliveryTracker() {
    if (document.getElementById("deliveryTracker")) {
        return;
    }

    const totalElement = document.getElementById("totalAmount");

    if (!totalElement) return;

    const totalSection = totalElement.closest(".total");

    if (!totalSection) return;

    const tracker = document.createElement("div");

    tracker.id = "deliveryTracker";

    tracker.style.cssText = `
        background: #f0fdf4;
        padding: 20px;
        margin-top: 20px;
        border-radius: 10px;
        border: 1px solid #bbf7d0;
    `;

    tracker.innerHTML = `
        <h3 style="color:#166534;">
            🚚 Free Delivery Tracker
        </h3>

        <p id="deliveryMessage">
            Add products to track free delivery.
        </p>

        <div style="
            background:#ddd;
            height:15px;
            border-radius:10px;
            overflow:hidden;
        ">
            <div id="deliveryProgress" style="
                background:#198754;
                width:0%;
                height:15px;
                border-radius:10px;
                transition:width 0.3s;
            "></div>
        </div>

        <p style="font-weight:bold;">
            Minimum Order: ₹500
        </p>
    `;

    totalSection.insertAdjacentElement("afterend", tracker);
}

// UPDATE FREE DELIVERY TRACKER
function updateDeliveryTracker(total) {
    createDeliveryTracker();

    const message = document.getElementById("deliveryMessage");
    const progress = document.getElementById("deliveryProgress");

    if (!message || !progress) return;

    const threshold = 500;

    const remaining = Math.max(0, threshold - total);

    const percentage = Math.min(
        100,
        (total / threshold) * 100
    );

    progress.style.width = percentage + "%";

    if (total >= threshold) {
        message.textContent =
            "🎉 Congratulations! Free Delivery Unlocked!";

        message.style.color = "#198754";
        progress.style.background = "#198754";
    } else {
        message.textContent =
            "Add ₹" + remaining.toFixed(2) +
            " more to unlock Free Delivery.";

        message.style.color = "#b45309";
        progress.style.background = "#f59e0b";
    }
}

// ========================================
// DISPLAY SHOPPING CART
// ========================================

function displayCart() {
    const cartContainer = document.getElementById("cartItems");
    const totalElement = document.getElementById("totalAmount");

    if (!cartContainer || !totalElement) return;

    const room = getActiveShoppingRoom();

    if (!room) {
        cartContainer.textContent = "Shopping room not found.";
        totalElement.textContent = "0.00";
        updateDeliveryTracker(0);
        return;
    }

    if (!room.items) {
        room.items = [];
    }

    let total = 0;

    if (room.items.length === 0) {
        cartContainer.textContent = "Your cart is empty.";

        totalElement.textContent = "0.00";

        updateDeliveryTracker(0);

        return;
    }

    let tableHTML = `
        <table class="cart-table">
            <thead>
                <tr>
                    <th>S.No</th>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Subtotal</th>
                    <th>Added By</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
    `;

    room.items.forEach(function(item, index) {
        const price = Number(item.price) || 0;
        const quantity = Number(item.quantity) || 0;

        const subtotal = price * quantity;

        total += subtotal;

        tableHTML += `
            <tr>
                <td>${index + 1}</td>

                <td>${escapeHTML(item.name)}</td>

                <td>₹${price.toFixed(2)}</td>

                <td>
                    <input
                        type="number"
                        min="1"
                        value="${quantity}"
                        style="width:70px;"
                        onchange="updateQuantity(${index}, this.value)"
                    >
                </td>

                <td>₹${subtotal.toFixed(2)}</td>

                <td>${escapeHTML(item.addedBy || "User")}</td>

                <td>
                    <button
                        class="danger-btn"
                        onclick="removeProduct(${index})"
                    >
                        Remove
                    </button>
                </td>
            </tr>
        `;
    });

    tableHTML += `
            </tbody>
        </table>
    `;

    cartContainer.innerHTML = tableHTML;

    totalElement.textContent = total.toFixed(2);

    // UPDATE DELIVERY TRACKER
    updateDeliveryTracker(total);
}

// ========================================
// ADD PRODUCT
// ========================================

function addProduct(event) {
    event.preventDefault();

    const nameInput = document.getElementById("productName");
    const priceInput = document.getElementById("productPrice");
    const quantityInput = document.getElementById("productQuantity");
    const message = document.getElementById("cartMessage");

    const name = nameInput.value.trim();
    const price = Number(priceInput.value);
    const quantity = Number(quantityInput.value);

    if (!name || !Number.isFinite(price) ||
        !Number.isInteger(quantity) ||
        price <= 0 || quantity < 1) {

        message.textContent = "Please enter valid product details.";
        message.style.color = "red";
        return;
    }

    const room = getActiveShoppingRoom();

    if (!room) {
        message.textContent = "Shopping room not found.";
        message.style.color = "red";
        return;
    }

    if (!room.items) {
        room.items = [];
    }

    room.items.push({
        name: name,
        price: price,
        quantity: quantity,
        addedBy: getCurrentUser()
    });

    saveShoppingRoom(room);

    recordCartActivity("added product: " + name);

    message.textContent = "Product added successfully!";
    message.style.color = "green";

    document.getElementById("productForm").reset();

    quantityInput.value = 1;

    displayCart();
}

// ========================================
// UPDATE PRODUCT QUANTITY
// ========================================

function updateQuantity(index, newQuantity) {
    const quantity = Number(newQuantity);

    if (!Number.isInteger(quantity) || quantity < 1) {
        alert("Please enter a valid quantity.");
        displayCart();
        return;
    }

    const room = getActiveShoppingRoom();

    if (!room || !room.items[index]) return;

    room.items[index].quantity = quantity;

    saveShoppingRoom(room);

    recordCartActivity(
        "updated quantity of " + room.items[index].name
    );

    displayCart();
}

// ========================================
// REMOVE PRODUCT
// ========================================

function removeProduct(index) {
    const room = getActiveShoppingRoom();

    if (!room || !room.items[index]) return;

    const productName = room.items[index].name;

    const confirmDelete = confirm(
        "Are you sure you want to remove " + productName + "?"
    );

    if (!confirmDelete) return;

    room.items.splice(index, 1);

    saveShoppingRoom(room);

    recordCartActivity("removed product: " + productName);

    displayCart();
}

// ========================================
// PAGE LOAD
// ========================================

document.addEventListener("DOMContentLoaded", function() {

    const productForm = document.getElementById("productForm");

    if (productForm) {
        productForm.addEventListener("submit", addProduct);
    }

    createDeliveryTracker();

    displayCart();

});
