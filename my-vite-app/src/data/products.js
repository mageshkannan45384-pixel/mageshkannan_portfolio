// src/data/products.js

/**
 * NOTE ON IMAGE URLS:
 * In a real application, these URLs would point to your hosted images.
 * For this demo, we use placeholder paths.
 * You would need to create an 'images' folder in your 'public' directory
 * and place placeholder images (e.g., gamepad.jpg, coat.jpg) there.
 */
// import Gamepad from './images/gamepad_red.png'
// --- Flash Sales Products (Typically discounted) ---
export const flashSaleProducts = [
    {
        id: 1,
        name: "Havit HV-G92 Gamepad",
        price: 160,
        rating: 4.5,
        reviews: 88,
        imageUrl: "/images/gamepad_red.png",
        discount: 40,
        isNew: false,
    },
    {
        id: 2,
        name: "AK-900 Wired Keyboard",
        price: 1160,
        rating: 4.0,
        reviews: 75,
        imageUrl: "/images/keyboard_black.png",
        discount: 35,
        isNew: false,
    },
    {
        id: 3,
        name: "RGB Liquid Cooler",
        price: 170,
        rating: 5,
        reviews: 120,
        imageUrl: "/images/cooler.png",
        discount: 30,
        isNew: true,
    },
    {
        id: 4,
        name: "S-Series Comfort Chair",
        price: 375,
        rating: 3.5,
        reviews: 99,
        imageUrl: "/images/chair.png",
        discount: 25,
        isNew: false,
    },
];

// --- Best Selling Products (No active discount, high rating) ---
export const bestSellingProducts = [
    {
        id: 10,
        name: "The North Coat",
        price: 360,
        rating: 4.9,
        reviews: 65,
        imageUrl: "/images/coat.png",
        discount: 0,
        isNew: true,
    },
    {
        id: 11,
        name: "Gucci Duffle Bag",
        price: 1160,
        rating: 4.5,
        reviews: 120,
        imageUrl: "/images/duffle_bag.png",
        discount: 0,
        isNew: false,
    },
    {
        id: 12,
        name: "Canon DSLR Camera",
        price: 980,
        rating: 4.0,
        reviews: 200,
        imageUrl: "/images/camera.png",
        discount: 0,
        isNew: false,
    },
    {
        id: 13,
        name: "Dog Food/Treats",
        price: 500,
        rating: 5,
        reviews: 15,
        imageUrl: "/images/dog_food.png",
        discount: 0,
        isNew: false,
    },
];

// --- Explore Our Products (A larger mix of discounted and non-discounted items) ---
export const exploreProducts = [
    {
        id: 20,
        name: "Breed Dry Dog Food",
        price: 100,
        rating: 5,
        reviews: 35,
        imageUrl: "/images/dry_food.jpg",
        discount: 0,
        isNew: false,
    },
    {
        id: 21,
        name: "Small Camera",
        price: 700,
        rating: 4.5,
        reviews: 20,
        imageUrl: "/images/small_camera.png",
        discount: 10,
        isNew: false,
    },
    {
        id: 22,
        name: "Tablet Pro",
        price: 1500,
        rating: 4.2,
        reviews: 10,
        imageUrl: "/images/tablet.jpg",
        discount: 0,
        isNew: false,
    },
    {
        id: 23,
        name: "Perfume Set",
        price: 120,
        rating: 4.8,
        reviews: 90,
        imageUrl: "/images/perfume_set.jpg",
        discount: 0,
        isNew: true,
    },
    {
        id: 24,
        name: "Car with Lights",
        price: 800,
        rating: 4.9,
        reviews: 250,
        imageUrl: "/images/car.png",
        discount: 0,
        isNew: false,
    },
    {
        id: 25,
        name: "Leather Sneaker",
        price: 140,
        rating: 4.5,
        reviews: 180,
        imageUrl: "/images/sneaker.png",
        discount: 0,
        isNew: false,
    },
    {
        id: 26,
        name: "Gaming Controller",
        price: 60,
        rating: 4.0,
        reviews: 110,
        imageUrl: "/images/controller.jpg",
        discount: 15,
        isNew: false,
    },
    {
        id: 27,
        name: "Winter Jacket",
        price: 250,
        rating: 5.0,
        reviews: 45,
        imageUrl: "/images/jacket.jpg",
        discount: 0,
        isNew: true,
    },
];