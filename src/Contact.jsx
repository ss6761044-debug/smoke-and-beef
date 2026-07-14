import "./Contact.css";
import React from "react";

function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>Contact Us</h2>

      <div className="contact-box">
        <p>📞 +91 8838569976</p>

        <p>📍 Coimbatore, Tamil Nadu</p>

        <p>📧 smokebeefhouse@gmail.com</p>

        <a
          href="https://maps.google.com/?q=Coimbatore,Tamil+Nadu"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button>Get Directions</button>
        </a>
      </div>

      <div className="map-container">
        <iframe
          title="Smoke & Beef House Location"
          src="https://www.google.com/maps?q=Coimbatore,Tamil%20Nadu&output=embed"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </section>
  );
}

export default Contact;