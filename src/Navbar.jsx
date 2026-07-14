import "./Navbar.css";
import React, { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar({ cart }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <h2>Smoke & Beef House</h2>

      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>
            About
          </NavLink>
        </li>

        <li>
          <NavLink to="/menu" onClick={() => setMenuOpen(false)}>
            Menu
          </NavLink>
        </li>

        <li>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </NavLink>
        </li>

        <li>
          <NavLink to="/cart" onClick={() => setMenuOpen(false)}>
            Cart ({totalItems})
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;