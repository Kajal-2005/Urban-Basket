import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Cart({ cart, updateQty }) {
  const navigate = useNavigate();

  // Calculate totals
  var subtotal = 0;
  cart.forEach(function (item) {
    subtotal = subtotal + item.offerPrice * item.qty;
  });
  var delivery = subtotal > 0 ? 40 : 0;
  var total = subtotal + delivery;

  // Empty cart message
  if (cart.length === 0) {
    return (
      <div className="page">
        <h2>Your Cart</h2>
        <p className="empty-msg">
          Cart is empty. <Link to="/">Shop now →</Link>
        </p>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Your Cart</h2>

      {/* Cart Items */}
      {cart.map(function (item) {
        return (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="cart-info">
              <h4>{item.name}</h4>
              <p>₹{item.offerPrice} × {item.qty} = ₹{item.offerPrice * item.qty}</p>
            </div>
            {/* Quantity Controls */}
            <div className="qty-box">
              <button onClick={function () { updateQty(item.id, -1); }}>−</button>
              <span>{item.qty}</span>
              <button onClick={function () { updateQty(item.id, +1); }}>+</button>
            </div>
            {/* Remove Item */}
            <button className="remove-btn" onClick={function () { updateQty(item.id, -item.qty); }}>
              🗑
            </button>
          </div>
        );
      })}

      {/* Order Summary */}
      <div className="summary-box">
        <h3>Order Summary</h3>
        <div className="summary-row">
          <span>Subtotal</span>
          <span>₹{subtotal}</span>
        </div>
        <div className="summary-row">
          <span>Delivery</span>
          <span>₹{delivery}</span>
        </div>
        <div className="summary-row total">
          <span>Total</span>
          <span>₹{total}</span>
        </div>
        <button className="green-btn" onClick={function () { navigate("/checkout"); }}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;
