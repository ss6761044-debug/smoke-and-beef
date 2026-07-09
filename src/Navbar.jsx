import "./Navbar.css";
import React from "react";
import { NavLink } from "react-router-dom";

function Navbar({cart}) {
  const totalItems=cart.reduce(
    (total,item) => total + item.quantity,0
   );
  return (
    <nav className="navbar">
      <h2>Smoke & Beef House</h2>

      <ul>
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/menu">Menu</NavLink></li>
        <li><NavLink to="/contact">Contact</NavLink></li>
        <li><NavLink to="/cart">Cart ({totalItems})</NavLink></li>
      </ul>
    </nav>
  );
}

export default Navbar;