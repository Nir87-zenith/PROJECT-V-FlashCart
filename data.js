const products=[
{ id: 1, category: "Electronics", name: "Wireless Earbuds", price: 1499, stock: 12, image: "Images/products/earbuds.png" },
    { id: 2, category: "Electronics", name: "Smart Watch", price: 2999, stock: 3, image: "Images/products/smartwatch.png" },
    { id: 3, category: "Electronics", name: "Bluetooth Speaker", price: 1799, stock: 9, image: "Images/products/speaker.png" },
    { id: 4, category: "Electronics", name: "Power Bank", price: 999, stock: 20, image: "Images/products/powerbank.png" },
    { id: 5, category: "Electronics", name: "Gaming Mouse", price: 899, stock: 0, image: "Images/products/mouse.png" },
    { id: 6, category: "Electronics", name: "Headphones", price: 3499, stock: 6, image: "Images/products/headphones.png" },
    { id: 7, category: "Fashion", name: "Sneakers", price: 2199, stock: 0, image: "Images/products/sneakers.png" },
    { id: 8, category: "Fashion", name: "Backpack", price: 1299, stock: 8, image: "Images/products/backpack.png" },
    { id: 9, category: "Fashion", name: "Sunglasses", price: 799, stock: 5, image: "Images/products/sunglasses.png" },
    { id: 10, category: "Fashion", name: "Denim Jacket", price: 2499, stock: 4, image: "Images/products/jacket.png" },
    { id: 11, category: "Fashion", name: "Cap", price: 399, stock: 25, image: "Images/products/cap.png" },
    { id: 12, category: "Fashion", name: "Wrist Watch", price: 1999, stock: 7, image: "Images/products/wristwatch.png" },
    { id: 13, category: "Home", name: "Table Lamp", price: 1199, stock: 7, image: "Images/products/lamp.png" },
    { id: 14, category: "Home", name: "Coffee Maker", price: 3499, stock: 2, image: "Images/products/coffeemaker.png" },
    { id: 15, category: "Home", name: "Wall Clock", price: 899, stock: 6, image: "Images/products/clock.png" },
    { id: 16, category: "Home", name: "Cushion Set", price: 699, stock: 14, image: "Images/products/cushion.png" },
    { id: 17, category: "Home", name: "Plant Pot", price: 349, stock: 18, image: "Images/products/plantpot.png" },
    { id: 18, category: "Home", name: "Water Bottle", price: 499, stock: 30, image: "Images/products/bottle.png" },
    { id: 19, category: "Sports", name: "Yoga Mat", price: 699, stock: 15, image: "Images/products/yogamat.png" },
    { id: 20, category: "Sports", name: "Dumbbells", price: 1599, stock: 6, image: "Images/products/dumbbells.png" },
    { id: 21, category: "Sports", name: "Football", price: 799, stock: 11, image: "Images/products/football.png" },
    { id: 22, category: "Sports", name: "Cricket Bat", price: 2299, stock: 3, image: "Images/products/bat.png" },
    { id: 23, category: "Sports", name: "Badminton Racket", price: 1299, stock: 8, image: "Images/products/racket.png" },
    { id: 24, category: "Sports", name: "Skipping Rope", price: 249, stock: 40, image: "Images/products/rope.png" }
];

const categories=["All","Electronics","Fashion","Home","Sports"];

const details = {
    1: {
        description: "Compact wireless earbuds with a charging case, made for calls, music and daily commutes.",
        features: ["True wireless design", "Comes with a pocket-sized charging case", "Great for travel and workouts"]
    },
    2: {
        description: "A stylish smart watch that keeps time, tracks your day and looks good with any outfit.",
        features: ["Round display with a clean watch face", "Comfortable silicone strap", "Fitness and heart rate tracking"]
    },
    3: {
        description: "A portable Bluetooth speaker with strong sound, perfect for parties and outdoor trips.",
        features: ["Wireless Bluetooth connection", "Rugged, splash-friendly body", "Easy to carry anywhere"]
    },
    4: {
        description: "A high-capacity power bank to keep your phone and gadgets charged on the go.",
        features: ["Built-in digital battery display", "Multiple output ports", "Slim and travel friendly"]
    },
    5: {
        description: "A precision gaming mouse built for fast, accurate control during long gaming sessions.",
        features: ["Ergonomic shape", "Programmable side buttons", "Smooth, responsive tracking"]
    },
    6: {
        description: "Over-ear headphones with soft cushions and rich sound for music, movies and calls.",
        features: ["Padded ear cushions for comfort", "Deep, balanced sound", "Sturdy, travel-friendly build"]
    },
    7: {
        description: "High-top sneakers with a clean look that goes well with jeans, shorts and everything in between.",
        features: ["Cushioned sole for all-day comfort", "Lace-up fit", "Easy to style casually"]
    },
    8: {
        description: "A roomy canvas backpack with leather straps, made for college, travel and weekend trips.",
        features: ["Multiple pockets for easy organizing", "Strong buckles and straps", "Vintage canvas look"]
    },
    9: {
        description: "Lightweight sunglasses with a slim metal frame that cut glare on bright days.",
        features: ["Slim metal frame", "Tinted lenses", "Light enough to wear all day"]
    },
    10: {
        description: "A classic blue denim jacket that works as a layer in any season.",
        features: ["Button-up front", "Chest and side pockets", "Easy to pair with tees and shirts"]
    },
    11: {
        description: "A washed, vintage-style cap that adds a casual touch to any outfit.",
        features: ["Distressed vintage look", "Curved brim", "Comfortable everyday wear"]
    },
    12: {
        description: "A bold wrist watch with a blue dial and leather strap, made for both work and parties.",
        features: ["Chronograph-style blue dial", "Leather strap", "Eye-catching dress watch design"]
    },
    13: {
        description: "A classic table lamp with a warm shade that gives any room a cozy glow.",
        features: ["Warm, soft lighting", "Wooden-style base", "Perfect for bedside or desk"]
    },
    14: {
        description: "A drip coffee maker that brews fresh coffee at home, ready when you are.",
        features: ["Glass carafe included", "Simple controls", "Great for mornings and guests"]
    },
    15: {
        description: "A round wall clock with Roman numerals and a vintage frame for living rooms and offices.",
        features: ["Roman numeral dial", "Classic round frame", "Easy to hang on any wall"]
    },
    16: {
        description: "A set of soft, colorful cushions to make your sofa or bed feel comfortable and bright.",
        features: ["Soft and comfortable", "Mix of colors and patterns", "Great for sofas and beds"]
    },
    17: {
        description: "A small ceramic plant pot that adds a fresh, green touch to desks and shelves.",
        features: ["Compact size", "Clean white ceramic look", "Fits desks, shelves and window sills"]
    },
    18: {
        description: "A sleek insulated water bottle to keep you hydrated at college, work or the gym.",
        features: ["Slim, easy-to-carry design", "Carry loop on the cap", "Reusable and eco-friendly"]
    },
    19: {
        description: "A thick, soft yoga mat that gives cushioning and grip for yoga, stretching and floor workouts.",
        features: ["Extra cushioning", "Non-slip feel", "Rolls up for easy carrying"]
    },
    20: {
        description: "A pair of dumbbells for strength training and home workouts.",
        features: ["Solid metal build", "Comfortable grip", "Good for arms, shoulders and chest"]
    },
    21: {
        description: "A classic football built for casual games, practice and weekend matches with friends.",
        features: ["Durable panel design", "Good bounce and grip", "Suitable for practice and play"]
    },
    22: {
        description: "A cricket bat made for strong shots, whether it's gully cricket or net practice.",
        features: ["Balanced weight", "Comfortable handle", "Built for power hitting"]
    },
    23: {
        description: "A lightweight badminton racket for fast rallies and quick reactions.",
        features: ["Lightweight frame", "Strung and ready to play", "Good for beginners and club players"]
    },
    24: {
        description: "A skipping rope with comfortable handles for cardio, warm-ups and fitness routines.",
        features: ["Comfortable metal handles", "Smooth swing", "Easy to carry in a bag"]
    }
};