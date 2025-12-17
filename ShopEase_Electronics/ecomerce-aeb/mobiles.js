// ==============================
// MOBILE DATA
// ==============================
const mobiles = [
    { name: "iPhone 15", brand: "Apple", price: 79999, img: "https://m.media-amazon.com/images/I/71d7rfSl0wL._SX679_.jpg" },
    { name: "Samsung S24", brand: "Samsung", price: 69999, img: "https://m.media-amazon.com/images/I/41h2alWH8ML._SY300_SX300_QL70_FMwebp_.jpg" },
    { name: "OnePlus 12R", brand: "OnePlus", price: 38999, img: "https://m.media-amazon.com/images/I/41k4y8BOQhL._SY300_SX300_QL70_FMwebp_.jpg" },
    { name: "Xiaomi Redmi Note 13", brand: "Xiaomi", price: 14999, img: "https://m.media-amazon.com/images/I/71dEY4Neo3L._SX679_.jpg" },
    { name: "Samsung Galaxy A54", brand: "Samsung", price: 29999, img: "https://m.media-amazon.com/images/I/31imefykVML._SX300_SY300_QL70_FMwebp_.jpg" },
    { name: "iPhone Air 1 TB", brand: "Apple", price: 109999, img: "https://m.media-amazon.com/images/I/31MWL1qkA+L._SX342_SY445_QL70_FMwebp_.jpg" },
    { name: "Realme Narzo 60", brand: "Realme", price: 11999, img: "https://m.media-amazon.com/images/I/41hyMMjlg2L._SY300_SX300_QL70_FMwebp_.jpg" },
    { name: "Motorola G73", brand: "Motorola", price: 13999, img: "https://m.media-amazon.com/images/I/71IZpPNnIdL._SX569_.jpg" },
    { name: "Vivo T2 5G", brand: "Vivo", price: 17999, img: "https://m.media-amazon.com/images/I/41L4gDdtZkL._SY300_SX300_QL70_FMwebp_.jpg" },
    { name: "Oppo A78", brand: "Oppo", price: 15999, img: "https://m.media-amazon.com/images/I/81LrmorQeQL._SX425_.jpg" },
    { name: "Google Pixel 7a", brand: "Google", price: 34999, img: "https://m.media-amazon.com/images/I/61zTCHkm+LL._SX466_.jpg" }
];

// ==============================
// ELEMENTS & STATE
// ==============================
const listDiv = document.getElementById("mobileList");
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let currentMobiles = mobiles;

// ==============================
// LOAD MOBILES
// ==============================
function loadMobiles(list) {
    currentMobiles = list;
    listDiv.innerHTML = "";

    if (list.length === 0) {
        listDiv.innerHTML = `<p style="font-size:18px;">No mobiles found 😢</p>`;
        return;
    }

    list.forEach(p => {
        const isWishlisted = wishlist.some(item => item.name === p.name);

        listDiv.innerHTML += `
            <div class="product-card">

                <!-- Wishlist -->
                <span class="wishlist-btn ${isWishlisted ? 'active' : ''}"
                      onclick="toggleWishlist('${p.name}')">
                    <i class="fa fa-heart"></i>
                </span>

                <img src="${p.img}">
                <h3>${p.name}</h3>
                <p>${p.brand}</p>
                <p class="price">₹${p.price}</p>

                <button class="buy-btn" onclick="buyNow('${p.name}')">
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
    const product = mobiles.find(p => p.name === productName);
    const exists = wishlist.some(p => p.name === productName);

    if (exists) {
        wishlist = wishlist.filter(p => p.name !== productName);
    } else {
        wishlist.push(product);
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    loadMobiles(currentMobiles);
}

// ==============================
// BUY NOW → PAYMENT PAGE
// ==============================
function buyNow(productName) {
    const product = mobiles.find(p => p.name === productName);

    localStorage.setItem("selectedProduct", JSON.stringify(product));
    window.location.href = "payment.html";
}

// ==============================
// INITIAL LOAD
// ==============================
loadMobiles(mobiles);

// ==============================
// FILTERS
// ==============================
document.querySelectorAll(".price-filter, .brand-filter").forEach(filter => {
    filter.addEventListener("change", applyFilters);
});

function applyFilters() {
    const selectedPrices = [...document.querySelectorAll(".price-filter:checked")].map(v => Number(v.value));
    const selectedBrands = [...document.querySelectorAll(".brand-filter:checked")].map(v => v.value);

    const filtered = mobiles.filter(m => {
        const priceMatch = selectedPrices.length === 0 || selectedPrices.some(max => m.price <= max);
        const brandMatch = selectedBrands.length === 0 || selectedBrands.includes(m.brand);
        return priceMatch && brandMatch;
    });

    loadMobiles(filtered);
}

// ==============================
// SEARCH
// ==============================
document.getElementById("searchInput")?.addEventListener("keyup", function () {
    const text = this.value.toLowerCase();
    const filtered = mobiles.filter(m =>
        m.name.toLowerCase().includes(text) ||
        m.brand.toLowerCase().includes(text)
    );
    loadMobiles(filtered);
});
