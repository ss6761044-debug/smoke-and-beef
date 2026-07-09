import React, { useState } from 'react'
import Navbar from './Navbar'
import Home from './Home'
import Menu from './Menu'
import Contact from './Contact'
import About from './About'
import Cart from './Cart'
import Checkout from './Checkout'

import { Route,Routes,BrowserRouter } from 'react-router-dom'


function App() {

  const[cart,setCart] = useState([]);
  const addToCart = (item) => {
  const existingItem = cart.find(
    (cartItem) => cartItem.name === item.name
  );

  if (existingItem) {
    const updatedCart = cart.map((cartItem) =>
      cartItem.name === item.name
        ? { ...cartItem, quantity: cartItem.quantity + 1 }
        : cartItem
    );

    setCart(updatedCart);
  } else {
    setCart([...cart, { ...item, quantity: 1 }]);
  }  
  };
  const increaseQuantity = (name) => {
  setCart(
    cart.map((item) =>
      item.name === name
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  );
};

const decreaseQuantity = (name) => {
  setCart(
    cart
      .map((item) =>
        item.name === name
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0)
  );
};

const removeItem = (name) => {
  setCart(cart.filter((item) => item.name !== name));
};
  return (
    <div>
  <BrowserRouter>
    <Navbar cart={cart} />

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/menu" element={<Menu addToCart={addToCart} />} />
      <Route path="/contact" element={<Contact />} />
       <Route path="/cart"
  element={
    <Cart
      cart={cart}
      increaseQuantity={increaseQuantity}
      decreaseQuantity={decreaseQuantity}
      removeItem={removeItem}
    />
  } /> 
  <Route path="/checkout" element={<Checkout cart={cart} />} />
   </Routes>

  </BrowserRouter>
    </div>
  )
}

export default App