import "./Cart.css";
import React from "react";
import { Link } from "react-router-dom";

function Cart({ 
  cart,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
 }) {
   const totalPrice=cart.reduce(
    (total,item) => total + item.price * item.quantity,0
   );
  return (
    <section className="cart">
      <h1>Your Cart</h1>

      <div className="cart-container">
        {cart.length === 0 ? (
          <>
            <p>Your cart is empty.</p>
            <Link to="/menu">
              <button>Continue Shopping</button>
            </Link>
          </>
        ) : (
          <>
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
               <div className="quantity-controls">
  <button onClick={() => decreaseQuantity(item.name)}>-</button>

  <span>{item.quantity}</span>

  <button onClick={() => increaseQuantity(item.name)}>+</button>
</div>

<p>Subtotal: ₹{item.price * item.quantity}</p>

<button
  className="remove-btn"
  onClick={() => removeItem(item.name)}
>
  Remove
</button>

<hr />

              </div>
            ))}
            <h2>Total: ₹{totalPrice}</h2>

<Link to="/checkout">
<button className="checkout-btn">
  Proceed to Checkout
</button>
</Link>
          </>
        )}
      </div>
    </section>
  );
}

export default Cart;