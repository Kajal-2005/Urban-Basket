import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:4000";

function Checkout({ cart, clearCart }) {
  const navigate = useNavigate();

  const [name, setName]                   = useState("");
  const [phone, setPhone]                 = useState("");
  const [address, setAddress]             = useState("");
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [success, setSuccess]             = useState(false);
  const [error, setError]                 = useState("");

  // Calculate total
  var subtotal = 0;
  cart.forEach(function (item) {
    subtotal = subtotal + item.offerPrice * item.qty;
  });
  var total = subtotal + 40;

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (cart.length === 0) {
      setError("Your cart is empty!");
      return;
    }

    // Build order items list
    var items = cart.map(function (item) {
      return {
        id: item.id,
        name: item.name,
        price: item.offerPrice,
        quantity: item.qty,
      };
    });

    // Order data to send to backend
    var orderData = {
      name: name,
      phone: phone,
      address: address,
      paymentMethod: paymentMethod,
      items: items,
      total: total,
    };

    // Send order to backend
    fetch(API + "/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData),
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data.order) {
          setSuccess(true);
          clearCart();
          setTimeout(function () { navigate("/orders"); }, 2000);
        } else {
          setError(data.message || "Something went wrong.");
        }
      })
      .catch(function () {
        setError("Cannot reach server. Make sure backend is running on port 4000.");
      });
  }

  // Show success message after order placed
  if (success) {
    return (
      <div className="page">
        <div className="success-banner">
          ✅ Order placed! Redirecting to your orders...
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Checkout</h2>

      {error && <div className="error-banner">{error}</div>}

      <div className="form-card">
        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={function (e) { setName(e.target.value); }}
              placeholder="Your name"
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="text"
              value={phone}
              onChange={function (e) { setPhone(e.target.value); }}
              placeholder="10-digit phone"
              required
            />
          </div>

          <div className="form-group">
            <label>Delivery Address</label>
            <textarea
              value={address}
              onChange={function (e) { setAddress(e.target.value); }}
              placeholder="Full delivery address"
              required
            />
          </div>

          <div className="form-group">
            <label>Payment Method</label>
            <select
              value={paymentMethod}
              onChange={function (e) { setPaymentMethod(e.target.value); }}
            >
              <option value="COD">Cash on Delivery</option>
              <option value="UPI">UPI</option>
              <option value="Card">Card</option>
            </select>
          </div>

          <div className="order-total-box">
            🛒 {cart.length} item(s) &nbsp;|&nbsp; Total: ₹{total} (includes ₹40 delivery)
          </div>

          <button type="submit" className="green-btn">
            Place Order
          </button>

        </form>
      </div>
    </div>
  );
}

export default Checkout;
