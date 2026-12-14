
// ==========================================
// MYNTRA CLONE - JAVASCRIPT
// 25 PRODUCTS + SEARCH + BAG + WISHLIST
// ==========================================


// ==========================================
// 1. PRODUCT DATABASE
// ==========================================

const products = [

    // MEN - 5 PRODUCTS

    {
        id: 1,
        name: "Classic Casual Shirt",
        brand: "Roadster",
        category: "Men",
        price: 799,
        oldPrice: 1599,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500"
    },
    {
        id: 2,
        name: "Casual Sneakers",
        brand: "HRX",
        category: "Men",
        price: 1299,
        oldPrice: 2499,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 3,
        name: "Denim Jacket",
        brand: "Roadster",
        category: "Men",
        price: 1499,
        oldPrice: 2999,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"
    },
    {
        id: 4,
        name: "Formal Shirt",
        brand: "Arrow",
        category: "Men",
        price: 999,
        oldPrice: 1999,
        image: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=500"
    },
    {
        id: 5,
        name: "Classic Wrist Watch",
        brand: "Fossil",
        category: "Men",
        price: 1899,
        oldPrice: 3499,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500"
    },


    // WOMEN - 5 PRODUCTS

    {
        id: 6,
        name: "Elegant Summer Dress",
        brand: "DressBerry",
        category: "Women",
        price: 999,
        oldPrice: 1999,
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500"
    },
    {
        id: 7,
        name: "Stylish Handbag",
        brand: "Lavie",
        category: "Women",
        price: 899,
        oldPrice: 1799,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
        id: 8,
        name: "Fashion Top",
        brand: "Tokyo Talkies",
        category: "Women",
        price: 599,
        oldPrice: 1199,
        image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=500"
    },
    {
        id: 9,
        name: "Floral Outfit",
        brand: "Style Up",
        category: "Women",
        price: 1199,
        oldPrice: 2399,
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500"
    },
    {
        id: 10,
        name: "Fashion Sunglasses",
        brand: "Vogue",
        category: "Women",
        price: 699,
        oldPrice: 1399,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },


    // KIDS - 5 PRODUCTS

    {
        id: 11,
        name: "Kids Casual T-Shirt",
        brand: "H&M Kids",
        category: "Kids",
        price: 399,
        oldPrice: 799,
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500"
    },
    {
        id: 12,
        name: "Kids Fashion Outfit",
        brand: "Max Kids",
        category: "Kids",
        price: 599,
        oldPrice: 999,
        image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=500"
    },
    {
        id: 13,
        name: "Kids Sneakers",
        brand: "Nike Kids",
        category: "Kids",
        price: 899,
        oldPrice: 1599,
        image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=500"
    },
    {
        id: 14,
        name: "Kids Casual Wear",
        brand: "Little Stars",
        category: "Kids",
        price: 499,
        oldPrice: 999,
        image: "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=500"
    },
    {
        id: 15,
        name: "Kids Fashion Shoes",
        brand: "Puma Kids",
        category: "Kids",
        price: 799,
        oldPrice: 1499,
        image: "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?w=500"
    },


    // BEAUTY - 5 PRODUCTS

    {
        id: 16,
        name: "Makeup Collection",
        brand: "Maybelline",
        category: "Beauty",
        price: 499,
        oldPrice: 999,
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500"
    },
    {
        id: 17,
        name: "Skincare Essentials",
        brand: "Beauty Care",
        category: "Beauty",
        price: 699,
        oldPrice: 1299,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500"
    },
    {
        id: 18,
        name: "Luxury Perfume",
        brand: "Fragrance World",
        category: "Beauty",
        price: 899,
        oldPrice: 1799,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500"
    },
    {
        id: 19,
        name: "Lipstick Collection",
        brand: "Colorbar",
        category: "Beauty",
        price: 399,
        oldPrice: 799,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500"
    },
    {
        id: 20,
        name: "Face Care Products",
        brand: "Glow Essentials",
        category: "Beauty",
        price: 599,
        oldPrice: 1199,
        image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=500"
    },


    // HOME - 5 PRODUCTS

    {
        id: 21,
        name: "Decorative Cushion",
        brand: "Home Centre",
        category: "Home",
        price: 399,
        oldPrice: 799,
        image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500"
    },
    {
        id: 22,
        name: "Elegant Home Decor",
        brand: "Home Style",
        category: "Home",
        price: 899,
        oldPrice: 1499,
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500"
    },
    {
        id: 23,
        name: "Modern Table Lamp",
        brand: "Decor World",
        category: "Home",
        price: 699,
        oldPrice: 1399,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500"
    },
    {
        id: 24,
        name: "Comfortable Bedding",
        brand: "Sleep Well",
        category: "Home",
        price: 1199,
        oldPrice: 2299,
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500"
    },
    {
        id: 25,
        name: "Decorative Flower Vase",
        brand: "Home Decor",
        category: "Home",
        price: 499,
        oldPrice: 999,
        image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=500"
    }

];


// ==========================================
// 2. SHOPPING BAG AND WISHLIST
// ==========================================

// Load saved data from browser storage

let bag = JSON.parse(localStorage.getItem("myntraBag")) || [];

let wishlist = JSON.parse(localStorage.getItem("myntraWishlist")) || [];


// Save data

function saveData() {

    localStorage.setItem("myntraBag", JSON.stringify(bag));

    localStorage.setItem("myntraWishlist", JSON.stringify(wishlist));

}


// ==========================================
// 3. DISPLAY PRODUCTS
// ==========================================

function displayProducts(items) {

    const productGrid = document.getElementById("productGrid");

    productGrid.innerHTML = "";

    if (items.length === 0) {

        productGrid.innerHTML = "<h3>No products found!</h3>";

        return;

    }

    items.forEach(product => {

        const discount = Math.round(
            ((product.oldPrice - product.price) / product.oldPrice) * 100
        );

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">

                <h3>${product.brand}</h3>

                <p>${product.name}</p>

                <span class="price">₹${product.price}</span>

                <span class="old-price">₹${product.oldPrice}</span>

                <span class="discount">${discount}% OFF</span>

                <div class="card-actions">

                    <button onclick="addToBag(${product.id})">
                        ADD TO BAG
                    </button>

                    <button onclick="toggleWishlist(${product.id})">
                        ${wishlist.includes(product.id) ? "♥" : "♡"}
                    </button>

                </div>

            </div>

        `;

        productGrid.appendChild(card);

    });

}


// ==========================================
// 4. SHOW ALL PRODUCTS
// ==========================================

function showAllProducts() {

    document.getElementById("searchInput").value = "";

    document.getElementById("sectionTitle").innerText = "DEAL OF THE DAY";

    displayProducts(products);

}


// ==========================================
// 5. CATEGORY FILTER
// ==========================================

function filterCategory(category) {

    document.getElementById("searchInput").value = "";

    document.getElementById("sectionTitle").innerText =
        category.toUpperCase() + " COLLECTION";

    const filteredProducts = products.filter(product =>

        product.category.toLowerCase() === category.toLowerCase()

    );

    displayProducts(filteredProducts);

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });

}


// ==========================================
// 6. SEARCH PRODUCTS
// ==========================================

function searchProducts() {

    const searchText = document.getElementById("searchInput")
        .value.trim().toLowerCase();

    document.getElementById("sectionTitle").innerText =
        searchText ? "SEARCH RESULTS" : "DEAL OF THE DAY";

    const filteredProducts = products.filter(product =>

        product.name.toLowerCase().includes(searchText) ||

        product.brand.toLowerCase().includes(searchText) ||

        product.category.toLowerCase().includes(searchText)

    );

    displayProducts(filteredProducts);

}


// Search while typing

document.getElementById("searchInput").addEventListener("input", function() {

    searchProducts();

});


// Search when Enter is pressed

document.getElementById("searchInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        searchProducts();

    }

});


// ==========================================
// 7. ADD TO SHOPPING BAG
// ==========================================

function addToBag(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    bag.push(product);

    saveData();

    updateBagCount();

    alert(product.name + " added to your bag!");

}


// ==========================================
// 8. UPDATE BAG COUNT
// ==========================================

function updateBagCount() {

    document.getElementById("bagCount").innerText = bag.length;

}


// ==========================================
// 9. SHOW SHOPPING BAG
// ==========================================

function showBag() {

    document.getElementById("bagOverlay").style.display = "block";

    displayBag();

}


// CLOSE BAG

function closeBag() {

    document.getElementById("bagOverlay").style.display = "none";

}


// ==========================================
// 10. DISPLAY BAG ITEMS
// ==========================================

function displayBag() {

    const bagItems = document.getElementById("bagItems");

    const totalPrice = document.getElementById("totalPrice");

    bagItems.innerHTML = "";

    let total = 0;

    if (bag.length === 0) {

        bagItems.innerHTML = "<p>Your shopping bag is empty!</p>";

    }

    bag.forEach((product, index) => {

        total += product.price;

        bagItems.innerHTML += `

            <div class="bag-item">

                <img src="${product.image}" alt="${product.name}">

                <div>

                    <h4>${product.brand}</h4>

                    <p>${product.name}</p>

                    <b>₹${product.price}</b>

                    <br>

                    <button onclick="removeFromBag(${index})">
                        Remove
                    </button>

                </div>

            </div>

        `;

    });

    totalPrice.innerText = "Total: ₹" + total;

}


// ==========================================
// 11. REMOVE FROM BAG
// ==========================================

function removeFromBag(index) {

    bag.splice(index, 1);

    saveData();

    updateBagCount();

    displayBag();

}


// ==========================================
// 12. WISHLIST FUNCTION
// ==========================================

function toggleWishlist(id) {

    if (wishlist.includes(id)) {

        wishlist = wishlist.filter(item => item !== id);

        alert("Removed from wishlist!");

    } else {

        wishlist.push(id);

        alert("Added to wishlist!");

    }

    saveData();

    updateWishlistCount();

    displayProducts(products);

}


// ==========================================
// 13. UPDATE WISHLIST COUNT
// ==========================================

function updateWishlistCount() {

    document.getElementById("wishlistCount").innerText = wishlist.length;

}


// ==========================================
// 14. SHOW WISHLIST
// ==========================================

function showWishlist() {

    document.getElementById("wishlistOverlay").style.display = "block";

    displayWishlist();

}


// CLOSE WISHLIST

function closeWishlist() {

    document.getElementById("wishlistOverlay").style.display = "none";

}


// ==========================================
// 15. DISPLAY WISHLIST PRODUCTS
// ==========================================

function displayWishlist() {

    const wishlistItems = document.getElementById("wishlistItems");

    wishlistItems.innerHTML = "";

    if (wishlist.length === 0) {

        wishlistItems.innerHTML = "<p>Your wishlist is empty! ♡</p>";

        return;

    }

    wishlist.forEach(id => {

        const product = products.find(item => item.id === id);

        if (!product) return;

        wishlistItems.innerHTML += `

            <div class="wishlist-item">

                <img src="${product.image}" alt="${product.name}">

                <div>

                    <h4>${product.brand}</h4>

                    <p>${product.name}</p>

                    <b>₹${product.price}</b>

                    <br>

                    <button onclick="addToBag(${product.id})">
                        ADD TO BAG
                    </button>

                    <button onclick="removeFromWishlist(${product.id})">
                        REMOVE
                    </button>

                </div>

            </div>

        `;

    });

}


// ==========================================
// 16. REMOVE FROM WISHLIST
// ==========================================

function removeFromWishlist(id) {

    wishlist = wishlist.filter(item => item !== id);

    saveData();

    updateWishlistCount();

    displayWishlist();

    displayProducts(products);

}


// ==========================================
// 17. CHECKOUT
// ==========================================

function checkout() {

    if (bag.length === 0) {

        alert("Your shopping bag is empty!");

    } else {

        alert("Thank you for shopping with us! Your demo order has been placed.");

        bag = [];

        saveData();

        updateBagCount();

        displayBag();

    }

}


// ==========================================
// 18. INITIALIZE WEBSITE
// ==========================================

displayProducts(products);

updateBagCount();

updateWishlistCount();
