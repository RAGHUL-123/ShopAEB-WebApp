let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartDiv = document.getElementById("cartItems");

function loadCart() {
    cartDiv.innerHTML = "<h2>Your Cart</h2>";

    if (cart.length === 0) {
        cartDiv.innerHTML += "<p>Your cart is empty.</p>";
        document.getElementById("totalItems").innerText = "Items: 0";
        document.getElementById("totalAmount").innerText = "Subtotal: ₹0";
        return;
    }

    cart.forEach((item, index) => {
        cartDiv.innerHTML += `
            <div class="cart-card">
                <img src="${item.img}">
                
                <div class="cart-info">
                    <h3>${item.name}</h3>
                    <p class="price">₹${item.price}</p>

                    <div class="qty-box">
                        <button class="qty-btn" onclick="decreaseQty(${index})">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="increaseQty(${index})">+</button>
                    </div>

                    <p class="remove-btn" onclick="removeItem(${index})">Remove</p>
                </div>
            </div>
        `;
    });

    updateSummary();
}

function increaseQty(i) {
    cart[i].qty += 1;
    saveCart();
}

function decreaseQty(i) {
    if (cart[i].qty > 1) {
        cart[i].qty -= 1;
    }
    saveCart();
}

function removeItem(i) {
    cart.splice(i, 1);
    saveCart();
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

function updateSummary() {
    let totalItems = 0;
    let totalAmount = 0;

    cart.forEach(item => {
        totalItems += item.qty;
        totalAmount += item.price * item.qty;
    });

    document.getElementById("totalItems").innerText = `Items: ${totalItems}`;
    document.getElementById("totalAmount").innerText = `Subtotal: ₹${totalAmount}`;
}

loadCart();
