const trendingProducts = [
    { 
        name: "iPhone 15", 
        price: 79999, 
        img: "https://m.media-amazon.com/images/I/71d7rfSl0wL._SX679_.jpg" 
    },
    { 
        name: "Samsung Galaxy S24", 
        price: 69999, 
        img: "https://m.media-amazon.com/images/I/41h2alWH8ML._SY300_SX300_QL70_FMwebp_.jpg" 
    },
    { 
        name: "Sony WH-1000XM5", 
        price: 29999, 
        img: "https://m.media-amazon.com/images/I/21Fx90Uq-ZL._SY300_SX300_QL70_FMwebp_.jpg" 
    },
    { 
        name: "ASUS ROG Gaming Laptop", 
        price: 129999, 
        img: "https://m.media-amazon.com/images/I/31R2ujcLgNL._SY300_SX300_QL70_FMwebp_.jpg" 
    }
];

const trendingDiv = document.getElementById("trendingProducts");

trendingProducts.forEach(p => {
    trendingDiv.innerHTML += `
        <div class="product-card">
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p class="price">₹${p.price}</p>
        </div>
    `;
});
