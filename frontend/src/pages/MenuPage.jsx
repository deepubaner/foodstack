import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartSidebar from "../components/CartSidebar";
import useRainbowBorder from "../hooks/useRainbowBorder";

const CATEGORY_META = {
  burger:    { icon: "🍔", label: "Burgers", desc: "Juicy, stacked, and loaded with flavour" },
  pizza:     { icon: "🍕", label: "Pizzas", desc: "Stone-baked perfection in every slice" },
  biryani:   { icon: "🍛", label: "Biryani", desc: "Slow-cooked aromatic rice dishes" },
  "non-veg": { icon: "🍖", label: "Non-Veg Specials", desc: "Tender meats, bold marinades" },
  veg:       { icon: "🥗", label: "Veg Delights", desc: "Fresh, wholesome, plant-based goodness" },
  chinese:   { icon: "🥡", label: "Chinese", desc: "Wok-tossed Indo-Chinese favourites" },
  dessert:   { icon: "🍰", label: "Desserts", desc: "Sweet endings to every great meal" },
  south:     { icon: "🍜", label: "South Indian", desc: "Crispy dosas, fluffy idlis, rich sambars" },
  north:     { icon: "🫕", label: "North Indian", desc: "Rich gravies, tandoor classics" },
  other:     { icon: "🍴", label: "Chef's Specials", desc: "Unique creations from our kitchen" },
};

function getTag(item, idx) {
  if ((item.rating || 0) >= 4.5) return { label: "Bestseller", bg: "#fff7ed", color: "#c2410c" };
  if (idx % 5 === 0) return { label: "Chef's Pick", bg: "#fdf4ff", color: "#7c3aed" };
  if (idx % 7 === 2) return { label: "New", bg: "#f0fdf4", color: "#15803d" };
  return null;
}

export default function MenuPage() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [coverOpen, setCoverOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [addedItems, setAddedItems] = useState({});
  const { dispatch, cart } = useCart();
  useRainbowBorder();

  useEffect(() => {
    axios.get("https://foodstack-backend-x95p.onrender.com/api/restaurants")
      .then(res => {
        setRestaurants(res.data);
        setLoading(false);
        const types = [...new Set(res.data.map(r => r.type || "other"))];
        if (types.length > 0) setActiveSection(types[0]);
      })
      .catch(() => setLoading(false));

    // Auto-open after 0.5s for smooth experience
    setTimeout(() => setCoverOpen(true), 600);
  }, []);

  const grouped = restaurants.reduce((acc, item) => {
    const t = item.type || "other";
    if (!acc[t]) acc[t] = [];
    acc[t].push(item);
    return acc;
  }, {});

  const sections = Object.keys(grouped);

  const filtered = searchText
    ? restaurants.filter(r => r.name.toLowerCase().includes(searchText.toLowerCase()) || (r.description||"").toLowerCase().includes(searchText.toLowerCase()))
    : null;

  const handleAdd = (item) => {
    dispatch({ type: "ADD", item });
    setAddedItems(p => ({ ...p, [item._id]: true }));
    setTimeout(() => setAddedItems(p => ({ ...p, [item._id]: false })), 1500);
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const scrollToSection = (type) => {
    setActiveSection(type);
    setSearchText("");
    document.getElementById(`ms-${type}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="menu-book-page-bg">
      <style>{`
        @keyframes coverOpen {
          0%   { transform: perspective(1400px) rotateY(0deg); opacity: 1; }
          100% { transform: perspective(1400px) rotateY(-180deg); opacity: 0; }
        }
        @keyframes pageReveal {
          0%   { opacity:0; transform: perspective(1400px) rotateY(20deg) translateX(40px); }
          100% { opacity:1; transform: perspective(1400px) rotateY(0deg) translateX(0); }
        }
        .cover-opening { animation: coverOpen 0.8s cubic-bezier(0.4,0,0.2,1) forwards; }
        .page-revealing { animation: pageReveal 0.7s 0.5s cubic-bezier(0.4,0,0.2,1) both; }
        .menu-side-btn { transition: all 0.2s ease; border: none; background: transparent; cursor: pointer; width:100%; }
        .menu-side-btn:hover { background: rgba(139,94,60,0.1)!important; }
        .menu-side-btn.active-cat { background: #3d2310!important; color: #fff!important; }
        .menu-add-btn { transition: all 0.2s ease; cursor: pointer; font-family:'Inter',sans-serif; }
        .menu-add-btn:hover { transform:scale(1.05); }
        .menu-item-row-hover { transition: all 0.2s; border-radius:10px; }
        .menu-item-row-hover:hover { background: rgba(139,94,60,0.06)!important; }
        .nav-link-menu { transition:color 0.2s; }
        .nav-link-menu:hover { color:#3d2310!important; }
        
        /* Mobile Layout Fixes */
        @media (max-width: 768px) {
          .mobile-col { flex-direction: column !important; }
          .w-full-mobile { width: 100% !important; }
          .h-auto-mobile { 
            height: auto !important; 
            position: relative !important; 
            top: 0 !important; 
            border-right: none !important;
            border-bottom: 2px solid #ddd0bb;
            display: flex;
            flex-direction: row !important;
            overflow-x: auto;
            white-space: nowrap;
            padding: 12px 16px !important;
          }
          .h-auto-mobile::-webkit-scrollbar { display: none; }
          
          .h-auto-mobile > p { display: none; } /* hide 'Table of Contents' */
          .h-auto-mobile > div { display: none; } /* hide decorative lines/buttons */
          .menu-side-btn {
            display: inline-flex !important;
            width: auto !important;
            padding: 8px 16px !important;
            border-radius: 20px !important;
            background: rgba(139,94,60,0.1) !important;
            margin-right: 10px;
          }
          .menu-side-btn.active-cat {
            background: #3d2310 !important;
            color: #fff !important;
          }
          
          .mobile-padding { padding: 20px 16px 100px !important; }
        }
      `}</style>

      {/* ── Navbar ── */}
      <nav style={{ background:"#1a0e02", borderBottom:"1px solid rgba(255,255,255,0.08)", display:"flex", justifyContent:"space-between", alignItems:"center", padding:"0 40px", height:60, position:"sticky", top:0, zIndex:200 }}>
        <Link to="/" style={{ textDecoration:"none", display:"flex", alignItems:"center", gap:"8px" }}>
          <div style={{ width:32, height:32, borderRadius:"8px", background:"#c4a87a", display:"flex", alignItems:"center", justifyContent:"center" }}>🍽️</div>
          <span style={{ fontWeight:900, fontSize:"1.15rem", color:"#c4a87a", letterSpacing:"-0.4px" }}>Food<span style={{ color:"#E23744" }}>Stack</span></span>
        </Link>
        <div style={{ display:"flex", gap:"28px" }}>
          {[["Home","/"],["Orders","/home"],["Dashboard","/dashboard"],["Contact","/contact"]].map(([l,to]) => (
            <Link key={l} to={to} className="nav-link-menu" style={{ textDecoration:"none", color:"rgba(196,168,122,0.7)", fontWeight:600, fontSize:"0.87rem" }}>{l}</Link>
          ))}
        </div>
        <Link to="/home" style={{ textDecoration:"none" }}>
          <button style={{ padding:"8px 18px", background:"#c4a87a", color:"#1a0e02", border:"none", borderRadius:"9px", fontWeight:800, fontSize:"0.85rem", cursor:"pointer", display:"flex", alignItems:"center", gap:"6px", fontFamily:"'Inter',sans-serif" }}>
            🛒 Cart {cartCount > 0 && <span style={{ background:"#E23744", color:"#fff", borderRadius:"50%", width:18, height:18, display:"inline-flex", alignItems:"center", justifyContent:"center", fontSize:"0.7rem", fontWeight:900 }}>{cartCount}</span>}
          </button>
        </Link>
      </nav>

      {/* ── BOOK COVER (shown if not opened) ── */}
      {!coverOpen && (
        <div onClick={() => setCoverOpen(true)} style={{ display:"flex", alignItems:"center", justifyContent:"center", minHeight:"80vh", padding:"40px", cursor:"pointer" }}>
          <div className="menu-book-cover" style={{ width:"100%", maxWidth:"580px", borderRadius:"4px 20px 20px 4px", boxShadow:"inset -8px 0 20px rgba(0,0,0,0.4), 0 30px 80px rgba(0,0,0,0.5)", position:"relative" }}>
            <div className="book-spine" />
            <div style={{ position:"relative", zIndex:1, padding:"60px 40px", textAlign:"center" }}>
              <p style={{ color:"#c4a87a", fontSize:"0.78rem", letterSpacing:"4px", textTransform:"uppercase", marginBottom:"20px", fontWeight:600 }}>✦ Est. 2025 ✦</p>
              <div style={{ fontSize:"4rem", marginBottom:"16px" }}>🍽️</div>
              <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:"3rem", fontWeight:900, color:"#fff", letterSpacing:"-0.5px", marginBottom:"8px" }}>FOODSTACK</h1>
              <p style={{ color:"#c4a87a", fontSize:"0.88rem", letterSpacing:"3px", textTransform:"uppercase", marginBottom:"40px" }}>Restaurant Menu</p>
              <div style={{ border:"1px solid rgba(196,168,122,0.3)", borderRadius:"12px", padding:"16px 24px", background:"rgba(196,168,122,0.07)", marginBottom:"30px" }}>
                <p style={{ color:"rgba(255,255,255,0.75)", fontSize:"0.9rem", lineHeight:1.6, fontStyle:"italic" }}>
                  "Crafted with passion, served with love — discover the taste that brings people together."
                </p>
              </div>
              <div style={{ display:"inline-flex", alignItems:"center", gap:"10px", background:"#c4a87a", color:"#1a0e02", borderRadius:"50px", padding:"12px 28px", fontWeight:800, fontSize:"0.9rem", letterSpacing:"1px" }}>
                <span>Click to Open Menu</span>
                <span>→</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── OPEN BOOK ── */}
      {coverOpen && (
        <div className="page-revealing">
          {/* Search hero */}
          <div style={{ background:"linear-gradient(160deg,#1a0e02,#3d2310)", padding:"36px 40px 28px", textAlign:"center", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", inset:0, backgroundImage:"repeating-linear-gradient(90deg,rgba(196,168,122,0.03) 0px,rgba(196,168,122,0.03) 1px,transparent 1px,transparent 60px)", pointerEvents:"none" }} />
            <p style={{ color:"#c4a87a", fontSize:"0.78rem", letterSpacing:"4px", textTransform:"uppercase", marginBottom:"10px", position:"relative", zIndex:1 }}>✦ Restaurant Menu ✦</p>
            <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:"2.5rem", fontWeight:900, color:"#fff", letterSpacing:"-0.5px", marginBottom:"20px", position:"relative", zIndex:1 }}>What would you like?</h1>
            <div style={{ maxWidth:"460px", margin:"0 auto", display:"flex", background:"rgba(255,255,255,0.1)", backdropFilter:"blur(8px)", borderRadius:"12px", border:"1px solid rgba(196,168,122,0.3)", overflow:"hidden", position:"relative", zIndex:1 }}>
              <div style={{ display:"flex", alignItems:"center", padding:"0 14px", color:"#c4a87a" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              </div>
              <input placeholder="Search dishes..." value={searchText} onChange={e => setSearchText(e.target.value)} style={{ flex:1, border:"none", outline:"none", fontSize:"0.92rem", padding:"13px 0", background:"transparent", color:"#fff", fontFamily:"'Inter',sans-serif" }} />
              {searchText && <button onClick={() => setSearchText("")} style={{ background:"none", border:"none", padding:"0 14px", cursor:"pointer", color:"rgba(255,255,255,0.5)" }}>✕</button>}
            </div>
          </div>

          {/* Book body */}
          <div className="mobile-col" style={{ display:"flex", minHeight:"70vh", background:"#fdf6ee" }}>

            {/* ── LEFT: Table of Contents / Sidebar ── */}
            {!searchText && (
              <aside className="w-full-mobile h-auto-mobile" style={{ width:220, background:"linear-gradient(180deg,#f5ede0,#ede2d0)", borderRight:"2px solid #ddd0bb", position:"sticky", top:60, height:"calc(100vh - 60px)", overflowY:"auto", padding:"24px 0", flexShrink:0, boxShadow:"4px 0 12px rgba(0,0,0,0.05)" }}>
                {/* Spine decoration */}
                <div style={{ position:"absolute", left:0, top:0, bottom:0, width:6, background:"linear-gradient(180deg,#8B5E3C,#5C3A1E,#8B5E3C)" }} />
                <p style={{ fontSize:"0.65rem", fontWeight:700, color:"#8B5E3C", textTransform:"uppercase", letterSpacing:"2px", marginBottom:"14px", paddingLeft:"24px", paddingRight:"12px" }}>Table of Contents</p>
                {sections.map((type) => {
                  const meta = CATEGORY_META[type.toLowerCase()] || CATEGORY_META.other;
                  const isActive = activeSection === type;
                  return (
                    <button key={type} onClick={() => scrollToSection(type)} className={`menu-side-btn ${isActive ? "active-cat" : ""}`}
                      style={{ display:"flex", alignItems:"center", gap:"10px", padding:"10px 16px 10px 24px", borderRadius:0, color: isActive ? "#fff":"#5C3A1E", fontWeight: isActive ? 700:500, fontSize:"0.87rem", textAlign:"left" }}>
                      <span style={{ fontSize:"1.1rem" }}>{meta.icon}</span>
                      <span style={{ flex:1 }}>{meta.label}</span>
                      <span style={{ fontSize:"0.7rem", opacity:0.5 }}>{grouped[type]?.length}</span>
                    </button>
                  );
                })}
                <div style={{ padding:"20px 16px 0 24px", borderTop:"1px solid rgba(139,94,60,0.2)", marginTop:"14px" }}>
                  <Link to="/home" style={{ textDecoration:"none", display:"block", padding:"10px 14px", background:"#3d2310", color:"#c4a87a", borderRadius:"10px", fontWeight:800, fontSize:"0.82rem", textAlign:"center", letterSpacing:"0.5px" }}>
                    Order Now →
                  </Link>
                </div>
              </aside>
            )}

            {/* ── RIGHT: Menu Content ── */}
            <div className="mobile-padding w-full-mobile" style={{ flex:1, padding:"32px 40px 100px", maxWidth:"900px" }}>

              {loading && (
                <div style={{ textAlign:"center", padding:"60px" }}>
                  <div style={{ fontSize:"2.5rem", marginBottom:"12px" }}>🍽️</div>
                  <p style={{ color:"#8B5E3C", fontWeight:600 }}>Setting the table...</p>
                </div>
              )}

              {/* Search results */}
              {!loading && searchText && (
                <div>
                  <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.5rem", color:"#3d2310", marginBottom:"20px", fontWeight:900 }}>
                    Results for "{searchText}" · {filtered.length} dishes
                  </h2>
                  {filtered.length === 0 ? (
                    <div style={{ textAlign:"center", padding:"60px" }}>
                      <div style={{ fontSize:"3rem", marginBottom:"12px" }}>🔍</div>
                      <p style={{ color:"#8B5E3C" }}>No dishes match your search</p>
                    </div>
                  ) : (
                    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:"16px" }}>
                      {filtered.map((item, idx) => <MenuCard key={item._id} item={item} idx={idx} onAdd={handleAdd} added={addedItems[item._id]} />)}
                    </div>
                  )}
                </div>
              )}

              {/* Category sections */}
              {!loading && !searchText && Object.entries(grouped).map(([type, items]) => {
                const meta = CATEGORY_META[type.toLowerCase()] || CATEGORY_META.other;
                return (
                  <section key={type} id={`ms-${type}`} style={{ marginBottom:"52px" }}>
                    {/* Section header */}
                    <div style={{ marginBottom:"6px" }}>
                      <p style={{ fontSize:"0.7rem", color:"#c4a87a", letterSpacing:"3px", textTransform:"uppercase", fontWeight:700, marginBottom:"2px" }}>✦ {items.length} dishes ✦</p>
                    </div>
                    <div className="menu-section-divider">
                      <span className="menu-section-title-book">{meta.icon} {meta.label}</span>
                    </div>
                    <p style={{ color:"#8B5E3C", fontSize:"0.85rem", fontStyle:"italic", marginBottom:"20px", textAlign:"center" }}>{meta.desc}</p>

                    {/* Menu item rows */}
                    <div style={{ display:"flex", flexDirection:"column", gap:"0" }}>
                      {items.map((item, idx) => (
                        <MenuBookRow key={item._id} item={item} idx={idx} onAdd={handleAdd} added={addedItems[item._id]} />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <CartSidebar />
    </div>
  );
}

/* ── Menu Book Row (list view, real menu style) ── */
function MenuBookRow({ item, idx, onAdd, added }) {
  const [imgError, setImgError] = useState(false);
  const tag = getTag(item, idx);

  return (
    <div className="menu-item-book menu-item-row-hover" style={{ display:"flex", alignItems:"center", gap:"16px", padding:"14px 10px" }}>
      {/* Thumb image */}
      <div style={{ width:72, height:72, borderRadius:"12px", overflow:"hidden", flexShrink:0, border:"1.5px solid #e8d8c0" }}>
        {!imgError ? (
          <img src={item.image} alt={item.name} onError={() => setImgError(true)} style={{ width:"100%", height:"100%", objectFit:"cover" }} />
        ) : (
          <div style={{ width:"100%", height:"100%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"2rem", background:"#f5ede0" }}>🍽️</div>
        )}
      </div>

      {/* Info */}
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"3px" }}>
          {/* Veg indicator */}
          <div style={{ width:14, height:14, border:"2px solid #15803d", borderRadius:"3px", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <div style={{ width:7, height:7, borderRadius:"50%", background:"#15803d" }} />
          </div>
          <span style={{ fontWeight:800, fontSize:"0.95rem", color:"#1a0e02", letterSpacing:"-0.2px" }}>{item.name}</span>
          {tag && (
            <span style={{ fontSize:"0.68rem", fontWeight:700, padding:"2px 7px", borderRadius:"5px", background:tag.bg, color:tag.color, border:`1px solid ${tag.color}33` }}>{tag.label}</span>
          )}
        </div>
        <p style={{ color:"#8B5E3C", fontSize:"0.8rem", lineHeight:1.5, margin:0, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", maxWidth:"380px" }}>{item.description}</p>
        <div style={{ display:"flex", alignItems:"center", gap:"12px", marginTop:"5px" }}>
          <span style={{ fontSize:"0.72rem", color:"#aaa", display:"flex", alignItems:"center", gap:"3px" }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#c4a87a" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>
            25–35 min
          </span>
          <span style={{ color:"#f59e0b", fontSize:"0.72rem", fontWeight:700 }}>★ {item.rating || "4.2"}</span>
        </div>
      </div>

      {/* Price + Dotted line + Add */}
      <div style={{ display:"flex", alignItems:"center", gap:"16px", flexShrink:0 }}>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.1rem", fontWeight:900, color:"#1a0e02" }}>₹{item.price}</div>
        </div>
        <button className="menu-add-btn" onClick={() => onAdd(item)} style={{
          padding:"7px 16px",
          background: added ? "#15803d" : "#fff",
          color: added ? "#fff" : "#3d2310",
          border: added ? "1.5px solid #15803d" : "1.5px solid #c4a87a",
          borderRadius:"8px",
          fontWeight:700, fontSize:"0.83rem",
          display:"flex", alignItems:"center", gap:"5px"
        }}>
          {added ? (
            <><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20,6 9,17 4,12"/></svg> Added</>
          ) : (
            <><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> Add</>
          )}
        </button>
      </div>
    </div>
  );
}

/* ── Menu Card (for search results grid view) ── */
function MenuCard({ item, idx, onAdd, added }) {
  const [imgError, setImgError] = useState(false);
  const tag = getTag(item, idx);

  return (
    <div className="rainbow-card" style={{ background:"#fff", border:"1.5px solid #e8d8c0", borderRadius:"16px", overflow:"hidden", transition:"all 0.25s ease" }}
      onMouseEnter={e=>{ e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow="0 12px 30px rgba(0,0,0,0.1)"; }}
      onMouseLeave={e=>{ e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow=""; }}>
      <div style={{ height:150, background:"#f5ede0", overflow:"hidden", position:"relative" }}>
        {!imgError ? (
          <img src={item.image} alt={item.name} onError={() => setImgError(true)} style={{ width:"100%", height:"100%", objectFit:"cover" }} />
        ) : (
          <div style={{ width:"100%", height:"100%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"3rem" }}>🍽️</div>
        )}
        {tag && <span style={{ position:"absolute", top:10, left:10, fontSize:"0.68rem", fontWeight:700, padding:"3px 8px", borderRadius:"6px", background:tag.bg, color:tag.color }}>{tag.label}</span>}
        <span style={{ position:"absolute", top:10, right:10, background:"rgba(255,255,255,0.95)", borderRadius:"8px", padding:"3px 8px", fontSize:"0.75rem", fontWeight:800, color:"#1a0e02" }}>★ {item.rating || "4.2"}</span>
      </div>
      <div style={{ padding:"14px 16px" }}>
        <h3 style={{ fontFamily:"'Playfair Display',serif", fontWeight:900, fontSize:"1rem", color:"#1a0e02", marginBottom:"6px" }}>{item.name}</h3>
        <p style={{ color:"#8B5E3C", fontSize:"0.8rem", lineHeight:1.5, marginBottom:"14px", display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden" }}>{item.description}</p>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.1rem", fontWeight:900, color:"#1a0e02" }}>₹{item.price}</span>
          <button className="menu-add-btn" onClick={() => onAdd(item)} style={{ padding:"7px 16px", background: added?"#15803d":"#fff", color: added?"#fff":"#3d2310", border: added?"1.5px solid #15803d":"1.5px solid #c4a87a", borderRadius:"8px", fontWeight:700, fontSize:"0.83rem", display:"flex", alignItems:"center", gap:"5px" }}>
            {added ? "✓ Added" : "+ Add"}
          </button>
        </div>
      </div>
    </div>
  );
}
