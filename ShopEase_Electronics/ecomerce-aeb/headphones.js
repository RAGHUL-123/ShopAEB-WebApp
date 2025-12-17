// ==============================
// HEADPHONE DATA
// ==============================
const headphones = [
    {
        name: "Sony WH-1000XM5",
        brand: "Sony",
        type: "Wireless",
        details: "ANC • 40hr Battery",
        price: 29999,
        img: "https://m.media-amazon.com/images/I/41-LcaT-aKL._SY300_SX300_QL70_FMwebp_.jpg"
    },
    {
        name: "JBL Tune 760NC",
        brand: "JBL",
        type: "Wireless",
        details: "ANC • 50hr Battery",
        price: 7999,
        img: "https://m.media-amazon.com/images/I/31LuPNjTosL._SY300_SX300_QL70_FMwebp_.jpg"
    },
    {
        name: "boAt Rockerz 551ANC",
        brand: "boAt",
        type: "Wireless",
        details: "ANC • 100hr Battery",
        price: 3499,
        img: "https://m.media-amazon.com/images/I/31L3CbVkRlL._SY300_SX300_QL70_FMwebp_.jpg"
    },
    {
        name: "Bose QuietComfort 45",
        brand: "Bose",
        type: "Wireless",
        details: "ANC • Premium Sound",
        price: 29990,
        img: "https://m.media-amazon.com/images/I/51ZR4lyxBHL.jpg"
    },
    {
        name: "JBL C200SI",
        brand: "JBL",
        type: "Wired",
        details: "Pure Bass • Mic",
        price: 899,
        img: "https://m.media-amazon.com/images/I/619BB1ON8+L._AC_SY355_.jpg"
    },
    {
        name: "Sennheiser HD 206",
        brand: "Sennheiser",
        type: "Wired",
        details: "Dynamic Sound • Lightweight",
        price: 1999,
        img: "https://m.media-amazon.com/images/I/71-hmb+dXbL._AC_SY300_SX300_QL70_FMwebp_.jpg"
    },
    {
        name: "Skullcandy Crusher Evo",
        brand: "Skullcandy",
        type: "Wireless",
        details: "Bass Boost • 40hr Battery",
        price: 9999,
        img: "https://m.media-amazon.com/images/I/61JZqfGzLIL._AC_SY355_.jpg"
    },
    {
        name: "Realme Buds 3",
        brand: "Realme",
        type: "Wired",
        details: "Bass Boost • In-Ear",
        price: 599,
        img: "https://m.media-amazon.com/images/I/5170+NxH7HL._AC_SY300_SX300_QL70_FMwebp_.jpg"
    },
    {
        name: "Apple AirPods Max",
        brand: "Apple",
        type: "Wireless",
        details: "ANC • Spatial Audio",
        price: 54900,
        img: "https://m.media-amazon.com/images/I/71frZw2DOBL._AC_SY355_.jpg"
    },
    {
        name: "AKG Y50",
        brand: "AKG",
        type: "Wired",
        details: "Dynamic Sound • Foldable",
        price: 4999,
        img: "https://m.media-amazon.com/images/I/41TnGtG7aRL._AC_SY300_SX300_QL70_FMwebp_.jpg"
    }
];

// ==============================
// ELEMENTS & STATE
// ==============================
const listDiv = document.getElementById("headphoneList");
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let currentHeadphones = headphones;

// ==============================
// LOAD HEADPHONES
// ==============================
function loadHeadphones(list) {
    currentHeadphones = list;
    listDiv.innerHTML = "";

    if (list.length === 0) {
        listDiv.innerHTML = `<p style="font-size:18px;">No headphones found 😢</p>`;
        return;
    }

    list.forEach(h => {
        const isWishlisted = wishlist.some(item => item.name === h.name);

        listDiv.innerHTML += `
            <div class="product-card">

                <!-- Wishlist -->
                <span class="wishlist-btn ${isWishlisted ? 'active' : ''}"
                      onclick="toggleWishlist('${h.name}')">
                    <i class="fa fa-heart"></i>
                </span>

                <img src="${h.img}">
                <h3>${h.name}</h3>
                <p class="details">${h.details}</p>
                <p class="price">₹${h.price}</p>

                <button class="buy-btn" onclick="buyNow('${h.name}')">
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
    const product = headphones.find(p => p.name === productName);
    const exists = wishlist.some(p => p.name === productName);

    if (exists) {
        wishlist = wishlist.filter(p => p.name !== productName);
    } else {
        wishlist.push(product);
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    loadHeadphones(currentHeadphones);
}

// ==============================
// BUY NOW → PAYMENT PAGE
// ==============================
function buyNow(productName) {
    const product = headphones.find(p => p.name === productName);

    localStorage.setItem("selectedProduct", JSON.stringify(product));
    window.location.href = "payment.html";
}

// ==============================
// FILTER LOGIC
// ==============================
document.querySelectorAll(".price-filter, .brand-filter, .type-filter").forEach(f => {
    f.addEventListener("change", applyFilters);
});

function applyFilters() {
    const prices = [...document.querySelectorAll(".price-filter:checked")].map(p => Number(p.value));
    const brands = [...document.querySelectorAll(".brand-filter:checked")].map(b => b.value);
    const types = [...document.querySelectorAll(".type-filter:checked")].map(t => t.value);

    const filtered = headphones.filter(h => {
        const pMatch = prices.length === 0 || prices.some(max => h.price <= max);
        const bMatch = brands.length === 0 || brands.includes(h.brand);
        const tMatch = types.length === 0 || types.includes(h.type);

        return pMatch && bMatch && tMatch;
    });

    loadHeadphones(filtered);
}

// ==============================
// SEARCH
// ==============================
document.getElementById("searchInput")?.addEventListener("keyup", function () {
    const q = this.value.toLowerCase();
    const filtered = headphones.filter(h =>
        h.name.toLowerCase().includes(q) ||
        h.brand.toLowerCase().includes(q)
    );
    loadHeadphones(filtered);
});

// ==============================
// INITIAL LOAD
// ==============================
loadHeadphones(headphones);
