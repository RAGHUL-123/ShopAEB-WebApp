// IMAGE CHANGE FUNCTION
function changeImage(img) {
    document.getElementById("mainImg").src = img.src;
}

// PRODUCT DATA (You can make dynamic later)
const product = {
    name: "iPhone 15 – 128GB",
    price: 79999,
    img: "images/iphone.jpg",
    id: 1
};

// ADD TO CART
function addToCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check if product already exists
    let exists = cart.find(item => item.id === product.id);

    if (exists) {
        exists.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Item added to cart!");
}
