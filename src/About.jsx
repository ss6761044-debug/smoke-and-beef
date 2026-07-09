import "./About.css";

function About() {
  return (
    <section className="about">
      <div className="about-container">

        <h1>About Smoke & Beef House</h1>

        <p className="about-text">
          At <strong>Smoke & Beef House</strong>, we are passionate about
          serving authentic slow-cooked beef prepared with patience and care.
          Our beef is cooked low and slow for up to <strong>16 hours</strong>,
          creating rich flavor and incredible tenderness.
        </p>

        <p className="about-text">
          Along with our signature beef dishes, we also serve delicious Beef
          Shawarma, Chicken Shawarma, Crispy Chicken, Fries, and refreshing
          soft drinks—all prepared fresh every day.
        </p>

        <h2 className="why-title">Why Choose Us?</h2>

        <div className="features">

          <div className="feature-card">
            <h3>🥩 Premium Beef</h3>
            <p>Only quality beef cuts for the best taste.</p>
          </div>

          <div className="feature-card">
            <h3>🔥 16-Hour Slow Cooked</h3>
            <p>Cooked low and slow for maximum tenderness.</p>
          </div>

          <div className="feature-card">
            <h3>🍟 Fresh Every Day</h3>
            <p>Fresh shawarmas, fries and crispy chicken.</p>
          </div>

          <div className="feature-card">
            <h3>🥤 Refreshing Drinks</h3>
            <p>Perfect beverages to complete your meal.</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;