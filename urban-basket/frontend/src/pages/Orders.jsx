import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const API = "http://localhost:4000";

function Orders() {
  const [orders, setOrders] = useState([]);

  // Fetch all orders from backend
  useEffect(function () {
    fetch(API + "/api/orders")
      .then(function (res) { return res.json(); })
      .then(function (data) { setOrders(data); });
  }, []);

  if (orders.length === 0) {
    return (
      <div className="page">
        <h2>My Orders</h2>
        <p className="empty-msg">
          No orders yet. <Link to="/">Start shopping →</Link>
        </p>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>My Orders</h2>

      {orders.map(function (order) {
        return (
          <div key={order.id} className="order-card">

            {/* Order Header */}
            <div className="order-head">
              <span className="order-id">Order #{order.id}</span>
              <span className="order-badge">{order.status}</span>
            </div>

            {/* Items List */}
            <ul className="order-items">
              {order.items.map(function (item, index) {
                return (
                  <li key={index}>
                    {item.name} × {item.quantity} — ₹{item.price * item.quantity}
                  </li>
                );
              })}
            </ul>

            {/* Order Details */}
            <p className="order-footer">
              <strong>Total:</strong> ₹{order.total} &nbsp;|&nbsp;
              <strong>Payment:</strong> {order.paymentMethod} &nbsp;|&nbsp;
              <strong>Phone:</strong> {order.phone}
            </p>
            <p className="order-footer">📍 {order.address}</p>
            <p className="order-footer">🕐 {new Date(order.createdAt).toLocaleString()}</p>

          </div>
        );
      })}
    </div>
  );
}

export default Orders;
