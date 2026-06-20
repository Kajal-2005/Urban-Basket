import React, { useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";

export default function App() {
  const [cart, setCart] = useState([]);

  // Add item or increase qty
  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  // +1 or -1 quantity
  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="nav-logo">
          Urban<span>Basket</span> 🧺
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/orders">My Orders</Link></li>
        </ul>
        <Link to="/cart">
          <button className="nav-cart-btn">
            🛒 Cart {totalItems > 0 && `(${totalItems})`}
          </button>
        </Link>
      </nav>

      <Routes>
        <Route path="/"        element={<Home addToCart={addToCart} />} />
        <Route path="/cart"    element={<Cart cart={cart} updateQty={updateQty} />} />
        <Route path="/checkout" element={<Checkout cart={cart} clearCart={clearCart} />} />
        <Route path="/orders"  element={<Orders />} />
      </Routes>

      <footer className="footer">
        © 2025 <span>UrbanBasket</span> — Fresh groceries, delivered fast.
      </footer>
    </>
  );
}
