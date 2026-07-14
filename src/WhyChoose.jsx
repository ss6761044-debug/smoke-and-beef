import "./WhyChoose.css";

function WhyChoose() {
  return (
    <section className="why-choose">
      <h2>Why Choose Us</h2>
      <p className="subtitle">
        We serve delicious food made with fresh ingredients and premium quality.
      </p>

      <div className="why-container">

        <div className="why-card">
          <div className="icon">🥩</div>
          <h3>Premium Beef</h3>
          <p>Slow cooked for rich flavour and perfect tenderness.</p>
        </div>

        <div className="why-card">
          <div className="icon">🔥</div>
          <h3>Fresh Every Day</h3>
          <p>Every meal is prepared fresh using quality ingredients.</p>
        </div>

        <div className="why-card">
          <div className="icon">⚡</div>
          <h3>Fast Service</h3>
          <p>Quick takeaway and speedy delivery for every order.</p>
        </div>

        <div className="why-card">
          <div className="icon">⭐</div>
          <h3>Best Quality</h3>
          <p>Great taste, excellent service and customer satisfaction.</p>
        </div>

      </div>
    </section>
  );
}

export default WhyChoose;