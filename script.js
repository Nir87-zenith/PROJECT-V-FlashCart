

var products = [
    {
        name: "Headphones",
        category: "Electronics",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
        name: "Smart Watch",
        category: "Accessories",
        price: 1999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
        name: "Running Shoes",
        category: "Sports",
        price: 1799,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
        name: "T-Shirt",
        category: "Fashion",
        price: 499,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
    },
    {
        name: "Table Lamp",
        category: "Home",
        price: 899,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400"
    },
    {
        name: "Coffee Maker",
        category: "Home",
        price: 2499,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXZQ56dz2SUWxPYr1v-UUgiro6dWB4iWb_ARgisEpWlA&s=10"
    },
    {
        name: "Beauty Products",
        category: "Beauty",
        price: 699,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400"
    },
    {
        name: "sunscreen",
        category: "Beauty",
        price: 499,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzuGiho5IrXe234-qgYK8oLbRQki-l_wveHSn2teNopg&s"
    },
     {
        name: "Face wash",
        category: "Beauty",
        price: 358,
        image:"https://www.dotandkey.com/cdn/shop/files/1copy3_large.jpg?v=1772454016" 
     },
     {
        name:"Ring",
        category:"Accessories",
        price: 1999,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPf32yr7K2icNhcf2d5GWvU3ntz8FnoPRlv_09LA-5gQ&s=10"
     },
      {
        name: "leather jacket",
        category: "Fashion",
        price: 899,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpXDSRIyrdUaF-1ptuAhEElcftRBGdqZDodCqN1LTOFw&s=10"
      },
      {
        name: "Sunglasses",
        category: "Accessories",
        price: 1299,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaQk31OQaK0ZNfUOrhxgO3E6Hbr4aLRocYLlIcwA1k4A&s=10"
      },
       {
        name: "baggy jeans",
        category: "Fashion",
        price: 1499,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnLeiMC0dyuIrRlzJHjj6iAMYcniLRgGCxmjUWZbDwKA&s"
       },
       {
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 2499,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7JWG88OLx0qt-MxeAci4XJGKKb0gNmmT7QQySayvDUA&s=10"
       } ,
       {
        name: "Smartphone",
        category: "Electronics",
        price: 19999,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLNRdHXGCVC-K23Fd22oRLST9aSwGYSybndmLAZaDdFA&s=10"
       },
       {
        name:"boxing gloves",
        category:"Sports",
        price: 999,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVFqQCyO_EEyB17FWKCIx4NLOgI8Cp6IoZtYy9tAJ_UQ&s"
       },
       {
        name:"yoga mat",
        category:"Sports",
        price: 799,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAHCdzsUBpdlvDa1Nwo1GRGGK9-xtmTN4TTcBkhbKExQ&s=10"
       },
       {
        name:"blender",
        category:"Home",
        price: 1999,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuwlPtzjxXQ5UMAFfVx-lYBd5At5jBbNA3TzI7g6U4ZQ&s=10"
       },
       {
        name:"microwave oven",
        category:"Home",
        price: 4999,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp5ek7VX0EoKHu3zO1FFCzsrthZkthWFw9IWr-_x_Zog&s=10"
       },
       {
        name:"chain",
        category:"Accessories",
        price: 1499,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-xhVol9DcHq9BO0PnAHTs6LEytyYHclVMlRsOvNV9tw&s=10"
       }
    
];

var defaultProductDescriptions = {
    "Headphones": "Wireless over-ear headphones with cushioned ear cups and clear, immersive sound.",
    "Smart Watch": "A versatile smartwatch for activity tracking, notifications, and everyday wear.",
    "Running Shoes": "Lightweight running shoes with a cushioned sole for daily training and walks.",
    "T-Shirt": "A comfortable everyday T-shirt made for easy, casual styling.",
    "Table Lamp": "A modern table lamp that adds warm, focused light to your home.",
    "Coffee Maker": "Brew fresh coffee at home with this easy-to-use countertop coffee maker.",
    "Beauty Products": "A curated beauty essential for a simple, refreshing self-care routine.",
    "sunscreen": "Daily sunscreen to help protect your skin during time outdoors.",
    "Face wash": "A gentle face wash for a clean, refreshed start to your skincare routine.",
    "Ring": "A polished accessory designed to complement everyday and occasion looks.",
    "leather jacket": "A timeless leather-look jacket that layers easily over casual outfits.",
    "Sunglasses": "Classic sunglasses for comfortable, stylish everyday sun protection.",
    "baggy jeans": "Relaxed-fit jeans with a roomy silhouette for casual everyday outfits.",
    "Bluetooth Speaker": "A portable Bluetooth speaker for wireless listening at home or on the go.",
    "Smartphone": "A feature-packed smartphone for communication, entertainment, and daily tasks.",
    "boxing gloves": "Protective boxing gloves made for training sessions and fitness workouts.",
    "yoga mat": "A supportive, non-slip yoga mat for stretching, yoga, and floor exercises.",
    "blender": "A countertop blender for smoothies, sauces, and everyday kitchen prep.",
    "microwave oven": "A practical microwave oven for quickly reheating and preparing meals.",
    "chain": "A simple chain necklace that adds a polished finishing touch to your outfit."
};

var cart = [];
var wishlist = [];
var currentUser = null;
var customerAccounts = Object.create(null);
var demoSellerEmail = "seller@flashcart.demo";
var orderStatuses = [
    "Placed",
    "Confirmed",
    "Packed",
    "Shipped",
    "Out for delivery",
    "Delivered",
    "Cancelled"
];
var trackingStatuses = orderStatuses.filter(function(status) {
    return status != "Cancelled";
});
var heroSlideIndex = 0;
var heroCarouselTimer = null;

var orders = [];
products.forEach(function(product) {
    if (!product.sellerEmail) {
        product.sellerEmail = demoSellerEmail;
    } else {
        product.sellerEmail = product.sellerEmail.toLowerCase();
    }
    product.description = product.description ||
        defaultProductDescriptions[product.name] ||
        "Explore this " + product.category.toLowerCase() +
        " essential, selected for quality and everyday value.";
    product.reviews = Array.isArray(product.reviews) ? product.reviews : [];
});

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            "\"": "&quot;",
            "'": "&#39;"
        }[character];
    });
}

function inlineArgument(value) {
    return escapeHTML(JSON.stringify(value));
}

function getCustomerAccount() {
    if (!currentUser || currentUser.role != "customer") {
        return null;
    }

    if (!customerAccounts[currentUser.email]) {
        customerAccounts[currentUser.email] = {
            profile: {
                name: currentUser.email.split("@")[0].replace(/[._-]+/g, " "),
                phone: "",
                address: ""
            },
            paymentMethods: [{
                id: "cod-" + currentUser.email,
                type: "cod",
                label: "Cash on Delivery"
            }]
        };
    }

    return customerAccounts[currentUser.email];
}

function paymentMethodLabel(type) {
    var labels = {
        cod: "Cash on Delivery",
        upi: "UPI (demo)",
        card: "Credit or Debit Card (demo)"
    };

    return labels[type] || "";
}

// Pagination variables
var currentPage = 1;

var productsPerPage = 8;

var currentProducts = products;

// LOGIN: Any valid email and password of 6+ characters works.
document.getElementById("loginForm").onsubmit = function(event) {

    event.preventDefault();

    currentUser = {
        email: document.getElementById("email").value.trim().toLowerCase(),
        role: document.getElementById("loginRole").value
    };

    if (currentUser.role == "customer") {
        getCustomerAccount();
    }

    document.getElementById("loginPage").classList.add("hidden");

    var showStorefront = function() {
        document.getElementById("mainPage").classList.remove("hidden");

        updateRoleNavigation();
        displayProducts(products);

        if (currentUser.role == "admin") {
            showAdminDashboard();
        } else if (currentUser.role == "seller") {
            showSellerDashboard();
        } else {
            showHome();
        }
    };

    var loginTransition = document.getElementById("loginTransition");
    var transitionLogo = document.getElementById("transitionLogo");
    var prefersReducedMotion = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
        showStorefront();
        return;
    }

    loginTransition.classList.remove("hidden");
    transitionLogo.onanimationend = function() {
        loginTransition.classList.remove("is-active");
        showStorefront();

        window.setTimeout(function() {
            loginTransition.classList.add("hidden");
        }, 300);
    };

    window.requestAnimationFrame(function() {
        loginTransition.classList.add("is-active");
    });

};

// Display products
// Display products with pagination
function displayProducts(list) {

    currentProducts = list;

    currentPage = 1;

    showProducts();

}

function openProductDetails(name) {
    var product = products.find(function(item) {
        return item.name == name;
    });

    if (!product) {
        alert("That product could not be found.");
        return;
    }

    hideContentPages();
    document.getElementById("productDetailsPage").classList.remove("hidden");
    renderProductDetails(product);
}

function renderProductDetails(product) {
    document.getElementById("productDetailsTitle").textContent = product.name;
    document.getElementById("productDetailsContent").innerHTML = `
        <article class="product-details-card">
            <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}">
            <div>
                <p class="product-details-category">${escapeHTML(product.category)}</p>
                <p class="price">₹${escapeHTML(product.price)}</p>
                <p>${escapeHTML(product.description)}</p>
                <button onclick="addToCart(${inlineArgument(product.name)})">Add to Cart</button>
            </div>
        </article>
    `;

    var reviews = product.reviews || [];
    var reviewOutput = reviews.map(function(review) {
        return `
            <article class="review-card">
                <div class="review-heading">
                    <strong>${escapeHTML(review.rating)} / 5</strong>
                    <span>${escapeHTML(review.customerEmail)}</span>
                </div>
                <p>${escapeHTML(review.comment)}</p>
                <time datetime="${escapeHTML(review.createdAt)}">
                    ${escapeHTML(new Date(review.createdAt).toLocaleString())}
                </time>
            </article>
        `;
    }).join("");

    document.getElementById("productReviews").innerHTML = reviewOutput ||
        '<p class="empty-message">No reviews yet. Be the first to share your experience.</p>';

    var reviewForm = document.getElementById("productReviewForm");
    var canReview = currentUser && currentUser.role == "customer";
    reviewForm.classList.toggle("hidden", !canReview);
    reviewForm.onsubmit = canReview ? function(event) {
        addProductReview(event, product.name);
    } : null;
}

function addProductReview(event, productName) {
    event.preventDefault();

    if (!currentUser || currentUser.role != "customer") {
        alert("Sign in with a customer demo login to write a review.");
        return;
    }

    var product = products.find(function(item) {
        return item.name == productName;
    });
    var form = event.currentTarget;
    var rating = Number(form.elements.rating.value);
    var comment = form.elements.comment.value.trim();

    if (!product || !Number.isInteger(rating) || rating < 1 || rating > 5 || !comment) {
        alert("Choose a rating and enter a review.");
        return;
    }

    product.reviews = Array.isArray(product.reviews) ? product.reviews : [];
    product.reviews.unshift({
        rating: rating,
        comment: comment,
        customerEmail: currentUser.email,
        createdAt: new Date().toISOString()
    });
    renderProductDetails(product);
}

function closeProductDetails() {
    hideContentPages();
    document.getElementById("homePage").classList.remove("hidden");
}


// Display products on the selected page
function showProducts() {

    var output = "";

    // Calculate starting and ending product
    var start = (currentPage - 1) * productsPerPage;

    var end = start + productsPerPage;

    // Get products for current page
    var pageProducts = currentProducts.slice(start, end);

    // Display products
    for (var i = 0; i < pageProducts.length; i++) {

        output += `
            <div class="product-card">

                <img src="${escapeHTML(pageProducts[i].image)}"
                     alt="${escapeHTML(pageProducts[i].name)}">

                <h3>${escapeHTML(pageProducts[i].name)}</h3>

                <p>${escapeHTML(pageProducts[i].category)}</p>

                <p class="price">₹${escapeHTML(pageProducts[i].price)}</p>

                <button class="details-button"
                    onclick="openProductDetails(${inlineArgument(pageProducts[i].name)})">
                    Product details &amp; reviews
                </button>

                <button class="wishlist-button"
                    onclick="toggleWishlist(${inlineArgument(pageProducts[i].name)})">

                    ${wishlist.includes(pageProducts[i].name)
                        ? "❤️ Remove from Wishlist"
                        : "♡ Add to Wishlist"}

                </button>

                <button onclick="addToCart(${inlineArgument(pageProducts[i].name)})">
                    Add to Cart
                </button>

            </div>
        `;
    }

    if (pageProducts.length == 0) {

        output = "<p>No products found.</p>";

    }

    document.getElementById("productList").innerHTML = output;

    showPagination();

}
// Create pagination buttons
function showPagination() {

    var totalPages = Math.ceil(
        currentProducts.length / productsPerPage
    );

    if (totalPages <= 1) {
        document.getElementById("pagination").innerHTML = "";
        return;
    }

    var output = "";

    output += `
        <button class="previous-page"
            aria-label="Previous page"
            onclick="changePage(${currentPage - 1})"
            ${currentPage == 1 ? "disabled" : ""}>
            &laquo; Previous
        </button>
    `;

    for (var i = 1; i <= totalPages; i++) {

        output += `
            <button
                class="${currentPage == i ? "active-page" : ""}"
                aria-label="Page ${i}"
                ${currentPage == i ? 'aria-current="page"' : ""}
                onclick="changePage(${i})">

                ${i}

            </button>
        `;

    }

    output += `
        <button class="next-page"
            aria-label="Next page"
            onclick="changePage(${currentPage + 1})"
            ${currentPage == totalPages || totalPages == 0 ? "disabled" : ""}>
            Next &raquo;
        </button>
    `;

    document.getElementById("pagination").innerHTML = output;
}


// Change page
function changePage(page) {

    var totalPages = Math.ceil(
        currentProducts.length / productsPerPage
    );

    if (page < 1 || page > totalPages) {

        return;

    }

    currentPage = page;

    showProducts();

    document.getElementById("productsSection").scrollIntoView({
        behavior: "smooth"
    });

}



// Filter by category
function filterProducts(category) {
    var filtered = [];

    for (var i = 0; i < products.length; i++) {
        if (category == "All" || products[i].category == category) {
            filtered.push(products[i]);
        }
    }

    document.getElementById("productTitle").innerText =
        category == "All" ? "Our Products" : category + " Products";

    document.getElementById("searchBox").value = "";
    displayProducts(filtered);
}

// Search products
function searchProducts() {
    var search = document.getElementById("searchBox").value.toLowerCase();
    var filtered = [];

    for (var i = 0; i < products.length; i++) {
        if (
            products[i].name.toLowerCase().includes(search) ||
            products[i].category.toLowerCase().includes(search)
        ) {
            filtered.push(products[i]);
        }
    }

    displayProducts(filtered);
}

function sortProducts() {

    // Get selected sorting option
    var sort = document.getElementById("sortBox").value;

    // Sort products by selected option
    if (sort == "low") {

        products.sort(function(a, b) {
            return a.price - b.price;
        });

    }

    else if (sort == "high") {

        products.sort(function(a, b) {
            return b.price - a.price;
        });

    }

    else if (sort == "az") {

        products.sort(function(a, b) {
            return a.name.localeCompare(b.name);
        });

    }

    else if (sort == "za") {

        products.sort(function(a, b) {
            return b.name.localeCompare(a.name);
        });

    }

    // Display sorted products
    displayProducts(products);
}
// Check if product exists in wishlist
function isInWishlist(name) {

    return wishlist.includes(name);

}


// Add or remove product from wishlist
function toggleWishlist(name) {

    if (isInWishlist(name)) {

        wishlist = wishlist.filter(function(item) {
            return item != name;
        });

        alert(name + " removed from wishlist!");

    } else {

        wishlist.push(name);

        alert(name + " added to wishlist!");

    }

    updateWishlistCount();

    displayProducts(products);

}


// Update wishlist count
function updateWishlistCount() {

    document.getElementById("wishlistCount").innerText =
        wishlist.length;

}


// Display wishlist products
function displayWishlist() {

    var output = "";

    for (var i = 0; i < wishlist.length; i++) {

        var product = products.find(function(item) {

            return item.name == wishlist[i];

        });

        if (product) {

            output += `
                <div class="product-card">

                    <img src="${escapeHTML(product.image)}"
                         alt="${escapeHTML(product.name)}">

                    <h3>${escapeHTML(product.name)}</h3>

                    <p>${escapeHTML(product.category)}</p>

                    <p class="price">₹${escapeHTML(product.price)}</p>

                    <button onclick="addToCart(${inlineArgument(product.name)})">
                        Add to Cart
                    </button>

                    <button class="remove-wishlist-button"
                        onclick="toggleWishlist(${inlineArgument(product.name)})">

                        Remove ❤️

                    </button>

                </div>
            `;

        }

    }

    if (wishlist.length == 0) {

        output = `
            <div class="empty-message">
                Your Wishlist is empty!
            </div>
        `;

    }

    document.getElementById("wishlistItems").innerHTML = output;

}


// Open wishlist page
function showWishlist() {

    hideContentPages();
    document.getElementById("wishlistPage").classList.remove("hidden");

    displayWishlist();

}
// Add products to cart
function addToCart(name) {
    var found = false;

    for (var i = 0; i < cart.length; i++) {
        if (cart[i].name == name) {
            cart[i].quantity++;
            found = true;
        }
    }

    if (found == false) {
        cart.push({ name: name, quantity: 1 });
    }

    updateCart();
    alert(name + " added to cart!");
}

// Update the cart and total
function updateCart() {
    var output = "";
    var total = 0;
    var count = 0;

    for (var i = 0; i < cart.length; i++) {
        var product = products.find(function(item) {
            return item.name == cart[i].name;
        });

        if (product) {
            var quantity = cart[i].quantity;
            var amount = product.price * quantity;

            total += amount;
            count += quantity;

            output += `
                <div class="cart-item">
                    <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}">

                    <div>
                        <h3>${escapeHTML(product.name)}</h3>
                        <p>Price: ₹${product.price}</p>
                        <p>Quantity: ${quantity}</p>

                        <button onclick="changeQuantity(${inlineArgument(product.name)}, -1)">
                            -
                        </button>

                        <button onclick="changeQuantity(${inlineArgument(product.name)}, 1)">
                            +
                        </button>

                        <button onclick="removeItem(${inlineArgument(product.name)})">
                            Remove
                        </button>
                    </div>

                    <strong>₹${amount}</strong>
                </div>
            `;
        }
    }

    if (cart.length == 0) {
        output = '<div class="empty-message">Your Cart is empty.</div>';
    }

    document.getElementById("cartItems").innerHTML = output;
    document.getElementById("totalPrice").innerText = total;
    document.getElementById("cartCount").innerText = count;
    renderCheckoutPaymentOptions();
}

// Change quantity
function changeQuantity(name, amount) {
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].name == name) {
            cart[i].quantity += amount;

            if (cart[i].quantity <= 0) {
                cart.splice(i, 1);
            }

            break;
        }
    }

    updateCart();
}

// Remove item
function removeItem(name) {
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].name == name) {
            cart.splice(i, 1);
            break;
        }
    }

    updateCart();
}

function updateRoleNavigation() {
    var isCustomer = currentUser && currentUser.role == "customer";
    var isAdmin = currentUser && currentUser.role == "admin";
    var isSeller = currentUser && currentUser.role == "seller";

    document.getElementById("accountNavButton").classList.toggle("hidden", !isCustomer);
    document.getElementById("ordersNavButton").classList.toggle("hidden", !isCustomer);
    document.getElementById("adminNavButton").classList.toggle("hidden", !isAdmin);
    document.getElementById("sellerNavButton").classList.toggle("hidden", !isSeller);
}

function renderCheckoutPaymentOptions() {
    var select = document.getElementById("checkoutPaymentMethod");
    var account = getCustomerAccount();
    var selectedValue = select.value;
    var methods = account ? account.paymentMethods : [];

    if (!methods.length) {
        select.innerHTML = '<option value="">Add a payment method in My Account</option>';
        select.disabled = true;
        return;
    }

    select.innerHTML = methods.map(function(method) {
        return `<option value="${escapeHTML(method.id)}">${escapeHTML(method.label)}</option>`;
    }).join("");
    select.disabled = false;

    if (methods.some(function(method) {
        return method.id == selectedValue;
    })) {
        select.value = selectedValue;
    }
}

function renderCustomerAccount() {
    var account = getCustomerAccount();
    if (!account) {
        return;
    }

    var profileForm = document.getElementById("customerProfileForm");
    profileForm.elements.name.value = account.profile.name;
    profileForm.elements.email.value = currentUser.email;
    profileForm.elements.phone.value = account.profile.phone;
    profileForm.elements.address.value = account.profile.address;

    var output = account.paymentMethods.map(function(method) {
        return `
            <article class="payment-method-card">
                <strong>${escapeHTML(method.label)}</strong>
                <span>Demo option · no payment credentials saved</span>
                <button class="danger-button"
                    onclick="removePaymentMethod(${inlineArgument(method.id)})">
                    Remove
                </button>
            </article>
        `;
    }).join("");

    document.getElementById("paymentMethods").innerHTML = output ||
        '<p class="empty-message">No payment methods added yet.</p>';
    renderCheckoutPaymentOptions();
}

document.getElementById("customerProfileForm").onsubmit = function(event) {
    event.preventDefault();

    var account = getCustomerAccount();
    if (!account) {
        return;
    }

    var form = event.currentTarget;
    var name = form.elements.name.value.trim();
    if (!name) {
        alert("Enter your name before saving your profile.");
        return;
    }

    account.profile = {
        name: name,
        phone: form.elements.phone.value.trim(),
        address: form.elements.address.value.trim()
    };
    alert("Profile saved for this page session.");
};

document.getElementById("paymentMethodForm").onsubmit = function(event) {
    event.preventDefault();

    var account = getCustomerAccount();
    var type = event.currentTarget.elements.type.value;
    var label = paymentMethodLabel(type);

    if (!account || !label) {
        alert("Choose a valid payment method.");
        return;
    }

    account.paymentMethods.push({
        id: type + "-" + Date.now().toString(36),
        type: type,
        label: label
    });
    event.currentTarget.reset();
    renderCustomerAccount();
};

function removePaymentMethod(methodId) {
    var account = getCustomerAccount();
    if (!account) {
        return;
    }

    account.paymentMethods = account.paymentMethods.filter(function(method) {
        return method.id != methodId;
    });
    renderCustomerAccount();
}

function hideContentPages() {
    stopHeroCarousel();

    [
        "homePage",
        "cartPage",
        "wishlistPage",
        "ordersPage",
        "accountPage",
        "productDetailsPage",
        "adminDashboard",
        "sellerDashboard"
    ].forEach(function(pageId) {
        document.getElementById(pageId).classList.add("hidden");
    });
}

function getSellerProducts() {
    return products.filter(function(product) {
        return product.sellerEmail &&
            product.sellerEmail.toLowerCase() == currentUser.email;
    });
}

function getSellerOrders() {
    return orders.filter(function(order) {
        return Array.isArray(order.items) && order.items.some(function(item) {
            return item.sellerEmail &&
                item.sellerEmail.toLowerCase() == currentUser.email;
        });
    });
}

function productManagerForm(role) {
    var sellerEmailField = role == "admin" ? `
        <label>
            Seller email
            <input name="sellerEmail" type="email"
                value="${demoSellerEmail}" placeholder="${demoSellerEmail}">
        </label>
    ` : "";

    return `
        <form class="dashboard-form" id="${role}ProductForm">
            <input name="editingProductName" type="hidden" value="">
            <label>
                Product name
                <input name="productName" type="text" maxlength="80" required>
            </label>
            <label>
                Description
                <textarea name="description" maxlength="500" rows="3" required></textarea>
            </label>
            <label>
                Category
                <select name="category" required>
                    <option value="Accessories">Accessories</option>
                    <option value="Beauty">Beauty</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Home">Home</option>
                    <option value="Sports">Sports</option>
                </select>
            </label>
            <label>
                Price (₹)
                <input name="price" type="number" min="1" step="1" required>
            </label>
            <label>
                Image URL
                <input name="image" type="url" placeholder="https://..." required>
            </label>
            ${sellerEmailField}
            <button type="submit">Add Product</button>
            <button type="button" class="back-button cancel-edit-button hidden"
                onclick="cancelProductEdit('${role}')">
                Cancel edit
            </button>
        </form>
    `;
}

function renderProductManager(role) {
    var managedProducts = role == "admin" ? products : getSellerProducts();
    var productRows = managedProducts.map(function(product) {
        var sellerDetail = role == "admin"
            ? `<p>Seller: ${escapeHTML(product.sellerEmail || demoSellerEmail)}</p>`
            : "";

        return `
            <article class="managed-product">
                <img src="${escapeHTML(product.image)}" alt="">
                <div class="managed-product-details">
                    <strong>${escapeHTML(product.name)}</strong>
                    <p>${escapeHTML(product.category)} · ₹${escapeHTML(product.price)}</p>
                    <p>${escapeHTML(product.description)}</p>
                    ${sellerDetail}
                </div>
                <div class="managed-product-actions">
                    <button class="back-button"
                        onclick="editManagedProduct(${inlineArgument(product.name)}, '${role}')">
                        Edit
                    </button>
                    <button class="danger-button"
                        onclick="removeManagedProduct(${inlineArgument(product.name)}, '${role}')">
                        Remove
                    </button>
                </div>
            </article>
        `;
    }).join("");

    if (productRows.length == 0) {
        productRows = '<p class="empty-message">No products yet. Add one above.</p>';
    }

    var container = document.getElementById(role + "Products");
    container.innerHTML = productManagerForm(role) +
        `<div class="managed-products">${productRows}</div>`;
    document.getElementById(role + "ProductForm").onsubmit = function(event) {
        addManagedProduct(event, role);
    };
}

function addManagedProduct(event, role) {
    event.preventDefault();

    if (!currentUser || currentUser.role != role) {
        alert("You do not have permission to manage these products.");
        return;
    }

    var form = event.currentTarget;
    var name = form.elements.productName.value.trim();
    var category = form.elements.category.value;
    var price = Number(form.elements.price.value);
    var description = form.elements.description.value.trim();
    var image = form.elements.image.value.trim();
    var editingName = form.elements.editingProductName.value;
    var existingProduct = editingName ? products.find(function(product) {
        return product.name == editingName;
    }) : null;

    if (!name || !description || !Number.isFinite(price) || price <= 0) {
        alert("Enter a product name, description, and valid price.");
        return;
    }

    if (products.some(function(product) {
        return product.name.toLowerCase() == name.toLowerCase() &&
            product.name != editingName;
    })) {
        alert("A product with that name already exists.");
        return;
    }

    if (editingName && (!existingProduct ||
        (role == "seller" && existingProduct.sellerEmail != currentUser.email))) {
        alert("That product is not available in your dashboard.");
        return;
    }

    var imageURL;
    try {
        imageURL = new URL(image);
    } catch (error) {
        alert("Enter a valid product image URL.");
        return;
    }

    if (imageURL.protocol != "https:" && imageURL.protocol != "http:") {
        alert("Product images must use an HTTP or HTTPS URL.");
        return;
    }

    var sellerEmail = role == "seller"
        ? currentUser.email
        : (form.elements.sellerEmail.value.trim().toLowerCase() || demoSellerEmail);

    if (existingProduct) {
        existingProduct.category = category;
        existingProduct.price = price;
        existingProduct.description = description;
        existingProduct.image = imageURL.href;
        existingProduct.sellerEmail = sellerEmail;
    } else {
        products.push({
            name: name,
            category: category,
            price: price,
            description: description,
            image: imageURL.href,
            sellerEmail: sellerEmail,
            reviews: []
        });
    }

    updateCart();
    renderProductManager(role);
    displayProducts(products);

    if (role == "admin") {
        renderAdminMetrics();
    } else {
        renderSellerMetrics();
    }
}

function editManagedProduct(name, role) {
    if (!currentUser || currentUser.role != role) {
        alert("You do not have permission to manage these products.");
        return;
    }

    var product = products.find(function(item) {
        return item.name == name;
    });

    if (!product || (role == "seller" && product.sellerEmail != currentUser.email)) {
        alert("That product is not available in your dashboard.");
        return;
    }

    var form = document.getElementById(role + "ProductForm");
    form.elements.editingProductName.value = product.name;
    form.elements.productName.value = product.name;
    form.elements.productName.readOnly = true;
    form.elements.description.value = product.description;
    form.elements.category.value = product.category;
    form.elements.price.value = product.price;
    form.elements.image.value = product.image;
    if (role == "admin") {
        form.elements.sellerEmail.value = product.sellerEmail;
    }

    form.querySelector('button[type="submit"]').textContent = "Save Changes";
    form.querySelector(".cancel-edit-button").classList.remove("hidden");
    form.scrollIntoView({ behavior: "smooth", block: "center" });
}

function cancelProductEdit(role) {
    renderProductManager(role);
}

function removeManagedProduct(name, role) {
    if (!currentUser || currentUser.role != role) {
        alert("You do not have permission to manage these products.");
        return;
    }

    var product = products.find(function(item) {
        return item.name == name;
    });

    if (!product || (role == "seller" && product.sellerEmail != currentUser.email)) {
        alert("That product is not available in your dashboard.");
        return;
    }

    products = products.filter(function(item) {
        return item.name != name;
    });
    cart = cart.filter(function(item) {
        return item.name != name;
    });
    wishlist = wishlist.filter(function(item) {
        return item != name;
    });

    updateCart();
    updateWishlistCount();
    displayProducts(products);
    renderProductManager(role);

    if (role == "admin") {
        renderAdminMetrics();
    } else {
        renderSellerMetrics();
    }
}

function dashboardMetric(label, value) {
    return `
        <div class="metric-card">
            <span>${escapeHTML(label)}</span>
            <strong>${escapeHTML(value)}</strong>
        </div>
    `;
}

function renderAdminMetrics() {
    var openOrders = orders.filter(function(order) {
        return order.status != "Delivered" && order.status != "Cancelled";
    }).length;
    var revenue = orders.reduce(function(total, order) {
        return total + (order.status == "Cancelled" ? 0 : Number(order.total) || 0);
    }, 0);

    document.getElementById("adminMetrics").innerHTML =
        dashboardMetric("Products", products.length) +
        dashboardMetric("All orders", orders.length) +
        dashboardMetric("Open orders", openOrders) +
        dashboardMetric("Demo revenue", "₹" + revenue.toLocaleString("en-IN"));
}

function renderAdminReport() {
    var reportableOrders = orders.filter(function(order) {
        return order.status != "Cancelled";
    });
    var revenue = reportableOrders.reduce(function(total, order) {
        return total + (Number(order.total) || 0);
    }, 0);
    var rows = orders.map(function(order) {
        return `
            <tr>
                <td>${escapeHTML(order.id)}</td>
                <td>${escapeHTML(new Date(order.createdAt).toLocaleString())}</td>
                <td>${escapeHTML(order.customerEmail)}</td>
                <td>${escapeHTML(order.status)}</td>
                <td>₹${escapeHTML(order.total)}</td>
            </tr>
        `;
    }).join("");

    document.getElementById("adminReportGeneratedAt").textContent =
        "Generated " + new Date().toLocaleString() +
        ". Cancelled orders are excluded from revenue.";
    document.getElementById("adminReport").innerHTML = `
        <div class="dashboard-metrics">
            ${dashboardMetric("Orders", orders.length)}
            ${dashboardMetric("Revenue (excluding cancellations)", "₹" + revenue.toLocaleString("en-IN"))}
            ${dashboardMetric("Cancelled orders", orders.length - reportableOrders.length)}
        </div>
        <div class="report-table-wrap">
            <table class="report-table">
                <thead><tr><th>Order</th><th>Placed</th><th>Customer</th><th>Status</th><th>Total</th></tr></thead>
                <tbody>${rows || '<tr><td colspan="5">No orders to report yet.</td></tr>'}</tbody>
            </table>
        </div>
    `;
}

function csvCell(value) {
    var text = String(value);
    if (/^[=+@-]/.test(text)) {
        text = "'" + text;
    }
    return '"' + text.replace(/"/g, '""') + '"';
}

function exportAdminReport() {
    if (!currentUser || currentUser.role != "admin") {
        alert("Admin demo access is required to export reports.");
        return;
    }

    var rows = [["Order ID", "Placed At", "Customer Email", "Status", "Total"]];
    orders.forEach(function(order) {
        rows.push([
            order.id,
            new Date(order.createdAt).toLocaleString(),
            order.customerEmail,
            order.status,
            order.total
        ]);
    });
    var csv = rows.map(function(row) {
        return row.map(csvCell).join(",");
    }).join("\r\n");
    var downloadURL = URL.createObjectURL(new Blob([csv], {
        type: "text/csv;charset=utf-8"
    }));
    var downloadLink = document.createElement("a");
    downloadLink.href = downloadURL;
    downloadLink.download = "flashcart-orders-" +
        new Date().toISOString().slice(0, 10) + ".csv";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    window.setTimeout(function() {
        URL.revokeObjectURL(downloadURL);
    }, 0);
}

function renderSellerMetrics() {
    var sellerProducts = getSellerProducts();
    var sellerOrders = getSellerOrders();
    var openOrders = sellerOrders.filter(function(order) {
        return order.status != "Delivered" && order.status != "Cancelled";
    }).length;

    document.getElementById("sellerMetrics").innerHTML =
        dashboardMetric("Your products", sellerProducts.length) +
        dashboardMetric("Orders containing your products", sellerOrders.length) +
        dashboardMetric("Open orders", openOrders);
}

function renderAdminDashboard() {
    renderAdminMetrics();
    renderAdminReport();
    renderProductManager("admin");
    renderOrderManager("admin");
}

function renderSellerDashboard() {
    renderSellerMetrics();
    renderProductManager("seller");
    renderOrderManager("seller");
}

function renderOrderManager(role) {
    var visibleOrders = role == "admin" ? orders : getSellerOrders();
    var output = visibleOrders.map(function(order) {
        var items = role == "admin"
            ? order.items
            : order.items.filter(function(item) {
                return item.sellerEmail &&
                    item.sellerEmail.toLowerCase() == currentUser.email;
            });
        var canUpdate = role == "admin" || order.items.every(function(item) {
            return item.sellerEmail &&
                item.sellerEmail.toLowerCase() == currentUser.email;
        });
        var orderItems = items.map(function(item) {
            return `<li>${escapeHTML(item.name)} × ${escapeHTML(item.quantity)} — ₹${escapeHTML(item.price * item.quantity)}</li>`;
        }).join("");
        var statusOptions = orderStatuses.map(function(status) {
            return `<option value="${escapeHTML(status)}" ${order.status == status ? "selected" : ""}>${escapeHTML(status)}</option>`;
        }).join("");
        var statusControl = canUpdate ? `
            <label class="order-status-form">
                Update status
                <select aria-label="Update order status"
                    onchange="updateOrderStatus(${inlineArgument(order.id)}, this.value)">
                    ${statusOptions}
                </select>
            </label>
        ` : '<p class="demo-notice">Only the admin can update a mixed-seller order.</p>';

        return `
            <article class="order-card">
                <div class="order-card-header">
                    <div>
                        <h3>${escapeHTML(order.id)}</h3>
                        <p>Customer: ${escapeHTML(order.customerEmail)}</p>
                        <p>Placed: ${escapeHTML(new Date(order.createdAt).toLocaleString())}</p>
                    </div>
                    <strong>${escapeHTML(order.status)}</strong>
                </div>
                <ul class="order-items">${orderItems}</ul>
                <p>Total: ₹${escapeHTML(order.total)}</p>
                ${statusControl}
            </article>
        `;
    }).join("");

    if (!output) {
        output = '<p class="empty-message">No orders to show yet.</p>';
    }

    document.getElementById(role + "Orders").innerHTML = output;
}

function updateOrderStatus(orderId, status) {
    if (!currentUser || (currentUser.role != "admin" && currentUser.role != "seller")) {
        alert("You do not have permission to update orders.");
        return;
    }

    if (orderStatuses.indexOf(status) == -1) {
        alert("Choose a valid order status.");
        return;
    }

    var order = orders.find(function(item) {
        return item.id == orderId;
    });

    if (!order) {
        alert("That order could not be found.");
        return;
    }

    if (currentUser.role == "seller") {
        var sellerOwnsAllItems = Array.isArray(order.items) && order.items.every(function(item) {
            return item.sellerEmail &&
                item.sellerEmail.toLowerCase() == currentUser.email;
        });

        if (!sellerOwnsAllItems) {
            alert("Only the admin can update a mixed-seller order.");
            return;
        }
    }

    if (order.status == status) {
        return;
    }

    order.status = status;
    order.history = Array.isArray(order.history) ? order.history : [];
    order.history.push({
        status: status,
        updatedAt: new Date().toISOString(),
        updatedBy: currentUser.email
    });

    renderAdminReport();
    renderOrderManager("admin");
    if (currentUser.role == "seller") {
        renderOrderManager("seller");
        renderSellerMetrics();
    } else {
        renderAdminMetrics();
    }
}

function renderCustomerOrders() {
    var customerOrders = orders.filter(function(order) {
        return order.customerEmail == currentUser.email;
    });
    var output = customerOrders.map(function(order) {
        var items = order.items.map(function(item) {
            return `<li>${escapeHTML(item.name)} × ${escapeHTML(item.quantity)} — ₹${escapeHTML(item.price * item.quantity)}</li>`;
        }).join("");
        var statusHistory = Array.isArray(order.history) ? order.history : [];
        var progressStatus = order.status;
        var isCancelled = order.status == "Cancelled";

        if (isCancelled) {
            for (var historyIndex = statusHistory.length - 1; historyIndex >= 0; historyIndex--) {
                if (trackingStatuses.indexOf(statusHistory[historyIndex].status) != -1) {
                    progressStatus = statusHistory[historyIndex].status;
                    break;
                }
            }
        }

        var activeStepIndex = trackingStatuses.indexOf(progressStatus);
        var trackingSteps = trackingStatuses.map(function(status, index) {
            var statusEntries = statusHistory.filter(function(entry) {
                return entry.status == status;
            });
            var statusEntry = statusEntries[statusEntries.length - 1];
            var stepClass = index < activeStepIndex || (isCancelled && index == activeStepIndex)
                ? "is-complete"
                : index == activeStepIndex ? "is-current" : "is-pending";
            var isCompleted = index < activeStepIndex ||
                (isCancelled && index == activeStepIndex);
            var stepTime = statusEntry
                ? new Date(statusEntry.updatedAt).toLocaleString()
                : isCompleted ? "Completed"
                    : index == activeStepIndex ? "In progress" : "Awaiting update";

            return `
                <li class="${stepClass}">
                    <strong>${escapeHTML(status)}</strong>
                    <span>${escapeHTML(stepTime)}</span>
                </li>
            `;
        }).join("");
        var history = statusHistory.map(function(entry) {
            return `
                <li>
                    <strong>${escapeHTML(entry.status)}</strong>
                    <time datetime="${escapeHTML(entry.updatedAt)}">${escapeHTML(new Date(entry.updatedAt).toLocaleString())}</time>
                </li>
            `;
        }).join("");

        return `
            <article class="order-card">
                <div class="order-card-header">
                    <div>
                        <h3>${escapeHTML(order.id)}</h3>
                        <p>Placed ${escapeHTML(new Date(order.createdAt).toLocaleString())}</p>
                    </div>
                    <strong>${escapeHTML(order.status)}</strong>
                </div>
                <h4>Shipping &amp; delivery progress</h4>
                ${isCancelled ? '<p class="tracking-cancelled">This order was cancelled.</p>' : ""}
                <ol class="order-tracking-steps" aria-label="Shipping and delivery progress">
                    ${trackingSteps}
                </ol>
                <ul class="order-items">${items}</ul>
                <p>Total: ₹${escapeHTML(order.total)}</p>
                <p>Payment method: ${escapeHTML(order.paymentMethod || "Not specified")}</p>
                <h4>Tracking history</h4>
                <ol class="tracking-history">${history}</ol>
            </article>
        `;
    }).join("");

    if (!output) {
        output = '<p class="empty-message">You have no orders yet.</p>';
    }

    document.getElementById("myOrders").innerHTML = output;
}

// Navigate between pages
function renderHeroSlide(index) {
    var slides = document.querySelectorAll(".hero-slide");
    var indicators = document.querySelectorAll(".hero-pagination button");

    if (!slides.length) {
        return;
    }

    heroSlideIndex = (index + slides.length) % slides.length;
    slides.forEach(function(slide, slideIndex) {
        var isActive = slideIndex == heroSlideIndex;
        slide.classList.toggle("is-active", isActive);
        slide.setAttribute("aria-hidden", isActive ? "false" : "true");
    });
    indicators.forEach(function(indicator, indicatorIndex) {
        var isActive = indicatorIndex == heroSlideIndex;
        indicator.classList.toggle("is-active", isActive);
        if (isActive) {
            indicator.setAttribute("aria-current", "true");
        } else {
            indicator.removeAttribute("aria-current");
        }
    });
}

function stopHeroCarousel() {
    if (heroCarouselTimer !== null) {
        window.clearInterval(heroCarouselTimer);
        heroCarouselTimer = null;
    }
}

function startHeroCarousel() {
    stopHeroCarousel();
    if (document.getElementById("homePage").classList.contains("hidden")) {
        return;
    }

    heroCarouselTimer = window.setInterval(function() {
        renderHeroSlide(heroSlideIndex + 1);
    }, 7000);
}

function goToHeroSlide(index) {
    renderHeroSlide(index);
    startHeroCarousel();
}

function changeHeroSlide(direction) {
    goToHeroSlide(heroSlideIndex + direction);
}

function showHome() {

    hideContentPages();
    document.getElementById("homePage").classList.remove("hidden");
    renderHeroSlide(heroSlideIndex);
    startHeroCarousel();

}
function showCart() {
    hideContentPages();
    document.getElementById("cartPage").classList.remove("hidden");
    updateCart();
}

function showOrders() {
    if (!currentUser || currentUser.role != "customer") {
        alert("Order tracking is available from a customer demo login.");
        return;
    }

    hideContentPages();
    document.getElementById("ordersPage").classList.remove("hidden");
    renderCustomerOrders();
}

function showAccount() {
    if (!currentUser || currentUser.role != "customer") {
        alert("Customer account access is available from a customer demo login.");
        return;
    }

    hideContentPages();
    document.getElementById("accountPage").classList.remove("hidden");
    renderCustomerAccount();
}

function showAdminDashboard() {
    if (!currentUser || currentUser.role != "admin") {
        alert("Admin demo access is required.");
        return;
    }

    hideContentPages();
    document.getElementById("adminDashboard").classList.remove("hidden");
    renderAdminDashboard();
}

function showSellerDashboard() {
    if (!currentUser || currentUser.role != "seller") {
        alert("Seller demo access is required.");
        return;
    }

    hideContentPages();
    document.getElementById("sellerDashboard").classList.remove("hidden");
    renderSellerDashboard();
}

function goToProducts() {
    document.getElementById("productsSection").scrollIntoView({
        behavior: "smooth"
    });
}

// Demo checkout
function checkout() {
    if (cart.length == 0) {
        alert("Your cart is empty!");
        return;
    }

    if (!currentUser || currentUser.role != "customer") {
        alert("Place orders from a customer demo login.");
        return;
    }

    var account = getCustomerAccount();
    var paymentMethod = account && account.paymentMethods.find(function(method) {
        return method.id == document.getElementById("checkoutPaymentMethod").value;
    });
    if (!paymentMethod) {
        alert("Add a payment method in My Account before placing an order.");
        return;
    }

    var orderItems = cart.map(function(cartItem) {
        var product = products.find(function(item) {
            return item.name == cartItem.name;
        });

        if (!product) {
            return null;
        }

        return {
            name: product.name,
            category: product.category,
            price: product.price,
            image: product.image,
            quantity: cartItem.quantity,
            sellerEmail: product.sellerEmail
        };
    }).filter(function(item) {
        return item !== null;
    });

    if (orderItems.length == 0) {
        alert("The products in your cart are no longer available.");
        cart = [];
        updateCart();
        return;
    }

    var createdAt = new Date().toISOString();
    var order = {
        id: "FC-" + Date.now().toString(36).toUpperCase() + "-" +
            Math.random().toString(36).slice(2, 6).toUpperCase(),
        customerEmail: currentUser.email,
        createdAt: createdAt,
        status: "Placed",
        paymentMethod: paymentMethod.label,
        history: [{
            status: "Placed",
            updatedAt: createdAt,
            updatedBy: currentUser.email
        }],
        items: orderItems,
        total: orderItems.reduce(function(total, item) {
            return total + item.price * item.quantity;
        }, 0)
    };

    orders.unshift(order);
    cart = [];
    updateCart();
    alert("Order placed! Track order " + order.id + " in My Orders.");
    showOrders();
}

// Logout
function logout() {
    currentUser = null;
    document.getElementById("mainPage").classList.add("hidden");
    document.getElementById("loginPage").classList.remove("hidden");
    updateRoleNavigation();
    hideContentPages();

    document.getElementById("loginForm").reset();

    cart = [];
    updateCart();
}
