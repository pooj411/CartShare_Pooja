
// ======================================
// CARTSHARE - RECEIPT GENERATION
// ======================================

function generateReceipt() {

    const roomCode = localStorage.getItem("activeRoom");

    const rooms = JSON.parse(
        localStorage.getItem("cartshareRooms") || "[]"
    );

    const room = rooms.find(r => r.code === roomCode);

    if (!room || !room.items || room.items.length === 0) {

        alert("Your shopping cart is empty!");

        return;
    }

    let total = 0;

    let rows = "";

    room.items.forEach(function(item, index) {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        rows += `
            <tr>
                <td>${index + 1}</td>
                <td>${escapeReceipt(item.name)}</td>
                <td>₹${Number(item.price).toFixed(2)}</td>
                <td>${item.quantity}</td>
                <td>₹${subtotal.toFixed(2)}</td>
            </tr>
        `;

    });

    const date = new Date().toLocaleString();

    const receiptWindow = window.open("", "_blank");

    if (!receiptWindow) {

        alert("Please allow pop-ups to generate your receipt.");

        return;
    }

    receiptWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>CartShare Shopping Receipt</title>

            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 30px;
                    color: #263b80;
                }

                .receipt {
                    max-width: 750px;
                    margin: auto;
                    border: 2px solid #263b80;
                    padding: 25px;
                    border-radius: 10px;
                }

                h1, h2 {
                    text-align: center;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 25px;
                }

                th, td {
                    border: 1px solid #ccc;
                    padding: 12px;
                    text-align: center;
                }

                th {
                    background: #263b80;
                    color: white;
                }

                .total {
                    text-align: right;
                    margin-top: 25px;
                }

                .print-btn {
                    display: block;
                    margin: 25px auto;
                    padding: 12px 25px;
                    background: #263b80;
                    color: white;
                    border: none;
                    cursor: pointer;
                    border-radius: 6px;
                }

                @media print {
                    .print-btn {
                        display: none;
                    }
                }
            </style>
        </head>

        <body>

            <div class="receipt">

                <h1>🛒 CartShare</h1>

                <h2>Shopping Receipt</h2>

                <hr>

                <p><b>Room Code:</b> ${escapeReceipt(room.code)}</p>

                <p><b>Date:</b> ${escapeReceipt(date)}</p>

                <table>

                    <thead>
                        <tr>
                            <th>S.No</th>
                            <th>Product</th>
                            <th>Price</th>
                            <th>Quantity</th>
                            <th>Subtotal</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${rows}
                    </tbody>

                </table>

                <div class="total">

                    <h2>Total: ₹${total.toFixed(2)}</h2>

                </div>

                <hr>

                <h3 style="text-align:center">
                    Thank You for Shopping with CartShare!
                </h3>

                <button class="print-btn"
                    onclick="window.print()">
                    Download / Save as PDF
                </button>

            </div>

        </body>
        </html>
    `);

    receiptWindow.document.close();

}

function escapeReceipt(value) {

    const div = document.createElement("div");

    div.textContent = String(value ?? "");

    return div.innerHTML;

}
