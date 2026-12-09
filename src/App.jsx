import { useState } from "react";
import "./index.css";

const products = [
  { id: 1, name: "Headphones", price: 1499, category: "Electronics", image: "🎧" },
  { id: 2, name: "Smart Watch", price: 2499, category: "Electronics", image: "⌚" },
  { id: 3, name: "Shoes", price: 1999, category: "Fashion", image: "👟" },
  { id: 4, name: "Backpack", price: 999, category: "Fashion", image: "🎒" },
  { id: 5, name: "Camera", price: 5999, category: "Electronics", image: "📷" },
  { id: 6, name: "Sunglasses", price: 799, category: "Fashion", image: "🕶️" }
];

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const filteredProducts = products.filter((product) => {
    return (
      product.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || product.category === category)
    );
  });

  return (
    <div>
      <nav className="navbar">
        <h2>ShopEasy 🛍️</h2>
        <h3>Cart: {cart.length} 🛒</h3>
      </nav>

      <section className="hero">
        <h1>Welcome to ShopEasy</h1>
        <p>Find your favourite products at the best prices!</p>
      </section>

      <div className="controls">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
        </select>
      </div>

      <h2 className="heading">Our Products</h2>

      <div className="products">
        {filteredProducts.map((product) => (
          <div className="card" key={product.id}>
            <div className="product-image">{product.image}</div>
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="empty">No products found.</p>
      )}

      <section className="cart">
        <h2>Shopping Cart 🛒</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <p key={index}>
                {item.image} {item.name} - ₹{item.price}
              </p>
            ))}
            <h3>
              Total: ₹{cart.reduce((total, item) => total + item.price, 0)}
            </h3>
          </>
        )}
      </section>

      <footer>
        <p>© 2026 ShopEasy. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;