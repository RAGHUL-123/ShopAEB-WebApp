// ==============================
// PRODUCT DATA
// ==============================
const products = [
    { name: "iPhone 15", brand: "Apple", price: 79999, img: "https://m.media-amazon.com/images/I/71657TiFeHL._SX425_.jpg" },
    { name: "Samsung S24", brand: "Samsung", price: 69999, img: "https://m.media-amazon.com/images/I/41h2alWH8ML._SY300_SX300_QL70_FMwebp_.jpg" },
    { name: "Sony WH-1000XM5", brand: "Sony", price: 29999, img: "https://m.media-amazon.com/images/I/51aXvjzcukL._AC_UY327_FMwebp_QL65_.jpg" },
    { name: "ASUS ROG Laptop", brand: "ASUS", price: 129999, img: "https://m.media-amazon.com/images/I/8174YnTefkL._AC_UY327_FMwebp_QL65_.jpg" },
    { name: "Samsung M14", brand: "Samsung", price: 13999, img: "https://m.media-amazon.com/images/I/913EiorAS0L._AC_UY327_FMwebp_QL65_.jpg" },
    { name: "Apple AirPods Pro", brand: "Apple", price: 24999, img: "https://m.media-amazon.com/images/I/61o7EzoRpBL._AC_UY327_FMwebp_QL65_.jpg" },
    { name: "Sony Alpha a7 III", brand: "Sony", price: 149999, img: "https://m.media-amazon.com/images/I/71j3bPnm+UL._AC_UY327_FMwebp_QL65_.jpg" },
    { name: "ASUS ZenBook", brand: "ASUS", price: 89999, img: "https://m.media-amazon.com/images/I/71n6Fs5KQPL._AC_UY327_FMwebp_QL65_.jpg" },
    { name: "iPad Pro", brand: "Apple", price: 99999, img: "https://m.media-amazon.com/images/I/61kV643xjIL._AC_UY327_FMwebp_QL65_.jpg" },
    { name: "Samsung Galaxy Tab S8", brand: "Samsung", price: 64999, img: "https://m.media-amazon.com/images/I/81Vs371KLML._AC_UY327_FMwebp_QL65_.jpg" },
    { name: "Sony PlayStation 5", brand: "Sony", price: 49999, img: "https://m.media-amazon.com/images/I/51afJC92cgL._AC_UY327_FMwebp_QL65_.jpg" },
    { name: "ASUS TUF Gaming", brand: "ASUS", price: 75999, img: "https://m.media-amazon.com/images/I/41GMKG0MYjL._SY300_SX300_QL70_FMwebp_.jpg" },
    { name: "OnePlus 11", brand: "OnePlus", price: 49999, img: "https://m.media-amazon.com/images/I/414+xRBltFL._SY300_SX300_QL70_FMwebp_.jpg" },
    { name: "OnePlus Buds Pro", brand: "OnePlus", price: 9999, img: "https://m.media-amazon.com/images/I/31Iep6vE+pL._SY300_SX300_QL70_FMwebp_.jpg" },
    { name: "OnePlus Nord 3", brand: "OnePlus", price: 29999, img: "https://m.media-amazon.com/images/I/71-yDa90UrL._AC_UY327_FMwebp_QL65_.jpg" },
    { name: "Google Pixel 7", brand: "Google", price: 59999, img: "https://m.media-amazon.com/images/I/61zTCHkm+LL._AC_UY327_FMwebp_QL65_.jpg" },
    { name: "Google Nest Hub", brand: "Google", price: 8999, img: "https://imgs.search.brave.com/5wD4PvyIgcLsOBjlINdX_pOoNguWswdg08HxRBW4aBw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly81Lmlt/aW1nLmNvbS9kYXRh/NS9TRUxMRVIvRGVm/YXVsdC8yMDIzLzkv/MzQyMjA0MjMxL0hW/L1NQL1NILzEzNzg0/MDg4L2dvb2dsZS1u/ZXN0LWh1Yi0ybmQt/Z3JuLTEwMDB4MTAw/MC5qcGc" },
    { name: "Google Pixel Buds", brand: "Google", price: 9999, img: "https://m.media-amazon.com/images/I/61MIMgVd+pL._AC_UY327_FMwebp_QL65_.jpg" },
    { name: "Dell XPS 13", brand: "Dell", price: 109999, img: "https://m.media-amazon.com/images/I/41xT5FzIyuL._SY300_SX300_QL70_FMwebp_.jpg" },
    { name: "Dell Inspiron 15", brand: "Dell", price: 64999, img: "https://m.media-amazon.com/images/I/41LsSJQiwAL._SY300_SX300_QL70_FMwebp_.jpg" },
    { name: "Dell Alienware M15", brand: "Dell", price: 159999, img: "https://m.media-amazon.com/images/I/41xSIdxDknL._SY300_SX300_QL70_FMwebp_.jpg" },
    { name: "HP Spectre x360", brand: "HP", price: 119999, img: "https://m.media-amazon.com/images/I/41sNgNeF5dL._SY300_SX300_QL70_FMwebp_.jpg" },
    { name: "HP Envy 13", brand: "HP", price: 79999, img: "https://m.media-amazon.com/images/I/41NFnkj0GqL._SY300_SX300_QL70_FMwebp_.jpg" },
    { name: "HP Omen 15", brand: "HP", price: 139999, img: "https://m.media-amazon.com/images/I/41IAMmygy6L._SY300_SX300_QL70_FMwebp_.jpg" },
    { name: "Lenovo ThinkPad X1", brand: "Lenovo", price: 129999, img: "https://m.media-amazon.com/images/I/41-oqOMBUDL._SY300_SX300_QL70_FMwebp_.jpg" },
    { name: "Lenovo Yoga 7i", brand: "Lenovo", price: 89999, img: "https://m.media-amazon.com/images/I/41gxmfrklBL._SY300_SX300_QL70_FMwebp_.jpg" },
    { name: "Lenovo Legion 5", brand: "Lenovo", price: 109999, img: "https://m.media-amazon.com/images/I/81O1uCPS8lL._SY450_.jpg" }
];

// ==============================
// ELEMENTS & STATE
// ==============================
const listDiv = document.getElementById("productList");
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let currentProducts = products; // <-- FIXED (important)

// ==============================
// LOAD PRODUCTS
// ==============================
function loadProducts(list) {
    currentProducts = list;
    listDiv.innerHTML = "";

    if (list.length === 0) {
        listDiv.innerHTML = `<p style="font-size:18px;">No products found 😢</p>`;
        return;
    }

    list.forEach(p => {
        const isWishlisted = wishlist.some(item => item.name === p.name);

        listDiv.innerHTML += `
            <div class="product-card">
                <span class="wishlist-btn ${isWishlisted ? 'active' : ''}"
                      onclick="toggleWishlist('${p.name}')">
                    <i class="fa fa-heart"></i>
                </span>

                <img src="${p.img}">
                <h3>${p.name}</h3>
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
    const product = products.find(p => p.name === productName);
    const exists = wishlist.some(p => p.name === productName);

    if (exists) {
        wishlist = wishlist.filter(p => p.name !== productName);
    } else {
        wishlist.push(product);
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    loadProducts(currentProducts); // reload current view
}

// ==============================
// INITIAL LOAD (NAVBAR SEARCH SUPPORT)
// ==============================
const savedQuery = localStorage.getItem("searchQuery");

if (savedQuery) {
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(savedQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(savedQuery.toLowerCase())
    );
    loadProducts(filtered);
    localStorage.removeItem("searchQuery");
} else {
    loadProducts(products);
}

// ==============================
// SEARCH (PRODUCT PAGE)
// ==============================
function searchProducts() {
    const text = document.getElementById("searchInput").value.toLowerCase();
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(text) ||
        p.brand.toLowerCase().includes(text)
    );
    loadProducts(filtered);
}

// ENTER KEY SUPPORT
document.getElementById("searchInput")?.addEventListener("keyup", e => {
    if (e.key === "Enter") searchProducts();
});

// ==============================
// FILTERS
// ==============================
document.querySelectorAll(".price-filter, .brand-filter").forEach(chk => {
    chk.addEventListener("change", applyFilters);
});

function applyFilters() {
    const selectedPrices = [...document.querySelectorAll(".price-filter:checked")].map(c => Number(c.value));
    const selectedBrands = [...document.querySelectorAll(".brand-filter:checked")].map(c => c.value);

    const filtered = products.filter(p => {
        const priceMatch =
            selectedPrices.length === 0 || selectedPrices.some(max => p.price <= max);

        const brandMatch =
            selectedBrands.length === 0 || selectedBrands.includes(p.brand);

        return priceMatch && brandMatch;
    });

    loadProducts(filtered);
}
function buyNow(productName) {
    const product = products.find(p => p.name === productName);

    // Save selected product for payment page
    localStorage.setItem("selectedProduct", JSON.stringify(product));

    // Redirect to payment page
    window.location.href = "payment.html";
}

