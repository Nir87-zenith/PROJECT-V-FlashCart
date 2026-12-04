const FC_PAGES = ["home.html","cart.html","wishlist.html","product.html","checkout.html",
                  "order-confirmation.html","track.html","profile.html","returns.html"];

function fcRead() {
    const q = new URLSearchParams(location.search);
    const pairs = q.has("cart")
        ? q.get("cart").split(",").filter(Boolean).map(function (s) { return s.split(":").map(Number); })
        : [];
    const items = [];
    pairs.forEach(function (pr) {
        const p = PRODUCTS.find(function (x) { return x.id === pr[0]; });
        if (p && p.stock > 0 && pr[1] > 0) {
            items.push({ id: p.id, name: p.name, price: p.price, quantity: Math.min(pr[1], p.stock) });
        }
    });
    const wish = q.has("wish")
        ? q.get("wish").split(",").filter(Boolean).map(Number).filter(function (n) {
            return PRODUCTS.some(function (p) { return p.id === n; });
        })
        : [];
    return { cart: items, wish: wish, coupon: q.get("c") || "" };
}

function fcApply(u, cart, wish, coupon) {
    u.searchParams.set("cart", cart.map(function (i) { return i.id + ":" + i.quantity; }).join(","));
    u.searchParams.set("wish", wish.join(","));
    if (coupon) { u.searchParams.set("c", coupon); } else { u.searchParams.delete("c"); }
    return u;
}

function fcWrite(cart, wish, coupon) {
    try { history.replaceState(null, "", fcApply(new URL(location.href), cart, wish, coupon).href); } catch (e) {}
}

function fcLinkWith(href, cart, wish, coupon) {
    const u = new URL(href, location.href);
    const page = u.pathname.split("/").pop();
    if (u.origin !== location.origin || FC_PAGES.indexOf(page) === -1) { return u.href; }
    return fcApply(u, cart, wish, coupon).href;
}

document.addEventListener("click", function (e) {
    const a = e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") { return; }
    const raw = a.getAttribute("href");
    if (!raw || raw.charAt(0) === "#") { return; }
    const next = fcLink(raw);
    if (next !== new URL(raw, location.href).href) { e.preventDefault(); window.location.href = next; }
});

const _fcStart = fcRead();
let CART = _fcStart.cart;
let WISHLIST = _fcStart.wish;
let COUPON = _fcStart.coupon;

function fcSync() { fcWrite(CART, WISHLIST, COUPON); }
function fcLink(href) { return fcLinkWith(href, CART, WISHLIST, COUPON); }

const COUPONS = {
    FLASH10:  { type: "percent",  value: 10,  label: "10% off" },
    SAVE200:  { type: "flat",     value: 200, min: 2000, label: "₹200 off on orders above ₹2,000" },
    FREESHIP: { type: "shipping", label: "Free delivery" }
};
const DELIVERY_FEE = 49;
const FREE_DELIVERY_ABOVE = 999;

function formatPrice(amount) { return "₹" + amount.toLocaleString("en-IN"); }
function discountPercent(product) {
    return Math.round((product.oldPrice - product.price) / product.oldPrice * 100);
}
function starsFor(rating) {
    const filled = Math.round(rating);
    return "★".repeat(filled) + "☆".repeat(5 - filled);
}
function stockInfo(product) {
    if (product.stock <= 0) { return { text: "Out of stock", cls: "stock-out" }; }
    if (product.stock <= 5) { return { text: "Only " + product.stock + " left", cls: "stock-low" }; }
    return { text: "In stock", cls: "stock-in" };
}
function findProduct(id) { return PRODUCTS.find(function (p) { return p.id === id; }); }

function loadCart() { return CART; }
function saveCart(cart) { CART = cart; }
function loadCoupon() { return COUPON; }
function saveCoupon(code) { COUPON = code || ""; fcSync(); }

function addToCartById(id, quantity) {
    const product = findProduct(id);
    if (!product || product.stock <= 0) { return false; }
    const existing = CART.find(function (i) { return i.id === id; });
    const wanted = (existing ? existing.quantity : 0) + (quantity || 1);
    if (wanted > product.stock) { return false; }
    if (existing) { existing.quantity = wanted; }
    else { CART.push({ id: id, name: product.name, price: product.price, quantity: quantity || 1 }); }
    updateBadgeCounts();
    return true;
}

function setCartQuantity(id, quantity) {
    const product = findProduct(id);
    const item = CART.find(function (i) { return i.id === id; });
    if (!item || !product) { return false; }
    if (quantity <= 0) { CART = CART.filter(function (i) { return i.id !== id; }); updateBadgeCounts(); return true; }
    if (quantity > product.stock) { return false; }
    item.quantity = quantity;
    updateBadgeCounts();
    return true;
}

function toggleWishlistById(id) {
    if (WISHLIST.includes(id)) { WISHLIST = WISHLIST.filter(function (x) { return x !== id; }); }
    else { WISHLIST.push(id); }
    updateBadgeCounts();
    return WISHLIST.includes(id);
}

function calculateTotals(cart, couponCode) {
    const subtotal = cart.reduce(function (sum, i) { return sum + i.price * i.quantity; }, 0);
    let discount = 0, message = "";
    const coupon = COUPONS[couponCode];
    if (coupon) {
        if (coupon.min && subtotal < coupon.min) {
            message = "Add items worth " + formatPrice(coupon.min) + " or more to use " + couponCode + ".";
        } else {
            if (coupon.type === "percent") { discount = Math.round(subtotal * coupon.value / 100); }
            if (coupon.type === "flat") { discount = coupon.value; }
            message = couponCode + " applied: " + coupon.label;
        }
    }
    let delivery = 0;
    if (subtotal > 0 && subtotal < FREE_DELIVERY_ABOVE) { delivery = DELIVERY_FEE; }
    if (coupon && coupon.type === "shipping" && message.indexOf("applied") !== -1) { delivery = 0; }
    return { subtotal: subtotal, discount: discount, delivery: delivery,
             total: Math.max(0, subtotal - discount) + delivery, message: message };
}

function showToast(message) {
    let t = document.getElementById("fc-toast");
    if (!t) {
        t = document.createElement("div");
        t.id = "fc-toast";
        t.style.cssText = "position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#263D2B;" +
            "color:#F3E5D0;padding:12px 22px;border-radius:10px;z-index:10002;font-weight:600;display:none";
        document.body.appendChild(t);
    }
    t.innerHTML = message;
    t.style.display = "block";
    clearTimeout(t._hide);
    t._hide = setTimeout(function () { t.style.display = "none"; }, 2400);
}

function updateBadgeCounts() {
    fcSync();
    const c = document.getElementById("cart-count"), w = document.getElementById("wishlist-count");
    if (c) { c.textContent = CART.reduce(function (s, i) { return s + i.quantity; }, 0); }
    if (w) { w.textContent = WISHLIST.length; }
}

fcSync();
