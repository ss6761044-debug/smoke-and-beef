import "./Menu.css";
import React from 'react'

function Menu({ addToCart }) {
  return (
    <section id="menu" className="menu">

      <h2>Our Special Menu</h2>

      <div className="menu-container">

        <div className="card">
  <img src="https://images.unsplash.com/photo-1558030006-450675393462?w=600" alt="Beef Brisket" />
  <h3>🥩 Beef Brisket</h3>
  <p>₹299</p>

  <button onClick={() => addToCart({
    name: "Beef Brisket",
    price: 299,
  })}>
    Add to Cart
  </button>
</div>

<div className="card">
  <img src="https://images.unsplash.com/photo-1608917471891-0b568b287df8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDQzfHx8ZW58MHx8fHx8" alt="Chuck Roast" />
  <h3>🥩 Chuck Roast</h3>
  <p>₹279</p>

  <button onClick={() => addToCart({
    name: "Chuck Roast",
    price: 279,
  })}>
    Add to Cart
  </button>
</div>

<div className="card">
  <img src="https://images.unsplash.com/photo-1760462898692-a3d8c077ddd9?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Beef Shank" />
  <h3>🥩 Beef Shank</h3>
  <p>₹269</p>

  <button onClick={() => addToCart({
    name: "Beef Shank",
    price: 269,
  })}>
    Add to Cart
  </button>
</div>

<div className="card">
  <img src="https://media.istockphoto.com/id/173722716/photo/marinated-stack-of-beef-short-ribs.jpg?s=612x612&w=0&k=20&c=5J_9UM6Khx68iXhMip4Nyzrb769f5yM9NJVcrbD6tf0=" alt="Short Ribs" />
  <h3>🥩 Short Ribs</h3>
  <p>₹349</p>

  <button onClick={() => addToCart({
    name: "Short Ribs",
    price: 349,
  })}>
    Add to Cart
  </button>
</div>


<div className="card">
  <img
    src="https://images.unsplash.com/photo-1719282431565-3b30bb7d2658?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    alt="Beef Shawarma"
  />
  <h3>🌯 Beef Shawarma</h3>
  <p>₹149</p>

  <button
    onClick={() =>
      addToCart({
        name: "Beef Shawarma",
        price: 149,
      })
    }
  >
    Add to Cart
  </button>
</div>

<div className="card">
  <img
    src="https://media.istockphoto.com/id/514226232/photo/traditiona-greek-pita-gyros.webp?a=1&b=1&s=612x612&w=0&k=20&c=TDd3mvY6bMoSjzSfDWc-4MMjWkZzCz10CYK6Rg7pPVk="
    alt="Chicken Shawarma"
  />
 <h3>🌯 Chicken Shawarma</h3>
  <p>₹129</p>

  <button
    onClick={() =>
      addToCart({
        name: "Chicken Shawarma",
        price: 129,
      })
    }
  >
    Add to Cart
  </button>
</div>

<div className="card">
  <img
    src="https://images.unsplash.com/photo-1562967914-608f82629710?w=600"
    alt="Crispy Chicken"
  />

  <h3>🍗 Crispy Chicken</h3>

  <p>₹199</p>

  <button
    onClick={() =>
      addToCart({
        name: "Crispy Chicken",
        price: 199,
      })
    }
  >
    Add to Cart
  </button>
</div>

<div className="card">
  <img
    src="https://media.istockphoto.com/id/502893771/photo/french-fries-12.webp?a=1&b=1&s=612x612&w=0&k=20&c=ignUcTaqDWXIIuTy-7krHi5zAAR49vDzN1JxFCoX2wk="
    alt="French Fries"
  />

  <h3>🍟 French Fries</h3>

  <p>₹99</p>

  <button
    onClick={() =>
      addToCart({
        name: "French Fries",
        price: 99,
      })
    }
  >
    Add to Cart
  </button>
</div>
      </div>
    </section>
  );
}

export default Menu;