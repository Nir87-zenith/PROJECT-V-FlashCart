const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

const p = products.find(function(item){
    return item.id === id;
});

const box = document.getElementById("detail");

if(!p){
    box.innerHTML = `
        <p class="cart-empty">Product not found.</p>
        <p class="cart-empty"><a href="products.html">Back to products</a></p>
    `;
}else{
    document.title = p.name + " - FlashCart";

    let stockText = "";
    let stockClass = "";

    if(p.stock === 0){
        stockText = "Out of Stock";
        stockClass = "out";
    }else if(p.stock <= 5){
        stockText = "Only " + p.stock + " left!!!";
        stockClass = "low";
    }

    box.innerHTML = `
        <div class="detail-img">
            <img src="${p.image}" alt="${p.name}">
        </div>
        <div class="detail-info">
            <p class="detail-cat">${p.category}</p>
            <h2>${p.name}</h2>
            <p class="price">₹${p.price}</p>
            <p class="stock ${stockClass}">${stockText}</p>
            <div class="detail-actions">
                <div class="cart-ctrl" id="detail-ctrl"></div>
                <button class="review-btn" id="review-btn">★ Reviews</button>
                <button class="wish-btn" id="wish-btn" title="Add to wishlist">♡ Add To Wishlist</button>
            </div>
        </div>
    `;

    const more = document.getElementById("detail-more");

    const info = details[p.id] || {
        description: "A quality " + p.name + " from our " + p.category + " collection.",
        features: ["Category: " + p.category, "Price: ₹" + p.price]
    };

    let featureList = "";
    info.features.forEach(function(f){
        featureList += `<li>${f}</li>`;
    });

    more.innerHTML = `
        <div class="detail-block">
            <h3>Description</h3>
            <p>${info.description}</p>
        </div>
        <div class="detail-block">
            <h3>About this item</h3>
            <ul>${featureList}</ul>
        </div>
    `;
        
    let cart = JSON.parse(localStorage.getItem("cart")) || {};
    const cartBtn = document.getElementById("cart-btn");
    const ctrl = document.getElementById("detail-ctrl");

    function updateCount(){
        let total = 0;
        for(const key in cart){
            total += cart[key];
        }
        cartBtn.textContent = "Cart (" + total + ")";
    }

    function drawControl(){
        const qty = cart[p.id] || 0;

        if(qty === 0){
            ctrl.innerHTML = `<button class="add-btn" ${p.stock === 0 ? "disabled" : ""}>Add to Cart</button>`;
        }else{
            ctrl.innerHTML = `
                <div class="qty">
                    <button class="minus">-</button>
                    <span>${qty}</span>
                    <button class="plus" ${qty >= p.stock ? "disabled" : ""}>+</button>
                </div>`;
        }
    }

    ctrl.addEventListener("click", function(e){
        const cls = e.target.classList;

        if(cls.contains("add-btn")){
            cart[p.id] = 1;
        }else if(cls.contains("plus") && (cart[p.id] || 0) < p.stock){
            cart[p.id]++;
        }else if(cls.contains("minus")){
            cart[p.id]--;
            if(cart[p.id] === 0){
                delete cart[p.id];
            }
        }else{
            return;
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        drawControl();
        updateCount();
    });

    drawControl();
    updateCount();

    const reviewBtn = document.getElementById("review-btn");
    const reviewClose = document.getElementById("review-close");

    reviewBtn.addEventListener("click", function(){
        document.body.classList.toggle("reviews-open");
    });

    reviewClose.addEventListener("click", function(){
        document.body.classList.remove("reviews-open");
    });

    let reviews = JSON.parse(localStorage.getItem("reviews")) || {};
    let chosen = 0;

    function safe(text){
        const d = document.createElement("div");
        d.textContent = text;
        return d.innerHTML;
    }

    function renderReviews(){
        const list = reviews[p.id] || [];

        let sum = 0;
        list.forEach(function(r){
            sum += r.rating;
        });
        const avg = list.length ? (sum / list.length).toFixed(1) : "0.0";

        let items = "";
        list.forEach(function(r){
            items += `
                <div class="review-item">
                    <div class="review-top">
                        <strong>${safe(r.name)}</strong>
                        <span class="stars">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</span>
                    </div>
                    <p>${safe(r.text)}</p>
                </div>`;
        });

        if(items === ""){
            items = `<p class="cart-empty">No reviews yet. Be the first!</p>`;
        }

        document.getElementById("review-body").innerHTML = `
            <div class="review-summary">
                <span class="big-rating">${avg}</span>
                <span>out of 5 · ${list.length} review(s)</span>
            </div>
            <div class="review-form">
                <input type="text" id="r-name" placeholder="Your name">
                <div class="star-pick" id="star-pick">
                    <span data-v="1">★</span><span data-v="2">★</span><span data-v="3">★</span><span data-v="4">★</span><span data-v="5">★</span>
                </div>
                <textarea id="r-text" rows="3" placeholder="Write your review"></textarea>
                <button id="r-submit">Submit Review</button>
            </div>
            <div class="review-list">${items}</div>`;
    }

    renderReviews();

    function paintStars(){
        const stars = document.querySelectorAll("#star-pick span");
        stars.forEach(function(s){
            s.classList.toggle("on", Number(s.dataset.v) <= chosen);
        });
    }

    const reviewBody = document.getElementById("review-body");

    reviewBody.addEventListener("click", function(e){

        if(e.target.dataset.v){
            chosen = Number(e.target.dataset.v);
            paintStars();
        }

        if(e.target.id === "r-submit"){
            const name = document.getElementById("r-name").value.trim();
            const text = document.getElementById("r-text").value.trim();

            if(name === "" || text === "" || chosen === 0){
                alert("Please enter your name, pick a star rating and write a review.");
                return;
            }

            if(!reviews[p.id]){
                reviews[p.id] = [];
            }

            reviews[p.id].unshift({ name: name, rating: chosen, text: text });
            localStorage.setItem("reviews", JSON.stringify(reviews));

            chosen = 0;
            renderReviews();
        }
    });

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const wishBtn = document.getElementById("wish-btn");

    function drawWish(){
        const saved = wishlist.includes(p.id);
        wishBtn.textContent = saved ? "♥" : "♡";
        wishBtn.classList.toggle("on", saved);
    }

    wishBtn.addEventListener("click", function(){
        if(wishlist.includes(p.id)){
            wishlist = wishlist.filter(function(id){
                return id !== p.id;
            });
        }else{
            wishlist.push(p.id);
        }

        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        drawWish();
    });

    drawWish();
}

function renderCart(){
    const list = document.getElementById("cart-items");
    let rows = "";
    let total = 0;

    for(const key in cart){
        const item = products.find(function(x){ return x.id === Number(key); });
        const lineTotal = item.price * cart[key];
        total += lineTotal;
        rows += `<div class="cart-row"><span>${item.name} x ${cart[key]}</span><span>₹${lineTotal}</span></div>`;
    }

    if(rows === ""){
        rows = `<p class="cart-empty">Your cart is empty</p>`;
    }

    list.innerHTML = rows;
    document.getElementById("cart-total").textContent = "₹" + total;
}

const cartPanel = document.getElementById("cart-panel");

cartBtn.addEventListener("click", function(){
    cartPanel.classList.toggle("open");
});

document.getElementById("cart-close").addEventListener("click", function(){
    cartPanel.classList.remove("open");
});

function updateCount(){
    let total = 0;
    for(const key in cart){
        total += cart[key];
    }
    cartBtn.textContent = "Cart (" + total + ")";
    renderCart();
}

