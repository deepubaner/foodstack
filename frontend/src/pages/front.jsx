import { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";
import CartSidebar from "../components/CartSidebar";
import { Link, useNavigate } from "react-router-dom";
import useRainbowBorder from "../hooks/useRainbowBorder";
import Navbar from "../components/Navbar";
import "./front.css";

export default function Front() {
  useRainbowBorder();
  const [restaurants, setRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { dispatch } = useCart();
  const navigate = useNavigate();

  const currentUser = JSON.parse(localStorage.getItem("foodstackUser") || "null");

  useEffect(() => {
    setLoading(true);
    setError(null);
    
    // Try local backend first, fallback to remote
    const fetchRestaurants = async () => {
      try {
        let res;
        try {
          // Try local first
          res = await axios.get("http://localhost:5000/api/restaurants", { timeout: 3000 });
        } catch (localError) {
          console.log("Local backend not available, trying remote...");
          // Fallback to remote
          res = await axios.get("https://foodstack-backend-x95p.onrender.com/api/restaurants", { timeout: 10000 });
        }
        
        setRestaurants(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch restaurants:", err);
        setError(err.message);
        setLoading(false);
      }
    };
    
    fetchRestaurants();

    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("foodstackUser");
    navigate("/");
  };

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

  const categoryIcons = {
    All: "🍽️", veg: "🥗", "non-veg": "🍖", pizza: "🍕",
    burger: "🍔", biryani: "🍛", chinese: "🥡", dessert: "🍰",
    south: "🍜", north: "🫕", default: "🍴"
  };

  return (
    <div style={{ background: "#fff", minHeight: "100vh", fontFamily: "'Inter', 'Outfit', sans-serif" }}>

      {/* ── Navbar ── */}
      <Navbar />

      {/* ── Hero / Search Section ── */}
      <div style={{
        background: "#0a0a0a",
        padding: "100px 32px 56px",
        textAlign: "center"
      }}>
        <h1 style={{
          fontSize: "clamp(2rem,5vw,3.5rem)",
          fontWeight: 900,
          color: "#fff",
          marginBottom: "12px",
          letterSpacing: "-1.5px",
          lineHeight: 1.1
        }}>
          Hungry? We've got you.
        </h1>
        <p style={{ color: "#999", fontSize: "1.05rem", marginBottom: "36px", fontWeight: 400 }}>
          Order from your favourite restaurants — fast delivery, fresh food.
        </p>

        {/* Search Bar */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          maxWidth: "560px",
          margin: "0 auto",
          background: "transparent"
        }}>
          <div style={{ flex: 1, display: "flex", background: "#fff", borderRadius: "14px", overflow: "hidden", minWidth: "200px", boxShadow: "0 10px 40px rgba(0,0,0,0.4)" }}>
            <div style={{ display: "flex", alignItems: "center", padding: "0 16px", color: "#aaa" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search for restaurants or cuisines..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{
                flex: 1, border: "none", outline: "none",
                fontSize: "0.97rem", padding: "16px 0",
                fontFamily: "'Inter', 'Outfit', sans-serif",
                color: "#0a0a0a", background: "transparent"
              }}
            />
            {searchText && (
              <button
                onClick={() => setSearchText("")}
                style={{ background: "none", border: "none", padding: "0 14px", cursor: "pointer", color: "#aaa" }}
              >
                ✕
              </button>
            )}
          </div>
          <button style={{
            padding: "14px 22px", background: "#E23744", color: "#fff",
            border: "none", borderRadius: "14px", fontWeight: 700, cursor: "pointer", fontSize: "0.9rem",
            letterSpacing: "0.3px", flexShrink: 0, boxShadow: "0 10px 40px rgba(0,0,0,0.4)"
          }}>
            Search
          </button>
        </div>
      </div>

      {/* ── Category Filter Pills ── */}
      <div style={{
        padding: "24px 32px",
        borderBottom: "1px solid #f0f0f0",
        background: "#fff",
        position: "sticky", top: 64, zIndex: 800
      }}>
        <div style={{ display: "flex", gap: "10px", overflowX: "auto", paddingBottom: "4px" }}>
          {uniqueType.map((type) => {
            const icon = categoryIcons[type.toLowerCase()] || categoryIcons.default;
            const isActive = selectedType === type;
            return (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                style={{
                  display: "flex", alignItems: "center", gap: "7px",
                  padding: "9px 18px",
                  border: isActive ? "2px solid #0a0a0a" : "1.5px solid #e8e8e8",
                  borderRadius: "50px",
                  background: isActive ? "#0a0a0a" : "#fff",
                  color: isActive ? "#fff" : "#555",
                  fontWeight: isActive ? 700 : 500,
                  fontSize: "0.87rem",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "all 0.2s",
                  flexShrink: 0
                }}
              >
                <span>{icon}</span>
                <span>{type.charAt(0).toUpperCase() + type.slice(1)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="mobile-padding" style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px 32px 100px" }}>

        {/* Section heading */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "1.4rem", fontWeight: 800, color: "#0a0a0a", letterSpacing: "-0.4px" }}>
              {searchText
                ? `Results for "${searchText}"`
                : selectedType !== "All"
                  ? `${selectedType.charAt(0).toUpperCase() + selectedType.slice(1)} Restaurants`
                  : "All Restaurants"}
            </h2>
            <p style={{ margin: "4px 0 0", color: "#999", fontSize: "0.88rem" }}>
              {filteredRestaurants.length} place{filteredRestaurants.length !== 1 ? "s" : ""} near you
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#888", fontSize: "0.85rem" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46"/>
            </svg>
            Sorted by rating
          </div>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px" }}>
            {[1, 2, 3, 4, 5, 6].map(n => (
              <div key={n} style={{ borderRadius: "16px", overflow: "hidden", border: "1.5px solid #f0f0f0" }}>
                <div style={{ width: "100%", height: "180px", background: "#f5f5f5", animation: "shimmer 1.5s infinite" }} />
                <div style={{ padding: "16px" }}>
                  <div style={{ height: "20px", background: "#f5f5f5", borderRadius: "6px", width: "70%", marginBottom: "10px" }} />
                  <div style={{ height: "14px", background: "#f5f5f5", borderRadius: "6px", width: "90%", marginBottom: "6px" }} />
                  <div style={{ height: "14px", background: "#f5f5f5", borderRadius: "6px", width: "60%" }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div style={{ textAlign: "center", padding: "60px 20px", background: "#fff", borderRadius: "16px", border: "2px solid #fee", margin: "20px 0" }}>
            <span style={{ fontSize: "3rem" }}>⚠️</span>
            <h3 style={{ marginTop: "16px", color: "#0a0a0a", fontSize: "1.4rem", fontWeight: 800 }}>Could not load restaurants</h3>
            <p style={{ color: "#888", fontSize: "0.9rem", maxWidth: "400px", margin: "12px auto 20px" }}>
              Backend server might not be running. Please start the backend first!
            </p>
            <div style={{ background: "#f5f5f5", borderRadius: "12px", padding: "16px", maxWidth: "500px", margin: "0 auto 20px", textAlign: "left" }}>
              <div style={{ fontSize: "0.85rem", color: "#666", fontWeight: 600, marginBottom: "8px" }}>Quick Fix:</div>
              <div style={{ fontSize: "0.82rem", color: "#888", lineHeight: 1.6 }}>
                1. Double-click <strong>START-BACKEND.bat</strong><br/>
                2. Wait for "MongoDB connected"<br/>
                3. Refresh this page
              </div>
            </div>
            <button
              onClick={() => window.location.reload()}
              style={{
                padding: "12px 28px",
                background: "#0a0a0a",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                fontWeight: 700,
                fontSize: "0.9rem",
                cursor: "pointer",
                marginRight: "10px"
              }}
            >
              Refresh Page
            </button>
            <button
              onClick={() => { setSearchText(""); setSelectedType("All"); setError(null); }}
              style={{
                padding: "12px 28px",
                background: "#fff",
                color: "#0a0a0a",
                border: "1.5px solid #e0e0e0",
                borderRadius: "10px",
                fontWeight: 700,
                fontSize: "0.9rem",
                cursor: "pointer"
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredRestaurants.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <div style={{ fontSize: "3.5rem", marginBottom: "14px" }}>🔍</div>
            <h3 style={{ color: "#0a0a0a", fontWeight: 800, fontSize: "1.2rem", margin: "0 0 8px" }}>
              No results found
            </h3>
            <p style={{ color: "#888", fontSize: "0.9rem" }}>
              Try different keywords or reset the filter
            </p>
            <button
              onClick={() => { setSearchText(""); setSelectedType("All"); }}
              style={{ marginTop: "16px", padding: "10px 24px", background: "#0a0a0a", color: "#fff", border: "none", borderRadius: "10px", fontWeight: 700, cursor: "pointer" }}
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Restaurant Cards Grid */}
        {!loading && !error && filteredRestaurants.length > 0 && (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "24px"
          }}>
            {filteredRestaurants.map((r) => (
              <RestaurantCard key={r._id} r={r} dispatch={dispatch} />
            ))}
          </div>
        )}
      </div>

      <CartSidebar />
    </div>
  );
}

function RestaurantCard({ r, dispatch }) {
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAdd = () => {
    dispatch({ type: "ADD", item: r });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="rainbow-card" style={{
      background: "#fff",
      borderRadius: "16px",
      overflow: "hidden",
      border: "1.5px solid #f0f0f0",
      transition: "all 0.25s ease",
      cursor: "pointer"
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = "translateY(-4px)";
      e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.12)";
      e.currentTarget.style.borderColor = "#e0e0e0";
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "none";
      e.currentTarget.style.borderColor = "#f0f0f0";
    }}>
      {/* Card Image */}
      <Link to={`/restaurant/${r._id}`} style={{ textDecoration: "none", color: "inherit" }}>
        <div style={{ position: "relative", height: "185px", background: "#f5f5f5", overflow: "hidden" }}>
          {!imgError ? (
            <img
              src={r.image}
              alt={r.name}
              onError={() => setImgError(true)}
              style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
              onMouseOver={e => e.currentTarget.style.transform = "scale(1.06)"}
              onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}
            />
          ) : (
            <div style={{
              width: "100%", height: "100%",
              background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "3.5rem"
            }}>🍽️</div>
          )}

          {/* Rating badge */}
          <div style={{
            position: "absolute", top: "12px", right: "12px",
            background: "rgba(255,255,255,0.95)",
            backdropFilter: "blur(8px)",
            color: "#0a0a0a",
            padding: "5px 10px", borderRadius: "10px",
            fontSize: "0.8rem", fontWeight: 800,
            display: "flex", alignItems: "center", gap: "4px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.15)"
          }}>
            <span style={{ color: "#f59e0b" }}>★</span> {r.rating}
          </div>

          {/* Type badge */}
          <div style={{
            position: "absolute", bottom: "12px", left: "12px",
            background: "rgba(0,0,0,0.75)", color: "#fff",
            padding: "4px 10px", borderRadius: "8px",
            fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase",
            letterSpacing: "0.5px"
          }}>
            {r.type}
          </div>
        </div>

        {/* Card Body */}
        <div style={{ padding: "16px 16px 12px" }}>
          <h2 style={{
            margin: "0 0 6px",
            fontSize: "1.05rem", fontWeight: 800,
            color: "#0a0a0a", letterSpacing: "-0.2px"
          }}>
            {r.name}
          </h2>
          <p style={{
            margin: "0 0 14px",
            color: "#888", fontSize: "0.83rem",
            lineHeight: 1.5, minHeight: "38px",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden"
          }}>
            {r.description}
          </p>

          {/* Meta row */}
          <div style={{
            display: "flex", alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "12px",
            borderTop: "1px solid #f5f5f5"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontSize: "0.78rem", color: "#888", display: "flex", alignItems: "center", gap: "4px" }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12,6 12,12 16,14"/>
                </svg>
                30-40 min
              </span>
              <span style={{ fontSize: "0.78rem", color: "#888", display: "flex", alignItems: "center", gap: "4px" }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                  <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/>
                  <line x1="7" y1="7" x2="7.01" y2="7"/>
                </svg>
                ₹{r.price}
              </span>
            </div>
          </div>
        </div>
      </Link>

      {/* Add to Cart Button */}
      <div style={{ padding: "0 16px 16px" }}>
        <button
          onClick={handleAdd}
          style={{
            width: "100%",
            padding: "11px",
            background: added ? "#1a8a1a" : "#fff",
            color: added ? "#fff" : "#0a0a0a",
            border: added ? "1.5px solid #1a8a1a" : "1.5px solid #e0e0e0",
            borderRadius: "10px",
            fontWeight: 700,
            fontSize: "0.9rem",
            cursor: "pointer",
            transition: "all 0.25s ease",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "7px",
            letterSpacing: "0.2px"
          }}
        >
          {added ? (
            <>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <polyline points="20,6 9,17 4,12"/>
              </svg>
              Added to Cart
            </>
          ) : (
            <>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
}

const navBtn = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
  padding: "8px 16px",
  background: "#fff",
  border: "1.5px solid #e8e8e8",
  borderRadius: "10px",
  color: "#444",
  fontWeight: 600,
  fontSize: "0.87rem",
  cursor: "pointer",
  letterSpacing: "0.2px",
  transition: "all 0.2s",
  fontFamily: "'Inter', 'Outfit', sans-serif"
};
