import React from "react";
import "./Checkout.css";

function Checkout({ cart }) {
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <section className="checkout">
      <h1>Checkout</h1>

      <div className="order-summary">
        <h2>Order Summary</h2>

        {cart.map((item, index) => (
          <div key={index} className="summary-item">
            <p>
              {item.name} × {item.quantity}
            </p>
            <p>₹{item.price * item.quantity}</p>
          </div>
        ))}

        <hr /> 

        <h2>Total: ₹{totalPrice}</h2>
      </div>

      <form className="checkout-form">
        <input
          type="text"
          placeholder="Full Name"
          required
        />

        <input
          type="tel"
          placeholder="Phone Number"
          required
        />

        <textarea
          placeholder="Delivery Address"
          rows="4"
          required
        ></textarea>

        <button type="submit">
          Place Order
        </button>
      </form>
    </section>
  );
}

export default Checkout;