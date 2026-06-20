const http = require("http");
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());

// ── Products Data ────────────────────────────────────────────────
const products = [
  { id: 1,  name: "Red Apples",       category: "Fruits",     price: 120, offerPrice: 99,  inStock: true,  description: "Fresh crispy red apples",      image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400" },
  { id: 2,  name: "Bananas",          category: "Fruits",     price: 60,  offerPrice: 49,  inStock: true,  description: "Ripe sweet bananas",           image: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400" },
  { id: 3,  name: "Oranges",          category: "Fruits",     price: 90,  offerPrice: 75,  inStock: true,  description: "Juicy fresh oranges",          image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=400" },
  { id: 4,  name: "Carrots",          category: "Vegetables", price: 50,  offerPrice: 40,  inStock: true,  description: "Organic fresh carrots",        image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400" },
  { id: 5,  name: "Tomatoes",         category: "Vegetables", price: 40,  offerPrice: 35,  inStock: true,  description: "Ripe red tomatoes",            image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400" },
  { id: 6,  name: "Spinach",          category: "Vegetables", price: 35,  offerPrice: 30,  inStock: true,  description: "Fresh baby spinach",           image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400" },
  { id: 7,  name: "Full Cream Milk",  category: "Dairy",      price: 80,  offerPrice: 75,  inStock: true,  description: "Fresh full cream milk 1L",     image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400" },
  { id: 8,  name: "Cheddar Cheese",   category: "Dairy",      price: 250, offerPrice: 220, inStock: true,  description: "Aged cheddar cheese 200g",     image: "https://images.unsplash.com/photo-1618164435735-413d3b066c9a?w=400" },
  { id: 9,  name: "Eggs (12 pack)",   category: "Dairy",      price: 95,  offerPrice: 85,  inStock: true,  description: "Farm fresh eggs pack of 12",   image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400" },
  { id: 10, name: "Brown Bread",      category: "Bakery",     price: 45,  offerPrice: 40,  inStock: true,  description: "Whole wheat brown bread loaf", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400" },
  { id: 11, name: "Croissant",        category: "Bakery",     price: 35,  offerPrice: 30,  inStock: false, description: "Buttery flaky croissant",      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400" },
  { id: 12, name: "Orange Juice",     category: "Beverages",  price: 110, offerPrice: 95,  inStock: true,  description: "Fresh orange juice 500ml",     image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400" },
  { id: 13, name: "Sparkling Water",  category: "Beverages",  price: 55,  offerPrice: 50,  inStock: true,  description: "Natural sparkling water 1L",   image: "https://images.unsplash.com/photo-1564419320408-38bbcabe0231?w=400" },
  { id: 14, name: "Butter",           category: "Dairy",      price: 70,  offerPrice: 65,  inStock: true,  description: "Creamy salted butter 100g",    image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400" },
  { id: 15, name: "Potato",           category: "Vegetables", price: 30,  offerPrice: 25,  inStock: true,  description: "Fresh potatoes 1kg",           image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400" },
];

// ── Orders stored in memory ──────────────────────────────────────
const orders = [];
let nextOrderId = 1;

// ── Routes ───────────────────────────────────────────────────────

// Get all products
app.get("/api/products", function (req, res) {
  res.json(products);
});

// Get all categories
app.get("/api/categories", function (req, res) {
  var categories = ["All"];
  products.forEach(function (p) {
    if (categories.indexOf(p.category) === -1) {
      categories.push(p.category);
    }
  });
  res.json(categories);
});

// Place a new order
app.post("/api/orders", function (req, res) {
  var name          = req.body.name;
  var phone         = req.body.phone;
  var address       = req.body.address;
  var paymentMethod = req.body.paymentMethod;
  var items         = req.body.items;
  var total         = req.body.total;

  // Simple validation
  if (!name || !phone || !address || !items || items.length === 0) {
    res.status(400).json({ message: "All fields are required" });
    return;
  }

  // Create new order
  var order = {
    id: nextOrderId,
    name: name,
    phone: phone,
    address: address,
    paymentMethod: paymentMethod || "COD",
    items: items,
    total: total,
    status: "Order Placed",
    createdAt: new Date().toISOString(),
  };

  nextOrderId = nextOrderId + 1;
  orders.push(order);

  res.status(201).json({ message: "Order placed successfully!", order: order });
});

// Get all orders
app.get("/api/orders", function (req, res) {
  var reversed = orders.slice().reverse();
  res.json(reversed);
});

// ── Create server using Node.js http module ──────────────────────
// Express app is passed into http.createServer
const server = http.createServer(app);

server.listen(PORT, function () {
  console.log("Urban Basket server running on http://localhost:" + PORT);
});
