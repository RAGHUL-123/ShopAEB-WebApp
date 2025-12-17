// ==============================
// LAPTOP DATA
// ==============================
const laptops = [
    {
        name: "ASUS ROG Strix G17",
        details: "Ryzen 7 • RTX 4060 • 16GB RAM",
        price: 129999,
        img: "https://m.media-amazon.com/images/I/41bzUofVNtL._SX300_SY300_QL70_FMwebp_.jpg"
    },
    {
        name: "Apple MacBook Air M2",
        details: "8GB RAM • 256GB SSD • 13-inch",
        price: 99999,
        img: "https://m.media-amazon.com/images/I/71f5Eu5lJSL._SX679_.jpg"
    },
    {
        name: "HP Pavilion Gaming",
        details: "i5 12th Gen • GTX 1650 • 8GB RAM",
        price: 67999,
        img: "https://m.media-amazon.com/images/I/41Y2Lk5MECL._SY300_SX300_QL70_FMwebp_.jpg"
    },
    {
        name: "Lenovo IdeaPad Slim 5",
        details: "Ryzen 5 • 16GB RAM • 512GB SSD",
        price: 58999,
        img: "https://m.media-amazon.com/images/I/41pb5nhoUEL._SX300_SY300_QL70_FMwebp_.jpg"
    },
    {
        name: "Acer Aspire Lite",
        details: "i3 11th Gen • 8GB RAM • 512GB SSD",
        price: 34999,
        img: "https://m.media-amazon.com/images/I/41jwNIIB3LL._SY300_SX300_QL70_FMwebp_.jpg"
    },
    {
        name: "MSI Gaming Laptop",
        details: "i7 12th Gen • RTX 3050 • 16GB RAM",
        price: 79999,
        img: "https://m.media-amazon.com/images/I/718Ox9cJ6XL._SX679_.jpg"
    }
];

// ==============================
// ELEMENTS & STATE
// ==============================
const laptopDiv = document.getElementById("laptopList");
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let currentLaptops = laptops;

// ==============================
// LOAD LAPTOPS
// ==============================
function loadLaptops(list) {
    currentLaptops = list;
    laptopDiv.innerHTML = "";

    if (list.length === 0) {
        laptopDiv.innerHTML = `<p style="font-size:18px;">No laptops found 😢</p>`;
        return;
    }

    list.forEach(l => {
        const isWishlisted = wishlist.some(item => item.name === l.name);

        laptopDiv.innerHTML += `
            <div class="product-card">

                <!-- Wishlist -->
                <span class="wishlist-btn ${isWishlisted ? 'active' : ''}"
                      onclick="toggleWishlist('${l.name}')">
                    <i class="fa fa-heart"></i>
                </span>

                <img src="${l.img}">
                <h3>${l.name}</h3>
                <p class="details">${l.details}</p>
                <p class="price">₹${l.price}</p>

                <button class="buy-btn" onclick="buyNow('${l.name}')">
                    Buy Now
                </button>
            </div>
        `;
    });
}

// ==============================
// WISHLIST
// ==============================
function toggleWishlist(productName) {
    const product = laptops.find(p => p.name === productName);
    const exists = wishlist.some(p => p.name === productName);

    if (exists) {
        wishlist = wishlist.filter(p => p.name !== productName);
    } else {
        wishlist.push(product);
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    loadLaptops(currentLaptops);
}

// ==============================
// BUY NOW → PAYMENT PAGE
// ==============================
function buyNow(productName) {
    const product = laptops.find(p => p.name === productName);

    localStorage.setItem("selectedProduct", JSON.stringify(product));
    window.location.href = "payment.html";
}

// ==============================
// INITIAL LOAD
// ==============================
loadLaptops(laptops);
