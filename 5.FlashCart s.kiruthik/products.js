const CATEGORY_LABELS = {
    "electronics": "ELECTRONICS",
    "fashion": "FASHION",
    "accessories": "ACCESSORIES",
    "home-kitchen": "HOME &amp; KITCHEN",
    "footwear": "FOOTWEAR",
    "gaming": "GAMING",
    "books": "BOOKS"
};

const PRODUCTS = [
    { id: 1,  name: "Wireless Headphones", category: "electronics",  price: 1499,  oldPrice: 1999,  rating: 4.8, newest: 2,  stock: 15, image: "products/headphones.jpg",    badge: "BESTSELLER", featured: false },
    { id: 2,  name: "Smartwatch",          category: "electronics",  price: 2499,  oldPrice: 2999,  rating: 4.7, newest: 4,  stock: 6,  image: "products/smartwatch.jpg",    badge: "POPULAR",    featured: true  },
    { id: 3,  name: "Classic Sneakers",    category: "footwear",     price: 1299,  oldPrice: 1599,  rating: 4.5, newest: 8,  stock: 20, image: "products/sneakers.jpg",      badge: "NEW",        featured: false },
    { id: 4,  name: "Everyday Backpack",   category: "fashion",      price: 899,   oldPrice: 1199,  rating: 4.4, newest: 3,  stock: 4,  image: "products/backpack.jpg",      badge: "POPULAR",    featured: false },
    { id: 5,  name: "Slim Laptop",         category: "electronics",  price: 49999, oldPrice: 54999, rating: 4.9, newest: 1,  stock: 3,  image: "products/laptop.jpg",        badge: "FEATURED",   featured: true  },
    { id: 6,  name: "Gaming Controller",   category: "gaming",       price: 2999,  oldPrice: 3499,  rating: 4.6, newest: 5,  stock: 10, image: "products/controller.jpg",    badge: "GAMING",     featured: true  },
    { id: 7,  name: "Classic Wristwatch",  category: "accessories",  price: 1799,  oldPrice: 2199,  rating: 4.8, newest: 6,  stock: 9,  image: "products/watch.jpg",         badge: "CLASSIC",    featured: true  },
    { id: 8,  name: "Ceramic Coffee Mug",  category: "home-kitchen", price: 299,   oldPrice: 399,   rating: 4.5, newest: 7,  stock: 30, image: "products/mug.jpg",           badge: "VALUE PICK", featured: false },
    { id: 9,  name: "Bluetooth Speaker",   category: "electronics",  price: 1999,  oldPrice: 2299,  rating: 4.5, newest: 9,  stock: 12, image: "products/speaker.jpg",       badge: "NEW",        featured: false },
    { id: 10, name: "Running Shoes",       category: "footwear",     price: 2199,  oldPrice: 2599,  rating: 4.6, newest: 10, stock: 3,  image: "products/running-shoes.jpg", badge: "TRENDING",   featured: false },
    { id: 11, name: "Denim Jacket",        category: "fashion",      price: 1799,  oldPrice: 2099,  rating: 4.3, newest: 11, stock: 0,  image: "products/denim-jacket.jpg",  badge: "STYLE",      featured: false },
    { id: 12, name: "Non-Stick Pan",       category: "home-kitchen", price: 799,   oldPrice: 949,   rating: 4.2, newest: 12, stock: 25, image: "products/pan.jpg",           badge: "HOME PICK",  featured: false },
    { id: 13, name: "Gaming Headset",      category: "gaming",       price: 2499,  oldPrice: 2899,  rating: 4.7, newest: 13, stock: 8,  image: "products/headset.jpg",       badge: "GAMING",     featured: false },
    { id: 14, name: "Leather Wallet",      category: "accessories",  price: 599,   oldPrice: 699,   rating: 4.4, newest: 14, stock: 2,  image: "products/wallet.jpg",        badge: "GIFT IDEA",  featured: false },
    { id: 15, name: "Everyday Cookbook",   category: "books",        price: 499,   oldPrice: 579,   rating: 4.6, newest: 15, stock: 40, image: "products/cookbook.jpg",      badge: "BOOKS",      featured: false },
    { id: 16, name: "Study Planner Diary", category: "books",        price: 249,   oldPrice: 299,   rating: 4.1, newest: 16, stock: 20, image: "products/planner.jpg",       badge: "STUDY",      featured: false }
];

const PRODUCT_DETAILS = {
    1:  { description: "Over-ear wireless headphones with deep bass, clear calls and up to 30 hours of battery life. Folds flat for easy carrying." },
    2:  { description: "A smartwatch that tracks steps, heart rate and sleep, and shows your phone notifications. Water resistant, with a 7-day battery." },
    3:  { description: "Comfortable everyday sneakers with a cushioned sole and breathable upper. Goes with jeans, shorts and everything in between." },
    4:  { description: "A roomy backpack with a padded laptop pocket, water-resistant fabric and strong zips. Made for college and daily travel." },
    5:  { description: "A thin and light laptop with a fast processor, bright display and all-day battery. Great for study, work and entertainment." },
    6:  { description: "A wireless gaming controller with a comfortable grip, responsive buttons and a long-lasting rechargeable battery." },
    7:  { description: "A classic analogue wristwatch with a clean dial and a durable strap. A smart choice for office and special occasions." },
    8:  { description: "A sturdy ceramic mug that holds 350 ml, keeps drinks warm for longer and is dishwasher safe." },
    9:  { description: "A compact Bluetooth speaker with strong sound, 12 hours of playtime and a splash-proof body." },
    10: { description: "Lightweight running shoes with a springy sole and breathable mesh to keep your feet cool on long runs." },
    11: { description: "A classic denim jacket with a relaxed fit and soft, washed fabric. Easy to layer in any season." },
    12: { description: "A non-stick frying pan with an even-heating base and a cool-touch handle. Needs very little oil." },
    13: { description: "A gaming headset with a clear microphone, soft ear cushions and surround-style sound for long sessions." },
    14: { description: "A slim leather wallet with card slots and a note compartment. A great gift idea." },
    15: { description: "A cookbook of simple, healthy everyday meals with clear steps and ingredient lists for beginners." },
    16: { description: "A study planner diary with daily, weekly and monthly pages to organise classes, deadlines and goals." }
};

PRODUCTS.forEach(function (product) {
    Object.assign(product, PRODUCT_DETAILS[product.id] || {});
});
