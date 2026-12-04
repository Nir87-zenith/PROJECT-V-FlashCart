
const STORE = {
    cart: "flashCart",
    wishlist: "flashCartWishlist"
};

function readStore(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value === null || value === undefined ? fallback : value;
    } catch (error) {
        return fallback;
    }
}

function getProduct(id) {
    return PRODUCTS.find(function (p) { return p.id === Number(id); });
}

function formatPrice(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
}

function formatDate(isoText) {
    return new Date(isoText).toLocaleString("en-IN", {
        day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit"
    });
}

function getCart() {
    const saved = readStore(STORE.cart, []);

    if (!Array.isArray(saved)) { return []; }

    return saved.filter(function (item) {
        return item && getProduct(item.id) && item.quantity > 0;
    }).map(function (item) {
        return { id: Number(item.id), variant: item.variant || "", quantity: Number(item.quantity) };
    });
}

function cartCount() {
    return getCart().reduce(function (sum, item) { return sum + item.quantity; }, 0);
}

function totalsHTML(totals) {
    let html = '<div class="sum-row"><span>Subtotal</span><span>' + formatPrice(totals.subtotal) + "</span></div>";

    if (totals.discount > 0) {
        html += '<div class="sum-row discount-row"><span>Coupon (' + totals.coupon + ')</span><span>−' +
                formatPrice(totals.discount) + "</span></div>";
    }

    html += '<div class="sum-row"><span>Delivery</span><span>' +
            (totals.delivery === 0 ? "FREE" : formatPrice(totals.delivery)) + "</span></div>";
    html += '<div class="sum-row sum-total"><span>Total</span><span>' + formatPrice(totals.total) + "</span></div>";

    return html;
}

function getWishlist() {
    const saved = readStore(STORE.wishlist, []);

    if (!Array.isArray(saved)) { return []; }

    const ids = saved.map(function (item) {
        if (typeof item === "string") {
            const match = PRODUCTS.find(function (p) { return p.name === item; });
            return match ? match.id : null;
        }
        return item;
    }).filter(function (id) {
        return typeof id === "number" && getProduct(id);
    });

    return ids.filter(function (id, index) { return ids.indexOf(id) === index; });
}

function renderHeader(activePage) {
    function cls(page) { return page === activePage ? ' class="active"' : ""; }

    document.body.insertAdjacentHTML("afterbegin", `
        <header class="site-header">
            <a class="site-brand" href="home.html">
                <img src="logo.png" alt="" onerror="this.style.display='none'">
                <span class="flash">Flash</span><span class="cart">Cart</span>
            </a>
            <nav>
                <a href="home.html"${cls("home")}>Home</a>
                <a href="wishlist.html"${cls("wishlist")}>♡ Wishlist <span id="wishlist-count" class="count">0</span></a>
                <a href="cart.html"${cls("cart")}>🛒 Cart <span id="cart-count" class="count">0</span></a>
                <a href="profile.html"${cls("profile")}>👤 Account</a>
            </nav>
        </header>
    `);

    updateCounts();
}

function updateCounts() {
    const cartCountEl = document.getElementById("cart-count");
    const wishCountEl = document.getElementById("wishlist-count");

    if (cartCountEl) { cartCountEl.textContent = cartCount(); }
    if (wishCountEl) { wishCountEl.textContent = getWishlist().length; }
}
