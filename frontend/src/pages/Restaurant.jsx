import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";
import CartSidebar from "../components/CartSidebar";
import useRainbowBorder from "../hooks/useRainbowBorder";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "Orders", to: "/home" },
  { label: "Dashboard", to: "/dashboard" },
  { label: "Contact", to: "/contact" },
];

export default function Restaurant() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const { dispatch, cart } = useCart();
  const navigate = useNavigate();
  useRainbowBorder();

  useEffect(() => {
    axios.get(`https://foodstack-backend-x95p.onrender.com/api/restaurants/${id}`)
      .then(res => setRestaurant(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleAdd = () => {
    dispatch({ type: "ADD", item: restaurant });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  if (!restaurant) {
    return (
      <div style={{ minHeight: "100vh", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Inter', sans-serif" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "3rem", marginBottom: "14px" }}>🍽️</div>
          <p style={{ color: "#888", fontSize: "1rem", fontWeight: 600 }}>Loading restaurant details...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#fafafa", fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        .nav-rl { transition:color 0.2s; }
        .nav-rl:hover { color:#0a0a0a!important; }
        .detail-tab { transition:all 0.2s; cursor:pointer; }
        .detail-tab:hover { background:#f5f5f5!important; }
      `}</style>

      {/* ── Navbar ── */}
      <nav className="fs-navbar" style={{ background:"#fff", borderBottom:"1px solid #f0f0f0", position:"sticky", top:0, zIndex:100, display:"flex", justifyContent:"space-between", alignItems:"center", height:60 }}>
        <Link to="/" style={{ textDecoration:"none", display:"flex", alignItems:"center", gap:"8px" }}>
          <div style={{ width:32, height:32, borderRadius:"8px", background:"#0a0a0a", display:"flex", alignItems:"center", justifyContent:"center" }}>🍽️</div>
          <span className="hide-on-mobile" style={{ fontWeight:900, fontSize:"1.15rem", color:"#0a0a0a" }}>Food<span style={{ color:"#E23744" }}>Stack</span></span>
        </Link>
        <div className="hide-on-mobile" style={{ display:"flex", gap:"28px" }}>
          {NAV_LINKS.map(({ label, to }) => (
            <Link key={label} to={to} className="nav-rl" style={{ textDecoration:"none", color:"#777", fontWeight:600, fontSize:"0.87rem" }}>{label}</Link>
          ))}
        </div>
        <div style={{ display:"flex", gap:"10px", alignItems:"center" }}>
          <button onClick={() => navigate(-1)} style={{ padding:"8px 16px", background:"#fff", border:"1.5px solid #e0e0e0", borderRadius:"9px", fontWeight:600, fontSize:"0.85rem", cursor:"pointer", color:"#555", display:"flex", alignItems:"center", gap:"6px", fontFamily:"'Inter',sans-serif" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12,19 5,12 12,5"/></svg>
            Back
          </button>
          <Link to="/home" style={{ textDecoration:"none" }}>
            <button style={{ padding:"8px 18px", background:"#0a0a0a", color:"#fff", border:"none", borderRadius:"9px", fontWeight:700, fontSize:"0.85rem", cursor:"pointer", display:"flex", alignItems:"center", gap:"6px", fontFamily:"'Inter',sans-serif" }}>
              🛒 Cart {cartCount > 0 && <span style={{ background:"#E23744", color:"#fff", borderRadius:"50%", width:18, height:18, display:"inline-flex", alignItems:"center", justifyContent:"center", fontSize:"0.7rem", fontWeight:900 }}>{cartCount}</span>}
            </button>
          </Link>
        </div>
      </nav>

      {/* ── Hero image ── */}
      <div style={{ height:300, position:"relative", overflow:"hidden", background:"#1a1a1a" }}>
        {!imgError ? (
          <img src={restaurant.image} alt={restaurant.name} onError={() => setImgError(true)} style={{ width:"100%", height:"100%", objectFit:"cover", opacity:0.7 }} />
        ) : (
          <div style={{ width:"100%", height:"100%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"6rem", background:"linear-gradient(135deg,#1a1a1a,#2d2d2d)" }}>🍽️</div>
        )}
        {/* Gradient overlay */}
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%)" }} />

        {/* Breadcrumb */}
        <div style={{ position:"absolute", top:20, left:40, display:"flex", alignItems:"center", gap:"8px" }}>
          <Link to="/home" style={{ textDecoration:"none", color:"rgba(255,255,255,0.7)", fontSize:"0.82rem", fontWeight:600 }}>Orders</Link>
          <span style={{ color:"rgba(255,255,255,0.4)" }}>/</span>
          <span style={{ color:"#fff", fontSize:"0.82rem", fontWeight:600 }}>{restaurant.name}</span>
        </div>

        {/* Info overlay at bottom */}
        <div className="mobile-col mobile-padding" style={{ position:"absolute", bottom:0, left:0, right:0, display:"flex", justifyContent:"space-between", alignItems:"flex-end", padding:"0 40px 24px" }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"8px" }}>
              <span style={{ background:"rgba(255,255,255,0.15)", backdropFilter:"blur(8px)", border:"1px solid rgba(255,255,255,0.2)", color:"#fff", padding:"4px 12px", borderRadius:"6px", fontSize:"0.78rem", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.5px" }}>{restaurant.type}</span>
              <span style={{ background:"rgba(255,255,255,0.9)", color:"#0a0a0a", padding:"4px 10px", borderRadius:"6px", fontSize:"0.78rem", fontWeight:800, display:"flex", alignItems:"center", gap:"4px" }}>
                <span style={{ color:"#f59e0b" }}>★</span> {restaurant.rating} / 5
              </span>
            </div>
            <h1 style={{ fontSize:"clamp(1.8rem,4vw,2.8rem)", fontWeight:900, color:"#fff", letterSpacing:"-0.5px", textShadow:"0 2px 10px rgba(0,0,0,0.4)" }}>{restaurant.name}</h1>
          </div>
          <div style={{ display:"flex", gap:"8px" }}>
            <div style={{ background:"rgba(255,255,255,0.1)", backdropFilter:"blur(8px)", border:"1px solid rgba(255,255,255,0.2)", borderRadius:"12px", padding:"10px 16px", textAlign:"center", color:"#fff" }}>
              <div style={{ fontSize:"0.72rem", opacity:0.7 }}>Delivery</div>
              <div style={{ fontWeight:800, fontSize:"0.92rem" }}>30 min</div>
            </div>
            <div style={{ background:"rgba(255,255,255,0.1)", backdropFilter:"blur(8px)", border:"1px solid rgba(255,255,255,0.2)", borderRadius:"12px", padding:"10px 16px", textAlign:"center", color:"#fff" }}>
              <div style={{ fontSize:"0.72rem", opacity:0.7 }}>Min Order</div>
              <div style={{ fontWeight:800, fontSize:"0.92rem" }}>₹{restaurant.price}</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="mobile-padding" style={{ maxWidth:"900px", margin:"0 auto", padding:"32px 40px 100px" }}>
        <div className="desktop-grid" style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:"24px" }}>

          {/* Left: details */}
          <div style={{ display:"flex", flexDirection:"column", gap:"20px" }}>
            <div className="rainbow-card" style={{ background:"#fff", border:"1.5px solid #f0f0f0", borderRadius:"16px", padding:"24px" }}>
              <h2 style={{ fontWeight:800, fontSize:"1.05rem", color:"#0a0a0a", marginBottom:"10px" }}>About this place</h2>
              <p style={{ color:"#666", lineHeight:1.7, fontSize:"0.95rem" }}>{restaurant.description}</p>
            </div>

            {/* Tags row */}
            <div className="rainbow-card" style={{ background:"#fff", border:"1.5px solid #f0f0f0", borderRadius:"16px", padding:"20px 24px" }}>
              <h2 style={{ fontWeight:800, fontSize:"1.05rem", color:"#0a0a0a", marginBottom:"14px" }}>Details</h2>
              <div className="desktop-grid-2" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"14px" }}>
                {[["📦 Category", restaurant.type], ["⭐ Rating", `${restaurant.rating} / 5.0`], ["⏱ Delivery Time", "25–35 minutes"], ["🚚 Delivery Charge", "₹30 flat"], ["📍 Location", "CGC Landran, Mohali"], ["💳 Min. Order", `₹${restaurant.price}`]].map(([k,v],i) => (
                  <div key={i} className="detail-tab" style={{ padding:"12px 14px", background:"#fafafa", borderRadius:"10px", border:"1px solid #f0f0f0" }}>
                    <div style={{ fontSize:"0.72rem", color:"#aaa", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.5px", marginBottom:"3px" }}>{k.split(" ").slice(1).join(" ")}</div>
                    <div style={{ fontWeight:700, fontSize:"0.92rem", color:"#0a0a0a" }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Order card */}
          <div className="rainbow-card" style={{ background:"#0a0a0a", borderRadius:"16px", padding:"24px", display:"flex", flexDirection:"column", gap:"16px", height:"fit-content", position:"sticky", top:"76px" }}>
            <div>
              <p style={{ fontSize:"0.72rem", color:"rgba(255,255,255,0.4)", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.5px", marginBottom:"4px" }}>Price per serving</p>
              <div style={{ fontSize:"2.2rem", fontWeight:900, color:"#fff" }}>₹{restaurant.price}</div>
            </div>

            <div style={{ background:"rgba(255,255,255,0.06)", borderRadius:"10px", padding:"12px 14px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:"0.82rem", color:"rgba(255,255,255,0.5)", marginBottom:"6px" }}>
                <span>Item Total</span><span>₹{restaurant.price}</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:"0.82rem", color:"rgba(255,255,255,0.5)", marginBottom:"6px" }}>
                <span>Delivery</span><span>₹30</span>
              </div>
              <div style={{ borderTop:"1px solid rgba(255,255,255,0.1)", paddingTop:"8px", display:"flex", justifyContent:"space-between", fontSize:"0.95rem", fontWeight:800, color:"#fff" }}>
                <span>Total</span><span>₹{Number(restaurant.price) + 30}</span>
              </div>
            </div>

            <button onClick={handleAdd} style={{ padding:"14px", background: added ? "#22c55e" : "#fff", color: added ? "#fff" : "#0a0a0a", border:"none", borderRadius:"11px", fontWeight:800, fontSize:"0.97rem", cursor:"pointer", transition:"all 0.3s", display:"flex", alignItems:"center", justifyContent:"center", gap:"8px", fontFamily:"'Inter',sans-serif" }}>
              {added ? (
                <><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20,6 9,17 4,12"/></svg> Added to Cart!</>
              ) : (
                <><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 001.99 1.61H19a2 2 0 001.99-1.75l1.38-9.25H6"/></svg> Add to Cart</>
              )}
            </button>

            <Link to="/home" style={{ textDecoration:"none" }}>
              <button style={{ width:"100%", padding:"12px", background:"transparent", border:"1.5px solid rgba(255,255,255,0.15)", borderRadius:"11px", color:"rgba(255,255,255,0.7)", fontWeight:600, fontSize:"0.87rem", cursor:"pointer", fontFamily:"'Inter',sans-serif" }}>
                Keep Shopping
              </button>
            </Link>

            <p style={{ textAlign:"center", fontSize:"0.72rem", color:"rgba(255,255,255,0.3)" }}>🔒 Safe & secure checkout</p>
          </div>
        </div>
      </div>

      <CartSidebar />
    </div>
  );
}
