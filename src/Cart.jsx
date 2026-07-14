import "./Cart.css";
import React from "react";
import { Link } from "react-router-dom";

function Cart({
  cart,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
}) {
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <section className="cart">
      <h1>Your Cart</h1>

      <div className="cart-container">
        {cart.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty.</p>

            <Link to="/menu">
              <button className="continue-btn">
                Continue Shopping
              </button>
            </Link>
          </div>
        ) : (
          <>
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <div className="item-info">
                  <h3>{item.name}</h3>

                  <p>
                    <strong>Price:</strong> ₹{item.price}
                  </p>

                  <div className="quantity-controls">
                    <button
                      onClick={() => decreaseQuantity(item.name)}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => increaseQuantity(item.name)}
                    >
                      +
                    </button>
                  </div>

                  <p className="subtotal">
                    <strong>Subtotal:</strong> ₹
                    {item.price * item.quantity}
                  </p>

                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.name)}
                  >
                    Remove Item
                  </button>
                </div>
              </div>
            ))}

            <div className="cart-summary">
              <h2>Total: ₹{totalPrice}</h2>

              <Link to="/checkout">
                <button className="checkout-btn">
                  Proceed to Checkout
                </button>
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default Cart;