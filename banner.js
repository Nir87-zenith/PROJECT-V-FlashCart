const bannerSlides = [
    { id: 2,  tag: "TOP PICK",      text: "Track your day in style." },
    { id: 6,  tag: "NEW ARRIVAL",   text: "Rich sound, all-day comfort." },
    { id: 12, tag: "TRENDING",      text: "A bold look for every occasion." },
    { id: 14, tag: "LIMITED STOCK", text: "Fresh coffee, ready when you are." },
    { id: 20, tag: "FITNESS PICK",  text: "Build strength right at home." }
];

const bannerBox = document.getElementById("banner");
const bannerTrack = document.getElementById("banner-track");
const bannerDots = document.getElementById("banner-dots");

let bannerHtml = "";
let dotsHtml = "";

bannerSlides.forEach(function(s, i){
    const p = products.find(function(item){
        return item.id === s.id;
    });

    bannerHtml += `
        <div class="banner-slide">
            <div class="banner-text">
                <span class="banner-tag">${s.tag}</span>
                <h2>${p.name}</h2>
                <p>${s.text}</p>
                <p class="banner-price">₹${p.price}</p>
                <a class="banner-cta" href="product.html?id=${p.id}">View Product</a>
            </div>
            <div class="banner-img">
                <img src="${p.image}" alt="${p.name}">
            </div>
        </div>`;

    dotsHtml += `<span class="banner-dot" data-i="${i}"></span>`;
});

bannerTrack.innerHTML = bannerHtml;
bannerDots.innerHTML = dotsHtml;

let bannerIndex = 0;
let bannerTimer;

function showSlide(i){
    bannerIndex = i;
    bannerTrack.style.transform = "translateX(-" + (i * 100) + "%)";

    document.querySelectorAll(".banner-dot").forEach(function(d, n){
        d.classList.toggle("on", n === i);
    });
}

function nextSlide(){
    showSlide((bannerIndex + 1) % bannerSlides.length);
}

function startAuto(){
    bannerTimer = setInterval(nextSlide, 4000);
}

function stopAuto(){
    clearInterval(bannerTimer);
}

bannerBox.addEventListener("mouseenter", stopAuto);
bannerBox.addEventListener("mouseleave", startAuto);

bannerDots.addEventListener("click", function(e){
    if(e.target.dataset.i){
        showSlide(Number(e.target.dataset.i));
    }
});

showSlide(0);
startAuto();