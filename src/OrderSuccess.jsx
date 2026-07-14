import "./OrderSuccess.css";
import React from "react";
import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <section className="order-success">
      <div className="success-card">
        <div className="success-icon">✅</div>

        <h1>Order Placed Successfully!</h1>

        <p>
          Thank you for choosing <strong>Smoke & Beef House</strong>.
          <br />
          Your delicious food is now being prepared.
        </p>

        <div className="success-buttons">
          <Link to="/" className="success-btn">
            Back to Home
          </Link>

          <Link to="/menu" className="success-btn secondary">
            Order Again
          </Link>
        </div>
      </div>
    </section>
  );
}

export default OrderSuccess;
