import "./Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2>🔥Smoke & Beef House</h2>
          <p>
            Premium Slow Cooked Beef, Shawarma & Crispy Chicken made fresh every day.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>

          <p>📍 Coimbatore, Tamil Nadu</p>
         <p>
  📞 <a href="tel:+918838569976">+91 8838569976</a>
  
</p>
 

<p>
  ✉️<a href="mailto:smokebeefhouse@gmail.com"> smokebeefhouse@gmail.com </a>
</p>
 
        </div>

        <div className="footer-section">
          <h3>Opening Hours</h3>

          <p>Monday - Sunday</p>
          <p>11:00 AM - 11:00 PM</p>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 Smoke & Beef House. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;