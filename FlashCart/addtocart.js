(() => {
    const CART_STORAGE_KEY = "flashCartItems";
    const WISHLIST_STORAGE_KEY = "flashcart-wishlist";

    const cartTrigger = document.getElementById("cartTrigger");
    const cartDrawer = document.getElementById("cartDrawer");
    const cartOverlay = document.getElementById("cartOverlay");
    const cartClose = document.getElementById("cartClose");
    const cartItems = document.getElementById("cartItems");
    const cartFooter = document.getElementById("cartFooter");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");
    const clearCartButton = document.getElementById("clearCartBtn");
    const checkoutButton = document.getElementById("checkoutBtn");
    const cartToast = document.getElementById("cartToast");
    const wishlistPanel = document.getElementById("wish-panel");
    const wishlistHeaderButton = document.getElementById("wishHeaderToggle");
    const wishlistCloseButton = document.getElementById("wishPanelClose");
    const wishlistItems = document.getElementById("wish-items");
    const wishlistEmpty = document.getElementById("wish-empty");
    const wishlistCount = document.getElementById("wish-count");

    let toastTimeout;
    let overlayTimeout;
    let cart = loadCart();
    let wishlist = loadWishlist();

    function readStorage(key, fallback) {
        try {
            return JSON.parse(localStorage.getItem(key)) ?? fallback;
        } catch {
            return fallback;
        }
    }

    function writeStorage(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // The page still works when storage is unavailable.
        }
    }

    function loadCart() {
        const savedCart = readStorage(CART_STORAGE_KEY, []);
        if (!Array.isArray(savedCart)) return [];

        return savedCart.filter((item) =>
            item &&
            typeof item.name === "string" &&
            typeof item.image === "string" &&
            Number.isFinite(Number(item.price)) &&
            Number.isInteger(Number(item.quantity))
        ).map((item) => ({
            name: item.name,
            price: Number(item.price),
            image: item.image,
            quantity: Math.max(1, Number(item.quantity))
        }));
    }

    function saveCart() {
        writeStorage(CART_STORAGE_KEY, cart);
    }

    function loadWishlist() {
        const savedWishlist = readStorage(WISHLIST_STORAGE_KEY, []);
        return Array.isArray(savedWishlist)
            ? [...new Set(savedWishlist.filter((name) => typeof name === "string"))]
            : [];
    }

    function formatPrice(price) {
        return `₹${price.toLocaleString("en-IN")}`;
    }

    function showCartToast(message) {
        if (!cartToast) return;

        cartToast.textContent = message;
        cartToast.classList.add("visible");
        window.clearTimeout(toastTimeout);
        toastTimeout = window.setTimeout(() => {
            cartToast.classList.remove("visible");
        }, 2200);
    }

    function openCart() {
        if (!cartDrawer || !cartOverlay) return;

        window.clearTimeout(overlayTimeout);
        cartOverlay.hidden = false;
        cartDrawer.classList.add("open");
        cartDrawer.setAttribute("aria-hidden", "false");
        cartTrigger?.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
        cartClose?.focus();
    }

    function closeCart() {
        if (!cartDrawer || !cartOverlay) return;

        cartDrawer.classList.remove("open");
        cartDrawer.setAttribute("aria-hidden", "true");
        cartTrigger?.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
        overlayTimeout = window.setTimeout(() => {
            cartOverlay.hidden = true;
        }, 280);
        cartTrigger?.focus();
    }

    function createEmptyCart() {
        const empty = document.createElement("div");
        empty.className = "cart-empty";

        const icon = document.createElement("i");
        icon.className = "fa-solid fa-basket-shopping";
        icon.setAttribute("aria-hidden", "true");

        const strong = document.createElement("strong");
        strong.textContent = "Your cart is empty";

        const message = document.createElement("span");
        message.textContent = "Add a product to get started.";

        empty.append(icon, strong, document.createElement("br"), message);
        return empty;
    }

    function createQuantityControl(item) {
        const quantity = document.createElement("div");
        quantity.className = "cart-quantity";

        const decrease = document.createElement("button");
        decrease.type = "button";
        decrease.className = "quantity-btn";
        decrease.dataset.action = "decrease";
        decrease.dataset.name = item.name;
        decrease.setAttribute("aria-label", `Decrease ${item.name} quantity`);
        decrease.textContent = "-";

        const quantityText = document.createElement("span");
        quantityText.textContent = String(item.quantity);

        const increase = document.createElement("button");
        increase.type = "button";
        increase.className = "quantity-btn";
        increase.dataset.action = "increase";
        increase.dataset.name = item.name;
        increase.setAttribute("aria-label", `Increase ${item.name} quantity`);
        increase.textContent = "+";

        quantity.append(decrease, quantityText, increase);
        return quantity;
    }

    function renderCart() {
        if (!cartItems || !cartCount || !cartTotal || !cartFooter) return;

        const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

        cartCount.textContent = String(itemCount);
        cartCount.setAttribute("aria-label", `${itemCount} cart items`);
        cartTotal.textContent = formatPrice(total);
        cartFooter.classList.toggle("hidden", cart.length === 0);
        cartItems.replaceChildren();

        if (cart.length === 0) {
            cartItems.appendChild(createEmptyCart());
            return;
        }

        cart.forEach((item) => {
            const row = document.createElement("article");
            row.className = "cart-item";

            const image = document.createElement("img");
            image.src = item.image;
            image.alt = item.name;

            const details = document.createElement("div");
            const name = document.createElement("h3");
            name.textContent = item.name;

            const price = document.createElement("div");
            price.className = "cart-item-price";
            price.textContent = formatPrice(item.price);
            details.append(name, price, createQuantityControl(item));

            const remove = document.createElement("button");
            remove.type = "button";
            remove.className = "cart-remove";
            remove.dataset.action = "remove";
            remove.dataset.name = item.name;
            remove.setAttribute("aria-label", `Remove ${item.name}`);

            const removeIcon = document.createElement("i");
            removeIcon.className = "fa-solid fa-trash";
            removeIcon.setAttribute("aria-hidden", "true");
            remove.appendChild(removeIcon);

            row.append(image, details, remove);
            cartItems.appendChild(row);
        });
    }

    function toggleWishlist(name) {
        wishlist = wishlist.includes(name)
            ? wishlist.filter((itemName) => itemName !== name)
            : [...wishlist, name];
        writeStorage(WISHLIST_STORAGE_KEY, wishlist);
        renderWishlist();
    }

    function renderWishlist() {
        document.querySelectorAll(".wishlist-btn").forEach((button) => {
            const active = wishlist.includes(button.dataset.name);
            button.innerHTML = `<i class="${active ? "fa-solid" : "fa-regular"} fa-heart" aria-hidden="true"></i>`;
            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
            button.setAttribute(
                "aria-label",
                `${active ? "Remove" : "Add"} ${button.dataset.name} ${active ? "from" : "to"} wishlist`
            );
        });

        if (wishlistCount) wishlistCount.textContent = String(wishlist.length);
        if (wishlistEmpty) wishlistEmpty.hidden = wishlist.length > 0;
        if (!wishlistItems) return;

        wishlistItems.replaceChildren();
        wishlist.forEach((name) => {
            const item = document.createElement("li");
            const itemName = document.createElement("span");
            itemName.textContent = name;

            const remove = document.createElement("button");
            remove.type = "button";
            remove.dataset.name = name;
            remove.textContent = "Remove";
            item.append(itemName, remove);
            wishlistItems.appendChild(item);
        });
    }

    function toggleWishlistPanel() {
        const isOpen = wishlistPanel?.classList.toggle("open");
        wishlistHeaderButton?.setAttribute("aria-expanded", String(Boolean(isOpen)));
    }

    document.querySelectorAll(".product-card").forEach((card) => {
        const name = card.querySelector("h3")?.textContent.trim();
        if (!name) return;

        let wishlistButton = card.querySelector(".wishlist-btn");
        if (!wishlistButton) {
            wishlistButton = document.createElement("button");
            wishlistButton.type = "button";
            wishlistButton.className = "wishlist-btn";
            card.prepend(wishlistButton);
        }
        wishlistButton.dataset.name = name;
    });

    document.querySelectorAll(".wishlist-btn").forEach((button) => {
        button.addEventListener("click", () => toggleWishlist(button.dataset.name));
    });

    if (wishlistItems) {
        wishlistItems.addEventListener("click", (event) => {
            if (!(event.target instanceof Element)) return;
            const button = event.target.closest("button[data-name]");
            if (button) toggleWishlist(button.dataset.name);
        });
    }

    wishlistHeaderButton?.addEventListener("click", toggleWishlistPanel);
    wishlistCloseButton?.addEventListener("click", toggleWishlistPanel);

    document.querySelectorAll(".add-to-cart").forEach((button) => {
        button.addEventListener("click", () => {
            const card = button.closest(".product-card");
            if (!card) return;

            const name = card.querySelector("h3")?.textContent.trim() || "Product";
            const price = Number(card.querySelector(".price")?.textContent.replace(/[^\d]/g, "")) || 0;
            const image = card.querySelector("img")?.getAttribute("src") || "";
            const existingItem = cart.find((item) => item.name === name);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ name, price, image, quantity: 1 });
            }

            saveCart();
            renderCart();
            showCartToast(`${name} added to cart`);

            button.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> Added';
            window.setTimeout(() => {
                button.innerHTML = '<i class="fa fa-cart-plus" aria-hidden="true"></i> Add to cart';
            }, 1200);
        });
    });

    cartTrigger?.addEventListener("click", openCart);
    cartClose?.addEventListener("click", closeCart);
    cartOverlay?.addEventListener("click", closeCart);

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && cartDrawer?.classList.contains("open")) {
            closeCart();
        }
        if (event.key === "Escape" && wishlistPanel?.classList.contains("open")) {
            toggleWishlistPanel();
        }
    });

    cartItems?.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;
        const button = event.target.closest("button[data-action]");
        if (!button) return;

        const itemName = button.dataset.name;
        const item = cart.find((cartItem) => cartItem.name === itemName);
        if (!item) return;

        if (button.dataset.action === "increase") {
            item.quantity += 1;
        } else if (button.dataset.action === "decrease") {
            item.quantity -= 1;
            if (item.quantity <= 0) {
                cart = cart.filter((cartItem) => cartItem.name !== itemName);
            }
        } else if (button.dataset.action === "remove") {
            cart = cart.filter((cartItem) => cartItem.name !== itemName);
        }

        saveCart();
        renderCart();
    });

    clearCartButton?.addEventListener("click", () => {
        cart = [];
        saveCart();
        renderCart();
        showCartToast("Cart cleared");
    });

    checkoutButton?.addEventListener("click", () => {
        if (cart.length === 0) {
            showCartToast("Add a product to your cart before checking out");
            return;
        }

        window.location.href = "product.html";
    });

    renderCart();
    renderWishlist();
})();
// Product pagination
const itemsPerPage = 8;
const productsContainer = document.querySelector('.catalog .products');
const pagination = document.getElementById('pagination');
let currentPage = 1;

if (!productsContainer || !pagination) {
    console.error('Pagination: product list or pagination container is missing.');
} else {
    function getMatchingCards() {
        return Array.from(productsContainer.querySelectorAll('.product-card'))
            .filter((card) => !card.hidden);
    }

    function makeButton(label, page, disabled) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = label;
        button.disabled = disabled;
        button.setAttribute(
            'aria-label',
            label === 'Prev' ? 'Previous page' : label === 'Next' ? 'Next page' : `Page ${label}`
        );

        if (!disabled) {
            button.addEventListener('click', () => showPage(page));
        }

        return button;
    }

    function renderButtons(totalPages) {
        pagination.textContent = '';
        pagination.hidden = totalPages <= 1;
        if (totalPages <= 1) return;

        pagination.appendChild(makeButton('Prev', currentPage - 1, currentPage === 1));

        for (let page = 1; page <= totalPages; page++) {
            const button = makeButton(page, page, false);
            if (page === currentPage) {
                button.classList.add('active');
                button.setAttribute('aria-current', 'page');
            }
            pagination.appendChild(button);
        }

        pagination.appendChild(makeButton('Next', currentPage + 1, currentPage === totalPages));
    }

    function showPage(page, shouldScroll = true) {
        const matchingCards = getMatchingCards();
        const totalPages = Math.ceil(matchingCards.length / itemsPerPage);
        currentPage = Math.min(Math.max(page, 1), Math.max(totalPages, 1));

        const firstCardIndex = (currentPage - 1) * itemsPerPage;
        const pageCards = new Set(matchingCards.slice(firstCardIndex, firstCardIndex + itemsPerPage));
        productsContainer.querySelectorAll('.product-card').forEach((card) => {
            card.style.display = pageCards.has(card) ? '' : 'none';
        });

        renderButtons(totalPages);

        if (shouldScroll) {
            productsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    document.addEventListener('productsfiltered', () => showPage(1, false));
    showPage(1, false);
}