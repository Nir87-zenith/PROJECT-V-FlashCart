const PAGE_SIZE = 8;

let cart = [];
let wishlist = [];
let fcCoupon = "";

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

// Every link to one of our pages carries the cart and wishlist along.
document.addEventListener("click", function (e) {
    const a = e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") { return; }
    const raw = a.getAttribute("href");
    if (!raw || raw.charAt(0) === "#") { return; }
    const next = fcLink(raw);
    if (next !== new URL(raw, location.href).href) { e.preventDefault(); window.location.href = next; }
});

function fcSync() { fcWrite(cart, wishlist, fcCoupon); }
function fcLink(href) { return fcLinkWith(href, cart, wishlist, fcCoupon); }

const fcStart = fcRead();
cart = fcStart.cart;
wishlist = fcStart.wish;
fcCoupon = fcStart.coupon;

/* Page elements */

const productListEl = document.getElementById("product-list");
const paginationEl = document.getElementById("pagination");
const noResultsEl = document.getElementById("no-results");
const resultsCountEl = document.getElementById("results-count");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-products");
const priceSelect = document.getElementById("filter-price");
const ratingSelect = document.getElementById("filter-rating");
const stockSelect = document.getElementById("filter-stock");
const categoryButtons = document.querySelectorAll(".category");

function on(id, eventName, handler) {
    const el = document.getElementById(id);
    if (el) { el.addEventListener(eventName, handler); }
}

/*  Filter state  */

const state = { category: "all", search: "", sort: "default", price: "0-999999", rating: 0, stockOnly: false, page: 1 };

/*  Helpers */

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
    t._hide = setTimeout(function () { t.style.display = "none"; }, 2600);
}

/*  Product card  */

function cardHTML(product) {
    const stock = stockInfo(product);
    const isSaved = wishlist.includes(product.id);
    const soldOut = product.stock <= 0;
    const detailsLink = "product.html?id=" + product.id;

    return `
        <div class="product-card${soldOut ? " out-of-stock" : ""}"
             data-id="${product.id}" data-category="${product.category}">
            <div class="product-image">
                <a href="${detailsLink}" style="display:block;height:100%">
                    <img src="${product.image}" alt="${product.name}" onerror="this.style.visibility='hidden'">
                </a>
                <span class="product-badge">${product.badge}</span>
                <button type="button" class="wishlist${isSaved ? " active" : ""}"
                        onclick="toggleWishlist(${product.id})"
                        aria-label="Add ${product.name} to wishlist"
                        aria-pressed="${isSaved}">${isSaved ? "♥" : "♡"}</button>
            </div>

            <p class="product-category">${CATEGORY_LABELS[product.category]}</p>
            <h3><a href="${detailsLink}">${product.name}</a></h3>
            <p class="rating">${starsFor(product.rating)} <span>${product.rating} / 5</span></p>
            <p class="stock-label ${stock.cls}">${stock.text}</p>

            <div class="product-bottom">
                <div class="product-pricing">
                    <span class="price">${formatPrice(product.price)}</span>
                    <del>${formatPrice(product.oldPrice)}</del>
                    <span class="discount">${discountPercent(product)}% off</span>
                </div>
                <button type="button" class="add-to-cart" onclick="addToCart(${product.id})" ${soldOut ? "disabled" : ""}>
                    <span>+</span> ${soldOut ? "Sold out" : "Add to Cart"}
                </button>
            </div>
        </div>
    `;
}

/*  Filtering, sorting, pagination */

function getVisibleProducts() {
    const range = state.price.split("-").map(Number);
    const searchText = state.search.toLowerCase().trim();

    const list = PRODUCTS.filter(function (product) {
        const categoryOk = state.category === "all" || product.category === state.category;
        const searchOk = product.name.toLowerCase().includes(searchText) ||
                         product.category.replace("-", " ").includes(searchText);
        const priceOk = product.price >= range[0] && product.price <= range[1];
        const ratingOk = product.rating >= state.rating;
        const stockOk = !state.stockOnly || product.stock > 0;
        return categoryOk && searchOk && priceOk && ratingOk && stockOk;
    });

    list.sort(function (a, b) {
        if (state.sort === "low-high") { return a.price - b.price; }
        if (state.sort === "high-low") { return b.price - a.price; }
        if (state.sort === "rating") { return b.rating - a.rating; }
        if (state.sort === "newest") { return b.newest - a.newest; }
        return a.id - b.id;
    });

    return list;
}

function renderProducts() {
    const list = getVisibleProducts();
    const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (state.page > totalPages) { state.page = totalPages; }

    const start = (state.page - 1) * PAGE_SIZE;
    const pageItems = list.slice(start, start + PAGE_SIZE);

    productListEl.innerHTML = pageItems.map(cardHTML).join("");
    noResultsEl.hidden = list.length > 0;
    resultsCountEl.textContent = list.length === 0 ? "" :
        "Showing " + (start + 1) + "–" + (start + pageItems.length) + " of " + list.length + " products";

    renderPagination(totalPages);
}

function renderPagination(totalPages) {
    if (totalPages <= 1) { paginationEl.innerHTML = ""; return; }

    let html = `<button type="button" data-page="${state.page - 1}" ${state.page === 1 ? "disabled" : ""}>Previous</button>`;
    for (let i = 1; i <= totalPages; i++) {
        html += `<button type="button" data-page="${i}" class="${i === state.page ? "active" : ""}">${i}</button>`;
    }
    html += `<button type="button" data-page="${state.page + 1}" ${state.page === totalPages ? "disabled" : ""}>Next</button>`;
    paginationEl.innerHTML = html;
}

function setFilter(key, value) {
    state[key] = value;
    state.page = 1;
    renderProducts();
}


function renderShowcase() {
    const featured = PRODUCTS.filter(function (p) { return p.featured && p.stock > 0; }).slice(0, 4);
    const deals = PRODUCTS.filter(function (p) { return p.stock > 0; })
        .sort(function (a, b) { return discountPercent(b) - discountPercent(a); }).slice(0, 4);

    document.getElementById("featured-list").innerHTML = featured.map(cardHTML).join("");
    document.getElementById("deals-list").innerHTML = deals.map(cardHTML).join("");
}

/* ---------- 8. Cart (just a counter and a message, the full Cart page shows the items) ---------- */

function updateCart() {
    const totalItems = cart.reduce(function (sum, item) { return sum + item.quantity; }, 0);
    const badge = document.getElementById("cart-count");
    if (badge) { badge.textContent = totalItems; }
    fcSync();
}

function addToCart(id) {
    const product = PRODUCTS.find(function (p) { return p.id === id; });
    if (!product || product.stock <= 0) { return; }

    const existing = cart.find(function (item) { return item.id === id; });

    if (existing) {
        if (existing.quantity >= product.stock) {
            showToast("Only " + product.stock + " of " + product.name + " in stock.");
            return;
        }
        existing.quantity++;
    } else {
        cart.push({ id: id, name: product.name, price: product.price, quantity: 1 });
    }

    updateCart();
    showToast(product.name + " added to cart · <a href=\"cart.html\" style=\"color:#F3E5D0;text-decoration:underline\">View cart</a>");
}

function updateWishlist() {
    const badge = document.getElementById("wishlist-count");
    if (badge) { badge.textContent = wishlist.length; }

    document.querySelectorAll(".product-card .wishlist").forEach(function (button) {
        const id = Number(button.closest(".product-card").dataset.id);
        const isSaved = wishlist.includes(id);
        button.classList.toggle("active", isSaved);
        button.textContent = isSaved ? "♥" : "♡";
        button.setAttribute("aria-pressed", String(isSaved));
    });

    fcSync();
}

function toggleWishlist(id) {
    const product = PRODUCTS.find(function (p) { return p.id === id; });
    const wasSaved = wishlist.includes(id);

    if (wasSaved) {
        wishlist = wishlist.filter(function (savedId) { return savedId !== id; });
    } else {
        wishlist.push(id);
    }

    updateWishlist();
    showToast((product ? product.name : "Item") + (wasSaved ? " removed from wishlist" : " added to wishlist"));
}

categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        categoryButtons.forEach(function (item) { item.classList.remove("active"); });
        button.classList.add("active");
        setFilter("category", button.dataset.category);
    });
});

on("search-input", "input", function () { setFilter("search", searchInput.value); });
on("search-button", "click", function () { setFilter("search", searchInput.value); });
on("sort-products", "change", function () { setFilter("sort", sortSelect.value); });
on("filter-price", "change", function () { setFilter("price", priceSelect.value); });
on("filter-rating", "change", function () { setFilter("rating", Number(ratingSelect.value)); });
on("filter-stock", "change", function () { setFilter("stockOnly", stockSelect.value === "in"); });

on("clear-filters", "click", function () {
    state.category = "all"; state.search = ""; state.sort = "default";
    state.price = "0-999999"; state.rating = 0; state.stockOnly = false; state.page = 1;

    searchInput.value = "";
    sortSelect.value = "default";
    priceSelect.value = "0-999999";
    ratingSelect.value = "0";
    stockSelect.value = "all";

    categoryButtons.forEach(function (item) {
        item.classList.toggle("active", item.dataset.category === "all");
    });

    renderProducts();
});

paginationEl.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-page]");
    if (!button || button.disabled) { return; }
    state.page = Number(button.dataset.page);
    renderProducts();
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll(".footer-category").forEach(function (link) {
    link.addEventListener("click", function () {
        const match = document.querySelector('.category[data-category="' + link.dataset.category + '"]');
        if (match) { match.click(); }
    });
});

const bannerCarousel = document.querySelector(".sale-banner");
if (bannerCarousel) {
    const bannerTrack = bannerCarousel.querySelector(".banner-track");
    const bannerSlides = Array.from(bannerCarousel.querySelectorAll(".banner-slide"));
    const bannerDots = Array.from(bannerCarousel.querySelectorAll(".banner-dot"));
    const previousBanner = bannerCarousel.querySelector("[data-banner-previous]");
    const nextBanner = bannerCarousel.querySelector("[data-banner-next]");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let activeBanner = 0;
    let autoplayTimer = null;

    function showBanner(index) {
        activeBanner = (index + bannerSlides.length) % bannerSlides.length;
        bannerTrack.style.transform = "translateX(-" + activeBanner * 100 + "%)";

        bannerSlides.forEach(function (slide, slideIndex) {
            const isActive = slideIndex === activeBanner;
            slide.setAttribute("aria-hidden", String(!isActive));
            slide.inert = !isActive;
        });

        bannerDots.forEach(function (dot, dotIndex) {
            dot.setAttribute("aria-pressed", String(dotIndex === activeBanner));
        });
    }

    function stopBannerAutoplay() {
        window.clearInterval(autoplayTimer);
        autoplayTimer = null;
    }

    function startBannerAutoplay() {
        if (reducedMotion.matches || document.hidden || bannerCarousel.matches(":hover") ||
            bannerCarousel.contains(document.activeElement) || autoplayTimer || bannerSlides.length < 2) { return; }
        autoplayTimer = window.setInterval(function () {
            showBanner(activeBanner + 1);
        }, 10000);
    }

    previousBanner.addEventListener("click", function () {
        showBanner(activeBanner - 1);
    });
    nextBanner.addEventListener("click", function () {
        showBanner(activeBanner + 1);
    });
    bannerDots.forEach(function (dot) {
        dot.addEventListener("click", function () {
            showBanner(Number(dot.dataset.bannerIndex));
        });
    });

    bannerCarousel.addEventListener("mouseenter", stopBannerAutoplay);
    bannerCarousel.addEventListener("mouseleave", startBannerAutoplay);
    bannerCarousel.addEventListener("focusin", stopBannerAutoplay);
    bannerCarousel.addEventListener("focusout", function (event) {
        if (!bannerCarousel.contains(event.relatedTarget)) { startBannerAutoplay(); }
    });
    document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
            stopBannerAutoplay();
        } else {
            startBannerAutoplay();
        }
    });

    bannerCarousel.querySelectorAll(".shop-button").forEach(function (button) {
        button.addEventListener("click", function () {
            const categoryButton = document.querySelector('.category[data-category="' + button.dataset.category + '"]');
            if (categoryButton) { categoryButton.click(); }
        });
    });

    showBanner(0);
    startBannerAutoplay();
}

// Navbar buttons open the full pages
on("cart-button", "click", function () { window.location.href = fcLink("cart.html"); });
on("wishlist-button", "click", function () { window.location.href = fcLink("wishlist.html"); });
on("account-button", "click", function () { window.location.href = fcLink("profile.html"); });

updateCart();
renderShowcase();
renderProducts();
updateWishlist();
