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
            <button ${p.stock === 0 ? "disabled" : ""}>Add to Cart</button>
        </div>
    `;
}