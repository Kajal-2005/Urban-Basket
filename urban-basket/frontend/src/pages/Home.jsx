import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:4000";

function Home({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const navigate = useNavigate();

  // Fetch categories from backend
  useEffect(function () {
    fetch(API + "/api/categories")
      .then(function (res) { return res.json(); })
      .then(function (data) { setCategories(data); });
  }, []);

  // Fetch products from backend
  useEffect(function () {
    fetch(API + "/api/products")
      .then(function (res) { return res.json(); })
      .then(function (data) { setProducts(data); });
  }, []);

  // Filter products by selected category
  var filtered = products;
  if (activeCategory !== "All") {
    filtered = products.filter(function (p) {
      return p.category === activeCategory;
    });
  }

  return (
    <div>
      {/* Hero Banner */}
      <div className="hero">
        <h1>🧺 Fresh Groceries at Your Door</h1>
        <p>Fruits, Veggies, Dairy and more — delivered fast.</p>
        <button className="hero-btn" onClick={function () { navigate("/cart"); }}>
          Go to Cart
        </button>
      </div>

      {/* Products Section */}
      <div className="section">
        <h2 className="section-title">Our Products</h2>

        {/* Category Buttons */}
        <div className="categories">
          {categories.map(function (cat) {
            return (
              <button
                key={cat}
                className={activeCategory === cat ? "cat-btn active" : "cat-btn"}
                onClick={function () { setActiveCategory(cat); }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Product Cards */}
        <div className="product-grid">
          {filtered.map(function (product) {
            return (
              <div key={product.id} className="product-card">
                <img src={product.image} alt={product.name} />
                <div className="card-body">
                  <h3>{product.name}</h3>
                  <p className="desc">{product.description}</p>
                  <div className="price-row">
                    <span className="offer">₹{product.offerPrice}</span>
                    <span className="original">₹{product.price}</span>
                  </div>
                  {product.inStock === false && <p className="oos">Out of Stock</p>}
                  <button
                    className="add-btn"
                    disabled={!product.inStock}
                    onClick={function () { addToCart(product); }}
                  >
                    {product.inStock ? "Add to Cart" : "Unavailable"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Home;
