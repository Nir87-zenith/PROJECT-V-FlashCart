let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || {};

const grid = document.getElementById("wish-grid");
const cartBtn = document.getElementById("cart-btn");

function updateCount(){
    let total = 0;
    for(const key in cart){
        total += cart[key];
    }
    cartBtn.textContent = "Cart (" + total + ")";
}

function drawWishlist(){
    if(wishlist.length === 0){
        grid.innerHTML = `<p class="cart-empty">Your wishlist is empty. <a href="products.html">Browse products</a></p>`;
        return;
    }

    let html = "";

    wishlist.forEach(function(id){
        const p = products.find(function(item){
            return item.id === id;
        });

        if(!p){ return; }

        html += `
            <div class="card">
                <div class="card-img"><a href="product.html?id=${p.id}"><img src="${p.image}" alt="${p.name}"></a></div>
                <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
                <p class="price">₹${p.price}</p>
                <p class="stock out">${p.stock === 0 ? "Out of Stock" : ""}</p>
                <div class="wish-actions">
                    <button class="add-btn" data-id="${p.id}" ${p.stock === 0 ? "disabled" : ""}>Add to Cart</button>
                    <button class="remove-btn" data-id="${p.id}">Remove</button>
                </div>
            </div>`;
    });

    grid.innerHTML = html;
}

grid.addEventListener("click", function(e){
    const id = Number(e.target.dataset.id);
    const cls = e.target.classList;

    if(cls.contains("remove-btn")){
        wishlist = wishlist.filter(function(x){
            return x !== id;
        });
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        drawWishlist();
    }

    if(cls.contains("add-btn")){
        const p = products.find(function(item){
            return item.id === id;
        });
        const button = e.target;

        if((cart[id] || 0) < p.stock){
            cart[id] = (cart[id] || 0) + 1;
            localStorage.setItem("cart", JSON.stringify(cart));
            updateCount();
            button.textContent = "Added ✓";
        }else{
            button.textContent = "Max in cart";
        }

        setTimeout(function(){
            button.textContent = "Add to Cart";
        }, 1200);
    }
});

drawWishlist();
updateCount();