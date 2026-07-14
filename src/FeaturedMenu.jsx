import "./FeaturedMenu.css";
import { Link } from "react-router-dom";

function FeaturedMenu() {
  const featuredItems = [
    {
      name: "🥩 Beef Brisket",
      price: "₹299",
      image: "https://images.unsplash.com/photo-1558030006-450675393462?w=600",
    },
    {
      name: "🌯 Beef Shawarma",
      price: "₹149",
      image: "https://images.unsplash.com/photo-1719282431565-3b30bb7d2658?q=80&w=687&auto=format&fit=crop",
    },
    {
      name: "🍗 Crispy Chicken",
      price: "₹199",
      image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=600",
    },
    {
      name: "🥩 Short Ribs",
      price: "₹349",
      image: "https://media.istockphoto.com/id/173722716/photo/marinated-stack-of-beef-short-ribs.jpg?s=612x612&w=0&k=20&c=5J_9UM6Khx68iXhMip4Nyzrb769f5yM9NJVcrbD6tf0=" ,
    },
  ];

  return (
    <section className="featured-menu">
      <h2>Featured Menu</h2>
      <p>Our customers' favourite dishes.</p>

      <div className="featured-grid">
        {featuredItems.map((item) => (
          <div className="featured-card" key={item.name}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
          </div>
        ))}
      </div>

      <Link to="/menu" className="view-menu-btn">
        View Full Menu
      </Link>
    </section>
  );
}

export default FeaturedMenu;