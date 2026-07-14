import React from "react";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

function Checkout({ cart, clearCart }) {
  const navigate = useNavigate();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cart.length === 0) return;

    clearCart();
    navigate("/order-success");
  };

  return (
    <section className="checkout">
      <h1>Checkout</h1>

      <form className="checkout-container" onSubmit={handlePlaceOrder}>

        <div className="checkout-form">
          <h2>Customer Information</h2>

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

          <input
            type="email"
            placeholder="Email (Optional)"
          />

          <textarea
            placeholder="Delivery Address"
            rows="4"
            required
          ></textarea>

          <textarea
            placeholder="Order Notes (Optional)"
            rows="3"
          ></textarea>

          <h3>Payment Method</h3>

          <div className="payment-options">
            <label>
              <input
                type="radio"
                name="payment"
                defaultChecked
              />
              Cash on Delivery
            </label>

            <label>
              <input
                type="radio"
                name="payment"
              />
              UPI Payment
            </label>
          </div>
        </div>

        <div className="order-summary">
          <h2>Order Summary</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>
              {cart.map((item, index) => (
                <div
                  key={index}
                  className="summary-item"
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>

                  <span>
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}

              <hr />

              <h2>Total: ₹{totalPrice}</h2>

              <button
                type="submit"
                className="place-order-btn"
              >
                Place Order
              </button>
            </>
          )}
        </div>

      </form>
    </section>
  );
}

export default Checkout;