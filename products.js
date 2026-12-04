const params=new URLSearchParams(window.location.search);
const selected=params.get("category") || "All";

const bar=document.getElementById("category-bar");
categories.forEach(function(c){
    bar.innerHTML += `<a href="products.html?category=${c}" class="chip ${c===selected ? "active" : ""}">${c}</a>`;
});

const visible=selected==="All" ? products : products.filter(function(p) { return p.category===selected;});

const grid=document.getElementById("product-grid");
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

visible.forEach(function(p){
    let stockText = "";
    let stockClass = "";

    if(p.stock===0){
        stockText="Out of Stock";
        stockClass="out";
    }
    else if(p.stock<=5){
        stockText="Only "+p.stock+" left!!!";
        stockClass="low";
    }
    const saved = wishlist.includes(p.id);

    grid.innerHTML +=`
        <div class="card">
            <button class="card-heart ${saved ? "on" : ""}" data-id="${p.id}" title="Add to wishlist">${saved ? "♥" : "♡"}</button>
            <div class="card-img"><a href="product.html?id=${p.id}"><img src="${p.image}" alt="${p.name}"></a></div>
            <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
            <p class="price">₹${p.price}</p>
            <p class="stock ${stockClass}">${stockText}</p>
            <div class="cart-ctrl" id="ctrl-${p.id}"><button class="add-btn" data-id="${p.id}" ${p.stock===0 ? "disabled":""}>Add to Cart</button></div>
        </div>
    `;
});


let cart=JSON.parse(localStorage.getItem("cart")) || {};

const cartBtn=document.getElementById("cart-btn");

function updateCartButton(){
    let total=0;
    for(const id in cart){
        total+=cart[id];
    }
    cartBtn.textContent="Cart ("+total+")";
    localStorage.setItem("cart",JSON.stringify(cart));
    renderCart();
}

function renderCart(){
    const list = document.getElementById("cart-items");
    let multiplication = "";
    let total = 0;

    for(const id in cart){
        const p = products.find(function(item){ return item.id === Number(id); });
        const lineTotal = p.price * cart[id];
        total += lineTotal;
        multiplication += `<div class="cart-row"><span>${p.name} x ${cart[id]}</span><span>₹${lineTotal}</span></div>`;
    }

    if(multiplication=== ""){
        multiplication = `<p class="cart-empty">Your cart is empty</p>`;
    }

    list.innerHTML = multiplication;
    document.getElementById("cart-total").textContent = "₹" + total;
}

function drawControl(id){
    const p=products.find(function(item){return item.id===id;});
    const box=document.getElementById("ctrl-"+id);
    if(!box){ return; }
    const qty=cart[id] || 0;

    if(qty===0){
        box.innerHTML='<button class="add-btn" data-id="'+id+'" '+ (p.stock===0 ? 'disabled' : '') +'>Add to Cart</button>';
    }else{
        box.innerHTML=`
            <div class="qty">
                <button class="minus" data-id="${id}">-</button>
                <span>${qty}</span>
                <button class="plus" data-id="${id}" ${qty>=p.stock ? "disabled" : ""}>+</button>
            </div>`;
    }
}

grid.addEventListener("click",function(e){
    const id=Number(e.target.dataset.id);
    const p=products.find(function(item){return item.id===id;});
    const cls=e.target.classList;

    if(cls.contains("add-btn")){
        cart[id]=1;
    }else if(cls.contains("plus")&&(cart[id] || 0)<p.stock){
        cart[id]++;
    }else if(cls.contains("minus")){
        cart[id]--;
        if(cart[id]===0){
            delete cart[id];
        }
    }else{
        return;
    }

    drawControl(id);
    updateCartButton();
});

const cartPanel=document.getElementById("cart-panel");

cartBtn.addEventListener("click",function(){
    cartPanel.classList.toggle("open");
});

document.getElementById("cart-close").addEventListener("click",function(){
    cartPanel.classList.remove("open");
});

for(const id in cart){
    drawControl(Number(id));
}
updateCartButton();

grid.addEventListener("click", function(e){
    if(!e.target.classList.contains("card-heart")){
        return;
    }

    const id = Number(e.target.dataset.id);

    if(wishlist.includes(id)){
        wishlist = wishlist.filter(function(x){
            return x !== id;
        });
    }else{
        wishlist.push(id);
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    const saved = wishlist.includes(id);
    e.target.textContent = saved ? "♥" : "♡";
    e.target.classList.toggle("on", saved);
});