const products = [
    {
        id: 1,
        name: "Laptop",
        category: "electronics",
        price: 80000,
        rating: 4.5,
        image: "laptop.png",
        description: "A powerful laptop for work, study and entertainment, with a bright display and fast performance.",
        specs: [
            { label: "Processor", value: "Intel Core i7" },
            { label: "RAM", value: "16GB" },
            { label: "Storage", value: "512GB SSD" }
        ]
    },
    {
        id: 2,
        name: "Refrigerator",
        category: "home",
        price: 60000,
        rating: 4.6,
        image: "fridge.png",
        description: "A spacious refrigerator with advanced cooling technology, energy-efficient operation and a stylish design.",
        specs: [
            { label: "Capacity", value: "300 litres" },
            { label: "Type", value: "Double door" },
            { label: "Warranty", value: "1 year" }
        ]
    },
    {
        id: 3,
        name: "Chips",
        category: "grocery",
        price: 60,
        rating: 4.2,
        image: "chips.jpg",
        description: "A tasty snack made from thinly sliced potatoes and seasoned with spices.",
        specs: [
            { label: "Pack size", value: "100g" },
            { label: "Type", value: "Ready to eat" }
        ]
    },
    {
        id: 4,
        name: "Sneakers",
        category: "clothing",
        price: 1000,
        rating: 4.7,
        image: "Sneakers.jpg",
        description: "Comfortable and stylish sneakers for everyday wear, with a cushioned sole and breathable upper.",
        specs: [
            { label: "Type", value: "Casual" },
            { label: "Upper", value: "Breathable mesh" },
            { label: "Sole", value: "Cushioned" }
        ]
    }
];

function formatRating(rating) {
    const rounded = Math.round(rating);
    return `${"★".repeat(rounded)}${"☆".repeat(5 - rounded)} (${Number(rating).toFixed(1)})`;
}

function productKey(name) {
    return name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function loadJsonObject(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value && typeof value === "object" && !Array.isArray(value) ? value : {};
    } catch (error) {
        console.error(`Could not load ${key} from local storage.`, error);
        return {};
    }
}

function getProductReviewData(product) {
    const key = productKey(product.name);
    const ratings = loadJsonObject("flashcart_ratings");
    const savedRating = ratings[key];
    const reviews = loadJsonObject("flashcart_reviews")[key];
    const validReviews = Array.isArray(reviews)
        ? reviews.filter((review) =>
            review &&
            typeof review.name === "string" &&
            typeof review.title === "string" &&
            typeof review.text === "string" &&
            Number.isInteger(Number(review.stars)) &&
            Number(review.stars) >= 1 &&
            Number(review.stars) <= 5
        )
        : [];

    let average = product.rating;
    let ratingCount = 0;
    const savedTotal = savedRating ? Number(savedRating.total) : NaN;
    const savedCount = savedRating ? Number(savedRating.count) : NaN;
    if (
        Number.isFinite(savedTotal) &&
        Number.isInteger(savedCount) &&
        savedCount > 0 &&
        savedTotal >= savedCount &&
        savedTotal <= savedCount * 5
    ) {
        ratingCount = savedCount;
        average = savedTotal / ratingCount;
    } else if (validReviews.length > 0) {
        ratingCount = validReviews.length;
        average = validReviews.reduce((total, review) => total + Number(review.stars), 0) / ratingCount;
    }

    return {
        key,
        average,
        ratingCount,
        reviews: validReviews
    };
}

function saveProductRating(key, stars) {
    if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
        throw new RangeError("A product rating must be between 1 and 5 stars.");
    }

    const ratings = loadJsonObject("flashcart_ratings");
    const current = ratings[key];
    const count = current && Number.isInteger(Number(current.count)) && Number(current.count) > 0
        ? Number(current.count)
        : 0;
    const total = current && Number.isFinite(Number(current.total)) &&
        Number(current.total) >= count && Number(current.total) <= count * 5
        ? Number(current.total)
        : 0;

    ratings[key] = { total: total + stars, count: count + 1 };
    localStorage.setItem("flashcart_ratings", JSON.stringify(ratings));
}

function saveProductReview(key, review) {
    const allReviews = loadJsonObject("flashcart_reviews");
    allReviews[key] = Array.isArray(allReviews[key]) ? allReviews[key] : [];
    allReviews[key].unshift(review);
    localStorage.setItem("flashcart_reviews", JSON.stringify(allReviews));
}

let toastTimeout;
let selectedReviewRating = 0;
let reviewsExpanded = false;

function reviewSectionMarkup() {
    return `
        <section class="reviews-section" id="reviews-section" aria-label="Customer reviews">
            <div class="reviews-summary">
                <h2>Ratings and reviews</h2>
                <div class="reviews-average">
                    <strong id="reviews-average"></strong>
                    <span class="summary-stars" id="summary-stars" aria-hidden="true"></span>
                </div>
                <p class="rating-count" id="rating-count"></p>
                <div class="rating-bars" id="rating-bars" aria-label="Review rating breakdown"></div>
                <a class="review-info-link" href="#review-list">Read customer reviews</a>

                <div class="review-write">
                    <h2>Share your thoughts</h2>
                    <p>Let other shoppers know what you think about this product.</p>
                    <button class="write-review-btn" id="write-review-btn" type="button" aria-expanded="false" aria-controls="review-form">
                        Write a review
                    </button>
                    <form class="review-form" id="review-form">
                        <label for="reviewer-name">Your name</label>
                        <input id="reviewer-name" name="name" type="text" maxlength="60" required>
                        <label for="review-title">Review title</label>
                        <input id="review-title" name="title" type="text" maxlength="100" required>
                        <label for="review-text-input">Your review</label>
                        <textarea id="review-text-input" name="text" maxlength="1200" required></textarea>
                        <div class="review-star-picker" id="review-star-picker" role="group" aria-label="Choose a rating">
                            ${[1, 2, 3, 4, 5].map((stars) => `
                                <button type="button" data-stars="${stars}" aria-label="${stars} ${stars === 1 ? "star" : "stars"}" aria-pressed="false">★</button>
                            `).join("")}
                        </div>
                        <p class="review-form-error" id="review-form-error" role="alert"></p>
                        <button class="submit-review-btn" type="submit">Submit review</button>
                    </form>
                </div>
            </div>
            <div class="top-reviews">
                <h2>Customer reviews</h2>
                <div id="review-list" aria-live="polite"></div>
                <button class="see-more-reviews" id="see-more-reviews" type="button" aria-expanded="false" hidden>See more reviews</button>
            </div>
        </section>
    `;
}

function renderProductReviews(product) {
    const reviewData = getProductReviewData(product);
    const average = reviewData.average;
    const averageElement = document.getElementById("reviews-average");
    const starsElement = document.getElementById("summary-stars");
    const ratingCountElement = document.getElementById("rating-count");
    const ratingBarsElement = document.getElementById("rating-bars");
    const reviewList = document.getElementById("review-list");
    const seeMoreButton = document.getElementById("see-more-reviews");
    const productRating = document.querySelector(".product-info .rating");

    if (averageElement) averageElement.textContent = average.toFixed(1);
    if (starsElement) starsElement.textContent = "★".repeat(Math.round(average)) + "☆".repeat(5 - Math.round(average));
    if (ratingCountElement) {
        ratingCountElement.textContent = reviewData.ratingCount
            ? `Based on ${reviewData.ratingCount} ${reviewData.ratingCount === 1 ? "rating" : "ratings"}`
            : "Store rating";
    }

    if (productRating) {
        productRating.textContent = formatRating(average);
        productRating.setAttribute("aria-label", `${average.toFixed(1)} out of 5 stars`);
    }

    if (ratingBarsElement) {
        ratingBarsElement.replaceChildren();
        for (let stars = 5; stars >= 1; stars -= 1) {
            const count = reviewData.reviews.filter((review) => Number(review.stars) === stars).length;
            const percent = reviewData.reviews.length
                ? (count / reviewData.reviews.length) * 100
                : 0;
            const row = document.createElement("div");
            row.className = "rating-bar-row";
            row.innerHTML = `
                <span>${stars} star</span>
                <div class="rating-track"><div class="rating-fill" style="width: ${percent}%"></div></div>
                <span class="rating-percent">${count}</span>
            `;
            ratingBarsElement.appendChild(row);
        }
    }

    if (reviewList) {
        if (reviewData.reviews.length === 0) {
            reviewList.innerHTML = '<div class="no-reviews">No reviews yet. Be the first to review this product.</div>';
        } else {
            const shownReviews = reviewsExpanded
                ? reviewData.reviews
                : reviewData.reviews.slice(0, 3);
            reviewList.innerHTML = shownReviews.map((review) => {
                const date = review.createdAt ? new Date(review.createdAt) : null;
                const dateText = date && !Number.isNaN(date.getTime())
                    ? date.toLocaleDateString()
                    : "Recently";
                const stars = Number(review.stars);
                return `
                    <article class="review-card">
                        <div class="reviewer">
                            <span class="review-avatar" aria-hidden="true">${escapeHtml(review.name.trim().charAt(0).toUpperCase())}</span>
                            <span class="reviewer-name">${escapeHtml(review.name)}</span>
                        </div>
                        <div class="review-title-row">
                            <span class="review-stars" aria-label="${stars} out of 5 stars">${"★".repeat(stars)}${"☆".repeat(5 - stars)}</span>
                            <strong class="review-title">${escapeHtml(review.title)}</strong>
                        </div>
                        <p class="review-meta">${escapeHtml(dateText)}</p>
                        <p class="review-text">${escapeHtml(review.text)}</p>
                    </article>
                `;
            }).join("");
        }
    }

    if (seeMoreButton) {
        seeMoreButton.hidden = reviewData.reviews.length <= 3;
        seeMoreButton.textContent = reviewsExpanded ? "Show fewer reviews" : "See more reviews";
        seeMoreButton.setAttribute("aria-expanded", String(reviewsExpanded));
    }
}

function setupProductReviews(product) {
    const section = document.getElementById("reviews-section");
    const writeButton = document.getElementById("write-review-btn");
    const form = document.getElementById("review-form");
    const picker = document.getElementById("review-star-picker");
    const errorMessage = document.getElementById("review-form-error");
    const seeMoreButton = document.getElementById("see-more-reviews");

    if (!section || !writeButton || !form || !picker || !errorMessage || !seeMoreButton) {
        console.error("Product reviews could not be initialized because required review elements are missing.");
        return;
    }

    writeButton.addEventListener("click", () => {
        const isOpen = form.classList.toggle("open");
        writeButton.setAttribute("aria-expanded", String(isOpen));
        if (isOpen) form.querySelector("#reviewer-name")?.focus();
    });

    picker.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;
        const button = event.target.closest("button[data-stars]");
        if (!button) return;

        selectedReviewRating = Number(button.dataset.stars);
        picker.querySelectorAll("button[data-stars]").forEach((starButton) => {
            const selected = Number(starButton.dataset.stars) <= selectedReviewRating;
            starButton.classList.toggle("selected", selected);
            starButton.setAttribute("aria-pressed", String(Number(starButton.dataset.stars) === selectedReviewRating));
        });
        errorMessage.textContent = "";
    });

    seeMoreButton.addEventListener("click", () => {
        reviewsExpanded = !reviewsExpanded;
        renderProductReviews(product);
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!form.reportValidity()) return;

        if (selectedReviewRating < 1 || selectedReviewRating > 5) {
            errorMessage.textContent = "Choose a star rating before submitting your review.";
            picker.querySelector("button")?.focus();
            return;
        }

        const formData = new FormData(form);
        const review = {
            name: String(formData.get("name")).trim(),
            title: String(formData.get("title")).trim(),
            text: String(formData.get("text")).trim(),
            stars: selectedReviewRating,
            createdAt: new Date().toISOString()
        };
        if (!review.name || !review.title || !review.text) {
            errorMessage.textContent = "Enter your name, a title, and your review.";
            return;
        }

        try {
            saveProductRating(productKey(product.name), review.stars);
            saveProductReview(productKey(product.name), review);
        } catch (error) {
            console.error("The product review could not be saved.", error);
            errorMessage.textContent = "Could not save your review. Please try again.";
            return;
        }

        form.reset();
        selectedReviewRating = 0;
        reviewsExpanded = false;
        picker.querySelectorAll("button[data-stars]").forEach((starButton) => {
            starButton.classList.remove("selected");
            starButton.setAttribute("aria-pressed", "false");
        });
        form.classList.remove("open");
        writeButton.setAttribute("aria-expanded", "false");
        renderProductReviews(product);
    });

    renderProductReviews(product);
}

function loadCart() {
    try {
        const savedCart = JSON.parse(localStorage.getItem("flashCartItems"));
        return Array.isArray(savedCart)
            ? savedCart.filter((item) =>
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
            }))
            : [];
    } catch {
        return [];
    }
}

function updateCartCount(cart) {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const countElement = document.getElementById("details-cart-count");
    if (countElement) {
        countElement.textContent = String(count);
        countElement.parentElement?.setAttribute("aria-label", `${count} cart items`);
    }
}

function showCartToast(message) {
    const toast = document.getElementById("cart-toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("visible");
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
        toast.classList.remove("visible");
    }, 2200);
}

function addProductToCart(product) {
    const storageKey = "flashCartItems";
    let cart = loadCart();

    const existingItem = cart.find((item) => item.name === product.name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    localStorage.setItem(storageKey, JSON.stringify(cart));
    updateCartCount(cart);
    showCartToast(`${product.name} added to cart`);

    const button = document.querySelector(".add-cart");
    if (!button) return;

    button.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> Added';
    button.classList.add("added");
    window.setTimeout(() => {
        button.innerHTML = '<i class="fa fa-cart-plus" aria-hidden="true"></i> Add to cart';
        button.classList.remove("added");
    }, 1200);
}

const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));
const product = products.find((item) => item.id === id);
const area = document.getElementById("product-area");

updateCartCount(loadCart());

if (!area) {
    console.error("Product details: product-area element is missing.");
} else if (!product) {
    area.innerHTML = `
        <div class="not-found">
            <h2>Product not found</h2>
            <p>The product link is invalid or the product is unavailable.</p>
            <a href="FlashCart.html" class="back-store">Back to store</a>
        </div>
    `;
} else {
    document.title = `${product.name} - FlashCart`;
    area.innerHTML = `
        <article class="product">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h1>${product.name}</h1>
                <p class="category">${product.category}</p>
                <p class="rating" aria-label="${product.rating} out of 5 stars">${formatRating(product.rating)}</p>
                <p class="price">₹${product.price.toLocaleString("en-IN")}</p>
                <p class="stock-label" role="status">In stock</p>
                <p class="description">${product.description}</p>
                <ul class="specs">
                    ${product.specs.map((spec) => `<li><span>${spec.label}:</span> ${spec.value}</li>`).join("")}
                </ul>
                <button type="button" class="add-cart"><i class="fa fa-cart-plus" aria-hidden="true"></i> Add to cart</button>
            </div>
        </article>
    `;

    document.querySelector(".add-cart")?.addEventListener("click", () => addProductToCart(product));
    area.insertAdjacentHTML("beforeend", reviewSectionMarkup());
    setupProductReviews(product);
}
