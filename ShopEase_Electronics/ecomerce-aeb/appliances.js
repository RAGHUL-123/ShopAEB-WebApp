// ==============================
// APPLIANCES DATA
// ==============================
const appliances = [
    {
        name: "LG 7kg Washing Machine",
        brand: "LG",
        type: "Washer",
        details: "Front Load • 5 Star • Smart Inverter",
        price: 23999,
        img: "https://m.media-amazon.com/images/I/31s00NRLEfL._AC_SX522_.jpg"
    },
    {
        name: "Samsung 253L Refrigerator",
        brand: "Samsung",
        type: "Fridge",
        details: "Digital Inverter • 2 Star • Double Door",
        price: 23990,
        img: "https://sharptronics.in/cdn/shop/products/71A-tOXZ4gL._AC_SL1500.jpg?v=1619690223"
    },
    {
        name: "Whirlpool 1.5 Ton AC",
        brand: "Whirlpool",
        type: "AC",
        details: "Inverter • 5 Star • Copper Condenser",
        price: 36999,
        img: "https://m.media-amazon.com/images/I/31KqRALQiGL._SX342_SY445_QL70_FMwebp_.jpg"
    },
    {
        name: "Panasonic Microwave Oven",
        brand: "Panasonic",
        type: "Oven",
        details: "23L • Touch Control • Auto Cook",
        price: 9499,
        img: "https://m.media-amazon.com/images/I/41JFzwva1xL._SX342_SY445_QL70_FMwebp_.jpg"
    },
    {
        name: "LG 1.5 Ton Split AC",
        brand: "LG",
        type: "AC",
        details: "Dual Inverter • 5 Star • AI Cooling",
        price: 41999,
        img: "https://m.media-amazon.com/images/I/61JZ82cn8WL._SX679_.jpg"
    },
    {
        name: "Godrej 190L Refrigerator",
        brand: "Godrej",
        type: "Fridge",
        details: "1 Star • Direct Cool • Toughened Glass",
        price: 15999,
        img: "https://m.media-amazon.com/images/I/31yJYmCj4AL._SX342_SY445_QL70_FMwebp_.jpg"
    },
    {
        name: "IFB 6kg Washing Machine",
        brand: "IFB",
        type: "Washer",
        details: "Top Load • 5 Star • Aqua Energie",
        price: 17999,
        img: "https://m.media-amazon.com/images/I/41o68Rum87L._SX342_SY445_QL70_FMwebp_.jpg"
    },
    {
        name: "Voltas 1.2 Ton Window AC",
        brand: "Voltas",
        type: "AC",
        details: "3 Star • Eco Mode • Turbo Cool",
        price: 24999,
        img: "https://m.media-amazon.com/images/I/41E3IAeygRL._SX342_SY445_QL70_FMwebp_.jpg"
    },
    {
        name: "Bajaj 20L Air Fryer",
        brand: "Bajaj",
        type: "Oven",
        details: "1500W • Rapid Air Technology",
        price: 5999,
        img: "https://m.media-amazon.com/images/I/31FKxGRXXKL._SY300_SX300_QL70_FMwebp_.jpg"
    },
    {
        name: "Haier 6.5kg Washing Machine",
        brand: "Haier",
        type: "Washer",
        details: "Top Load • 5 Star • Smart Wash",
        price: 14999,
        img: "https://m.media-amazon.com/images/I/417W7M-5-uL._SX342_SY445_QL70_FMwebp_.jpg"
    },
    {
        name: "Mitashi 195L Refrigerator",
        brand: "Mitashi",
        type: "Fridge",
        details: "1 Star • Direct Cool • Toughened Glass",
        price: 13999,
        img: "https://m.media-amazon.com/images/I/41r3JPB+MwL._SY445_SX342_QL70_FMwebp_.jpg"
    }
];

// ==============================
// ELEMENTS & STATE
// ==============================
const listDiv = document.getElementById("applianceList");
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let currentAppliances = appliances;

// ==============================
// LOAD APPLIANCES
// ==============================
function loadAppliances(list) {
    currentAppliances = list;
    listDiv.innerHTML = "";

    if (list.length === 0) {
        listDiv.innerHTML = `<p style="font-size:18px;">No appliances found 😢</p>`;
        return;
    }

    list.forEach(a => {
        const isWishlisted = wishlist.some(item => item.name === a.name);

        listDiv.innerHTML += `
            <div class="product-card">

                <!-- Wishlist -->
                <span class="wishlist-btn ${isWishlisted ? 'active' : ''}"
                      onclick="toggleWishlist('${a.name}')">
                    <i class="fa fa-heart"></i>
                </span>

                <img src="${a.img}">
                <h3>${a.name}</h3>
                <p class="details">${a.details}</p>
                <p class="price">₹${a.price}</p>

                <button class="buy-btn" onclick="buyNow('${a.name}')">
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
    const product = appliances.find(p => p.name === productName);
    const exists = wishlist.some(p => p.name === productName);

    if (exists) {
        wishlist = wishlist.filter(p => p.name !== productName);
    } else {
        wishlist.push(product);
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    loadAppliances(currentAppliances);
}

// ==============================
// BUY NOW → PAYMENT PAGE
// ==============================
function buyNow(productName) {
    const product = appliances.find(p => p.name === productName);
    localStorage.setItem("selectedProduct", JSON.stringify(product));
    window.location.href = "payment.html";
}

// ==============================
// FILTERS
// ==============================
document.querySelectorAll(".price-filter, .brand-filter, .type-filter").forEach(f => {
    f.addEventListener("change", applyFilters);
});

function applyFilters() {
    const prices = [...document.querySelectorAll(".price-filter:checked")].map(p => Number(p.value));
    const brands = [...document.querySelectorAll(".brand-filter:checked")].map(b => b.value);
    const types = [...document.querySelectorAll(".type-filter:checked")].map(t => t.value);

    const filtered = appliances.filter(a => {
        const pMatch = prices.length === 0 || prices.some(max => a.price <= max);
        const bMatch = brands.length === 0 || brands.includes(a.brand);
        const tMatch = types.length === 0 || types.includes(a.type);

        return pMatch && bMatch && tMatch;
    });

    loadAppliances(filtered);
}

// ==============================
// SEARCH
// ==============================
document.getElementById("searchInput")?.addEventListener("keyup", function () {
    const q = this.value.toLowerCase();
    const filtered = appliances.filter(a =>
        a.name.toLowerCase().includes(q) ||
        a.brand.toLowerCase().includes(q)
    );
    loadAppliances(filtered);
});

// ==============================
// INITIAL LOAD
// ==============================
loadAppliances(appliances);
