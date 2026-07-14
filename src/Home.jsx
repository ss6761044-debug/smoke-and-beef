import "./Home.css";
import React from "react";
import FeaturedMenu from "./FeaturedMenu";
import WhyChoose from "./WhyChoose";
import Reviews from "./Reviews";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section id="home" className="hero">
        <div className="overlay">
          <h1>Smoke & Beef House</h1>

          <h2>Premium Slow Cooked Beef</h2>

          <p>
            Experience authentic smoky flavors, juicy shawarmas, crispy fries,
            crispy chicken and refreshing drinks—all prepared fresh every day.
          </p>

          <div className="hero-buttons">
            <Link to="/menu">
              <button className="order-btn">Order Now</button>
            </Link>

            <Link to="/menu">
              <button className="menu-btn">View Menu</button>
            </Link>
          </div>
        </div>
      </section>

      <FeaturedMenu />

      <WhyChoose/>

      <Reviews/>

    </>
  );
}

export default Home;