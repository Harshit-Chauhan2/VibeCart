require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");

const products = [
  {
    name: "Classic Everyday Watch",
    category: "Accessories",
    price: 2499,
    oldPrice: 3299,
    rating: 4.8,
    description: "A stylish everyday watch with a premium minimalist design.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    badge: "BESTSELLER",
    stock: 15,
  },
  {
    name: "Premium Leather Bag",
    category: "Fashion",
    price: 1899,
    oldPrice: 2499,
    rating: 4.6,
    description: "A versatile leather bag for everyday use.",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa",
    badge: "POPULAR",
    stock: 12,
  },
  {
    name: "Wireless Headphones",
    category: "Electronics",
    price: 3499,
    oldPrice: 4299,
    rating: 4.9,
    description: "Enjoy an immersive audio experience with wireless headphones.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    badge: "TRENDING",
    stock: 20,
  },
  {
    name: "Minimal Sneakers",
    category: "Fashion",
    price: 2799,
    oldPrice: 3499,
    rating: 4.7,
    description: "Comfortable sneakers with a clean modern design.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    badge: "NEW",
    stock: 10,
  },
  {
    name: "Modern Sunglasses",
    category: "Accessories",
    price: 1299,
    oldPrice: 1799,
    rating: 4.5,
    description: "Modern sunglasses for a stylish everyday look.",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
    badge: "SALE",
    stock: 18,
  },
  {
    name: "Smart Speaker",
    category: "Electronics",
    price: 2199,
    oldPrice: 2999,
    rating: 4.6,
    description: "A compact speaker for your everyday entertainment.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1",
    badge: "POPULAR",
    stock: 8,
  },
  {
    name: "Premium Chair",
    category: "Home & Living",
    price: 4999,
    oldPrice: 5999,
    rating: 4.8,
    description: "A modern chair designed for comfort and elegance.",
    image: "https://images.unsplash.com/photo-1503602642458-232111445657",
    badge: "FEATURED",
    stock: 5,
  },
  {
    name: "Minimal Table Lamp",
    category: "Home & Living",
    price: 1599,
    oldPrice: 1999,
    rating: 4.4,
    description: "A beautiful minimalist lamp for your living space.",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c",
    badge: "NEW",
    stock: 14,
  },
];

const seedProducts = async () => {
  try {
    await connectDB();

    for (const product of products) {
      await Product.updateOne(
        { name: product.name },
        { $set: product },
        { upsert: true }
      );
    }

    console.log("8 VibeCart demo products added successfully!");
  } catch (error) {
    console.error("Seeding Error:", error.message);
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
};

seedProducts();