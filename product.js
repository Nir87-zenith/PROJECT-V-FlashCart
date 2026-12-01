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
            <div class="cart-ctrl" id="detail-ctrl"></div>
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
}