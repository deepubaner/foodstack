import { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "./context/CartContext";
import CartSidebar from "./components/CartSidebar";
import { Link } from "react-router-dom";

function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const { dispatch } = useCart();

  useEffect(() => {
    const layer2 = document.createElement('div');
    layer2.className = 'food-bg-layer2';
    layer2.textContent = '🥘 🍛 🍲 🥙 🌯 🥪 🍖 🍗 🥩 �� 🥘 🍛 🍲 🥙';
    document.body.appendChild(layer2);

    const layer3 = document.createElement('div');
    layer3.className = 'food-bg-layer3';
    layer3.textContent = '🍇 🍓 🍒 🍑 🥝 🍋 🍊 🍉 🍎 🍏 🍇 🍓 🍒 🍑';
    document.body.appendChild(layer3);

    return () => {
      if (document.body.contains(layer2)) document.body.removeChild(layer2);
      if (document.body.contains(layer3)) document.body.removeChild(layer3);
    };
  }, []);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        let res;
        try {
          // Try local backend first
          res = await axios.get("http://localhost:5000/api/restaurants", { timeout: 3000 });
        } catch (localError) {
          console.log("Local backend not available, trying remote...");
          // Fallback to remote
          res = await axios.get("https://foodstack-backend-x95p.onrender.com/api/restaurants", { timeout: 10000 });
        }
        
        setRestaurants(res.data);
      } catch (err) {
        console.error("API Error:", err);
        // Show error state
        setRestaurants([]);
      }
    };
    
    fetchRestaurants();
  }, []);

  const filteredRestaurants = restaurants.filter((r) => {
    const q = searchText.trim().toLowerCase();
    const matchName = r.name.toLowerCase().includes(q);
    const matchDesc = r.description && r.description.toLowerCase().includes(q);
    const matchTypeName = r.type && r.type.toLowerCase().includes(q);
    const matchesQuery = q === "" || matchName || matchDesc || matchTypeName;
    const matchType = selectedType === "All" || r.type === selectedType;
    return matchesQuery && matchType;
  });

  const uniqueType = ["All", ...new Set(restaurants.map((r) => r.type))];

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem", position: "relative" }}>
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden"
      }}>
        <div className="floating" style={{ position: "absolute", top: "10%", left: "5%", fontSize: "4rem", opacity: 0.05 }}>🍕</div>
        <div className="floating" style={{ position: "absolute", top: "60%", right: "8%", fontSize: "3.5rem", opacity: 0.04, animationDelay: "1s" }}>🍔</div>
        <div className="floating" style={{ position: "absolute", bottom: "15%", left: "10%", fontSize: "3rem", opacity: 0.06, animationDelay: "2s" }}>🍜</div>
        <div className="floating" style={{ position: "absolute", top: "30%", right: "15%", fontSize: "3.5rem", opacity: 0.05, animationDelay: "1.5s" }}>🌮</div>
      </div>

      <nav className="glass-navbar" style={{ position: "relative", zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <img
            src="/logo.jpg"
            alt="FoodStack Logo"
            style={{ borderRadius: "50%", width: "45px", height: "45px", objectFit: "cover", boxShadow: "0 4px 15px rgba(255, 51, 68, 0.3)" }}
          />
          <span style={{ fontWeight: 800, fontSize: "1.4rem", letterSpacing: "-0.5px" }}>
            FOOD<span style={{ color: "var(--primary-color)" }}>STACK</span>
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Link to="/dashboard">
            <button className="btn-3d" style={{ padding: "8px 16px", fontSize: "0.9rem" }}>
              <i className="fa fa-chart-line"></i> Dashboard
            </button>
          </Link>
          <Link to="/contact">
            <button className="btn-3d-secondary" style={{ padding: "8px 16px", fontSize: "0.9rem" }}>
              Contact
            </button>
          </Link>
          <Link to="/">
            <button className="btn-3d-secondary" style={{ padding: "8px 16px", fontSize: "0.9rem" }}>
              <i className="fa fa-sign-in-alt"></i> Login
            </button>
          </Link>
        </div>
      </nav>

      <div style={{ textAlign: "center", marginBottom: "3rem", marginTop: "1rem", position: "relative", zIndex: 1 }}>
        <h1 className="neon-glow" style={{ fontSize: "3.2rem", fontWeight: 800, marginBottom: "0.5rem" }}>
          Craving Something Delicious?
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "1.2rem" }}>
          Order from your favorite local kitchen and enjoy high-speed delivery.
        </p>
      </div>

      <div
        className="glass-panel"
        style={{
          display: "flex",
          gap: "1.5rem",
          marginBottom: "3rem",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1.2rem 2rem",
          position: "relative",
          zIndex: 1
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <i className="fa fa-filter" style={{ color: "var(--primary-color)", fontSize: "1.2rem" }}></i>
          <span style={{ fontWeight: 600, color: "var(--text-main)" }}>Filter Kitchens:</span>
        </div>

        <div style={{ display: "flex", gap: "1rem", flexGrow: 1, justifyContent: "flex-end", flexWrap: "wrap" }}>
          <input
            type="text"
            placeholder="🔍 Search by dishes or cuisines..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="glass-input"
            style={{ width: "280px", flexGrow: 1, maxWidth: "400px" }}
          />

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="glass-select"
            style={{ width: "160px" }}
          >
            {uniqueType.map((type, idx) => (
              <option key={idx} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "2rem",
          marginBottom: "4rem",
          position: "relative",
          zIndex: 1
        }}
      >
        {filteredRestaurants.map((r) => (
          <div key={r._id} className="card-3d">
            <Link to={`/restaurant/${r._id}`} style={{ textDecoration: "none", color: "inherit" }}>
              <div style={{ position: "relative", borderRadius: "12px", overflow: "hidden", marginBottom: "1rem" }}>
                <img
                  src={r.image}
                  alt={r.name}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                    transition: "transform 0.5s ease",
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
                  onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1.0)")}
                />
                <span
                  style={{
                    position: "absolute",
                    top: "10px",
                    right: "10px",
                    background: "rgba(0,0,0,0.7)",
                    backdropFilter: "blur(8px)",
                    color: "#fff",
                    padding: "6px 12px",
                    borderRadius: "20px",
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.4)"
                  }}
                >
                  ⭐ {r.rating}
                </span>
              </div>
              <h2 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: "0.5rem", color: "var(--text-main)" }}>
                {r.name}
              </h2>
            </Link>

            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "0.9rem",
                lineHeight: "1.4",
                marginBottom: "1rem",
                flexGrow: 1,
              }}
            >
              {r.description}
            </p>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.2rem" }}>
              <span
                style={{
                  background: "rgba(255,255,255,0.05)",
                  padding: "4px 10px",
                  borderRadius: "6px",
                  fontSize: "0.8rem",
                  color: "var(--text-muted)",
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                {r.type}
              </span>
              <span style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--accent-green)" }}>₹ {r.price}</span>
            </div>

            <button onClick={() => dispatch({ type: "ADD", item: r })} className="btn-3d" style={{ width: "100%" }}>
              <i className="fa fa-cart-plus"></i> Add to Cart
            </button>
          </div>
        ))}
      </div>

      <CartSidebar />
    </div>
  );
}

export default App;
