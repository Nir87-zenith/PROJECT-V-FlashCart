(() => {
    // Store references to the search, category, sorting, and product elements.
    const searchInput = document.getElementById("productSearch");
    const searchForm = document.querySelector(".search-bar");
    const categoryButtons = document.querySelectorAll(".category-btn");
    const noResults = document.getElementById("noResults");
    const sortSelect = document.getElementById("sort");
    const productsContainer = document.querySelector(".catalog .products");
    const productCards = productsContainer
        ? Array.from(productsContainer.querySelectorAll(".product-card"))
        : [];
    const originalProductOrder = Array.from(productCards);
    let activeCategory = "all";

    function filterProducts() {
        // Search text is lowercased so matching does not depend on letter case.
        const searchText = searchInput ? searchInput.value.trim().toLowerCase() : "";
        let hasMatches = false;

        productCards.forEach((card) => {
            const name = card.querySelector("h3")?.textContent.trim().toLowerCase() || "";
            const category = card.dataset.category || "";
            // A card is visible only when it matches both active filters.
            const matchesSearch = name.includes(searchText);
            const matchesCategory = activeCategory === "all" || category === activeCategory;
            const isVisible = matchesSearch && matchesCategory;

            card.hidden = !isVisible;
            if (isVisible) {
                hasMatches = true;
            }
        });

        if (noResults) {
            noResults.hidden = hasMatches;
        }

        document.dispatchEvent(new Event("productsfiltered"));
    }

    if (searchInput) {
        searchInput.addEventListener("input", filterProducts);
    }

    if (searchForm) {
        searchForm.addEventListener("submit", (event) => {
            event.preventDefault();
            filterProducts();
        });
    }

    categoryButtons.forEach((button) => {
        button.addEventListener("click", () => {
            activeCategory = button.dataset.category || "all";

            categoryButtons.forEach((btn) => {
                const isSelected = btn === button;
                btn.classList.toggle("active", isSelected);
                btn.setAttribute("aria-pressed", String(isSelected));
            });

            filterProducts();
        });
    });

    if (sortSelect && productsContainer) {
        sortSelect.addEventListener("change", () => {
            // Keep the original order for Featured, and make a copy for other sorting choices.
            const sortedCards = sortSelect.value === "featured"
                ? originalProductOrder
                : [...originalProductOrder].sort((first, second) => {
                    const firstPrice = Number(first.querySelector(".price")?.textContent.replace(/[^\d]/g, "")) || 0;
                    const secondPrice = Number(second.querySelector(".price")?.textContent.replace(/[^\d]/g, "")) || 0;

                    if (sortSelect.value === "price-asc") return firstPrice - secondPrice;
                    if (sortSelect.value === "price-desc") return secondPrice - firstPrice;
                    if (sortSelect.value === "rating") {
                        return Number(second.dataset.rating || 0) - Number(first.dataset.rating || 0);
                    }
                    if (sortSelect.value === "newest") {
                        return Number(second.dataset.newest || 0) - Number(first.dataset.newest || 0);
                    }
                    return 0;
                });

            sortedCards.forEach((card) => productsContainer.insertBefore(card, noResults));
            filterProducts();
        });
    }
})();