(() => {
    const STORAGE_KEY = "flashcart_ratings";
    const productCards = document.querySelectorAll(
        ".catalog .product-card, .recommendations .product-card"
    );
    let ratings = {};

    try {
        const savedRatings = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (savedRatings && typeof savedRatings === "object" && !Array.isArray(savedRatings)) {
            ratings = savedRatings;
        }
    } catch (error) {
        console.error("Ratings could not be loaded from local storage.", error);
    }

    function productKey(name) {
        return name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    }

    function getRatingData(key) {
        const saved = ratings[key];
        if (
            saved &&
            Number.isFinite(Number(saved.total)) &&
            Number.isInteger(Number(saved.count)) &&
            Number(saved.count) > 0
        ) {
            return { total: Number(saved.total), count: Number(saved.count) };
        }

        return { total: 0, count: 0 };
    }

    function renderRating(card, key, initialRating) {
        const ratingBox = card.querySelector(".rating-box");
        const ratingData = getRatingData(key);
        const average = ratingData.count > 0
            ? ratingData.total / ratingData.count
            : initialRating;
        const filledStars = Math.round(average);

        const stars = ratingBox.querySelector(".rating-stars");
        stars.setAttribute("role", "img");
        stars.setAttribute("aria-label", `${average.toFixed(1)} out of 5 stars`);
        stars.innerHTML = `<span class="filled">${"★".repeat(filledStars)}</span><span>${"☆".repeat(5 - filledStars)}</span>`;

        const ratingText = ratingBox.querySelector(".rating-text");
        ratingText.textContent = ratingData.count > 0
            ? `${average.toFixed(1)} / 5 (${ratingData.count} ${ratingData.count === 1 ? "rating" : "ratings"})`
            : `${average.toFixed(1)} / 5 (store rating)`;
        if (ratingData.count > 0) {
            card.dataset.rating = String(average);
        }
    }

    productCards.forEach((card) => {
        const name = card.querySelector("h3")?.textContent.trim();
        const price = card.querySelector(".price");
        if (!name || !price) return;

        const initialRating = Number(card.dataset.rating);
        if (!Number.isFinite(initialRating) || initialRating < 0 || initialRating > 5) return;

        const ratingBox = document.createElement("div");
        ratingBox.className = "rating-box";
        ratingBox.innerHTML = '<div class="rating-stars"></div><div class="rating-text"></div>';
        price.insertAdjacentElement("afterend", ratingBox);

        renderRating(card, productKey(name), initialRating);
    });
})();
