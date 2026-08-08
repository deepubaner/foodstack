import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import useRainbowBorder from "../hooks/useRainbowBorder";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "Orders", to: "/home" },
  { label: "Dashboard", to: "/dashboard" },
  { label: "Contact", to: "/contact" },
];

const FEATURES = [
  { icon: "⚡", title: "30-min Delivery", desc: "Lightning-fast delivery to your doorstep, guaranteed every time." },
  { icon: "🛡️", title: "100% Safe", desc: "Hygienic packaging and contactless delivery with every order." },
  { icon: "🍴", title: "500+ Dishes", desc: "Curated restaurants with hundreds of fresh options daily." },
  { icon: "🎁", title: "Loyalty Rewards", desc: "Earn points on every order and redeem for free meals." },
];

const STATS = [
  { value: "50K+", label: "Happy Customers" },
  { value: "500+", label: "Menu Items" },
  { value: "30 min", label: "Avg Delivery" },
  { value: "4.8★", label: "App Rating" },
];

const TESTIMONIALS = [
  { name: "Priya Sharma", role: "Regular Customer", text: "FoodStack has completely changed how I order food. The quality is amazing and delivery is always on time!", avatar: "P" },
  { name: "Rahul Mehta", role: "Food Blogger", text: "I've tried every food app out there. FoodStack stands apart — the variety and freshness is unmatched.", avatar: "R" },
  { name: "Ananya Singh", role: "Office Professional", text: "Perfect for lunch orders at work. The team meals feature saves me so much time every day.", avatar: "A" },
];

const QUOTES = [
  { text: "We don't just serve food — we serve memories, crafted with love, fire, and the finest ingredients.", author: "— FoodStack Kitchen Philosophy", icon: "🍽️" },
  { text: "Every dish tells a story. We make sure yours is worth telling twice.", author: "— Our Head Chef", icon: "👨‍🍳" },
  { text: "Good food is the foundation of genuine happiness. We build it, one meal at a time.", author: "— FoodStack Founders", icon: "❤️" },
  { text: "Freshness is not a feature — it's a promise we make with every order, every day.", author: "— FoodStack Quality Pledge", icon: "✨" },
];

export default function LandingPage() {
  const [activeCategory, setActiveCategory] = useState("Burger");
  const [scrollY, setScrollY] = useState(0);
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("foodstackUser") || "null");
  useRainbowBorder();

  const categories = [
    { name: "Burger", icon: "🍔" },
    { name: "Pizza", icon: "🍕" },
    { name: "Biryani", icon: "🍛" },
    { name: "Salad", icon: "🥗" },
    { name: "Dessert", icon: "🍰" },
    { name: "Drinks", icon: "🥤" },
  ];

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ background: "#fff", fontFamily: "'Inter', sans-serif", overflowX: "hidden" }}>

      {/* ── Navbar ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 48px", height: 64,
        background: scrollY > 40 ? "rgba(255,255,255,0.97)" : "transparent",
        borderBottom: scrollY > 40 ? "1px solid #f0f0f0" : "none",
        backdropFilter: scrollY > 40 ? "blur(12px)" : "none",
        boxShadow: scrollY > 40 ? "0 2px 20px rgba(0,0,0,0.06)" : "none",
        transition: "all 0.35s ease"
      }}>
        <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: 34, height: 34, borderRadius: "9px", background: "#0a0a0a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem" }}>🍽️</div>
          <span style={{ fontWeight: 900, fontSize: "1.25rem", color: scrollY > 40 ? "#0a0a0a" : "#fff", letterSpacing: "-0.5px", transition: "color 0.3s" }}>
            Food<span style={{ color: "#E23744" }}>Stack</span>
          </span>
        </Link>
        <div style={{ display: "flex", gap: "32px" }}>
          {NAV_LINKS.map(({ label, to }) => (
            <Link key={label} to={to} style={{
              textDecoration: "none",
              color: scrollY > 40 ? (location.pathname === to ? "#0a0a0a" : "#777") : "rgba(255,255,255,0.75)",
              fontWeight: 600, fontSize: "0.88rem", transition: "color 0.2s"
            }}>{label}</Link>
          ))}
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <Link to="/login" style={{ textDecoration: "none" }}>
            <button style={{ padding: "9px 20px", background: "transparent", border: `1.5px solid ${scrollY > 40 ? "#e0e0e0" : "rgba(255,255,255,0.3)"}`, borderRadius: "10px", color: scrollY > 40 ? "#0a0a0a" : "#fff", fontWeight: 700, fontSize: "0.87rem", cursor: "pointer", transition: "all 0.3s", fontFamily: "'Inter',sans-serif" }}>Login</button>
          </Link>
          <Link to="/home" style={{ textDecoration: "none" }}>
            <button style={{ padding: "9px 22px", background: "#fff", border: "none", borderRadius: "10px", color: "#0a0a0a", fontWeight: 800, fontSize: "0.87rem", cursor: "pointer", boxShadow: "0 2px 12px rgba(0,0,0,0.15)", fontFamily: "'Inter',sans-serif" }}>Order Now →</button>
          </Link>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="mobile-padding" style={{ minHeight: "100vh", background: "#0a0a0a", display: "flex", alignItems: "center", padding: "80px 48px 60px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "32px 32px", pointerEvents: "none" }} />
        {["🍕","🍔","🍜","🌮","🍰","🥗","🍣","🥘"].map((e, i) => (
          <div key={i} style={{ position:"absolute", fontSize:`${2+(i%3)*0.6}rem`, opacity:0.1, pointerEvents:"none", top:`${10+(i*11)%80}%`, left:`${5+(i*13)%90}%`, animation:`floatBob ${8+i*1.5}s ease-in-out infinite`, animationDelay:`${i*0.8}s` }}>{e}</div>
        ))}
        <div className="desktop-grid" style={{ maxWidth:"1200px", margin:"0 auto", width:"100%", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"60px", alignItems:"center", position:"relative", zIndex:1 }}>
          <div className="mobile-text-center" style={{ animation:"slideLeft 0.8s ease both" }}>
            <div style={{ display:"inline-flex", alignItems:"center", gap:"8px", background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:"50px", padding:"6px 16px", marginBottom:"24px" }}>
              <span style={{ width:8, height:8, borderRadius:"50%", background:"#22c55e", display:"inline-block", animation:"livePulse 2s infinite" }} />
              <span style={{ color:"rgba(255,255,255,0.7)", fontSize:"0.82rem", fontWeight:600 }}>Open now · Delivery available</span>
            </div>
            <h1 style={{ fontSize:"clamp(2.8rem,6vw,5rem)", fontWeight:900, color:"#fff", lineHeight:1.05, letterSpacing:"-2px", marginBottom:"20px" }}>
              The best<br /><span style={{ color:"#E23744" }}>delicious food</span><br />delivered fast
            </h1>
            <p style={{ color:"rgba(255,255,255,0.5)", fontSize:"1.05rem", lineHeight:1.7, marginBottom:"36px", maxWidth:"420px" }}>
              Order from hundreds of local restaurants with real-time tracking and guaranteed 30-minute delivery.
            </p>
            <div style={{ display:"flex", gap:"8px", marginBottom:"36px", flexWrap:"wrap" }}>
              {categories.map((cat) => (
                <button key={cat.name} onClick={() => setActiveCategory(cat.name)} style={{ display:"flex", alignItems:"center", gap:"6px", padding:"9px 16px", background: activeCategory===cat.name ? "#fff":"rgba(255,255,255,0.06)", border: activeCategory===cat.name ? "none":"1px solid rgba(255,255,255,0.12)", borderRadius:"50px", color: activeCategory===cat.name ? "#0a0a0a":"rgba(255,255,255,0.65)", fontWeight: activeCategory===cat.name ? 800:500, fontSize:"0.85rem", cursor:"pointer", transition:"all 0.2s", fontFamily:"'Inter',sans-serif" }}>
                  <span>{cat.icon}</span><span>{cat.name}</span>
                </button>
              ))}
            </div>
            <div style={{ display:"flex", gap:"14px" }}>
              <Link to="/home" style={{ textDecoration:"none" }}>
                <button style={{ padding:"15px 34px", background:"#fff", color:"#0a0a0a", border:"none", borderRadius:"12px", fontWeight:800, fontSize:"1rem", cursor:"pointer", display:"flex", alignItems:"center", gap:"8px", transition:"all 0.2s", fontFamily:"'Inter',sans-serif" }}>
                  Order Now <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>
                </button>
              </Link>
              <Link to="/menu" style={{ textDecoration:"none" }}>
                <button style={{ padding:"15px 28px", background:"transparent", border:"1.5px solid rgba(255,255,255,0.25)", borderRadius:"12px", color:"#fff", fontWeight:700, fontSize:"0.95rem", cursor:"pointer", fontFamily:"'Inter',sans-serif" }}>View Menu</button>
              </Link>
            </div>
            <div style={{ display:"flex", gap:"10px", marginTop:"36px" }}>
              {[["fab fa-whatsapp","https://wa.me/+917876784076"],["fab fa-linkedin-in","https://www.linkedin.com/in/gagandeep1894"],["fab fa-instagram","https://www.instagram.com/deepubaner_3700"]].map(([cls,href],i) => (
                <a key={i} href={href} style={{ width:40, height:40, borderRadius:"10px", background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.12)", display:"flex", alignItems:"center", justifyContent:"center", color:"rgba(255,255,255,0.7)", textDecoration:"none", fontSize:"1rem", transition:"all 0.2s" }}>
                  <i className={cls} />
                </a>
              ))}
            </div>
          </div>
          <div className="hide-on-mobile" style={{ display:"flex", flexDirection:"column", gap:"16px", alignItems:"center", animation:"slideRight 0.8s ease both" }}>
            <div style={{ width:320, height:320, borderRadius:"50%", background:"linear-gradient(145deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))", border:"2px solid rgba(255,255,255,0.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"8rem", position:"relative", boxShadow:"0 0 80px rgba(226,55,68,0.15)", animation:"floatBob 6s ease-in-out infinite" }}>
              {categories.find(c=>c.name===activeCategory)?.icon||"🍔"}
              <div style={{ position:"absolute", top:"15%", right:"-10px", background:"#E23744", color:"#fff", borderRadius:"14px", padding:"8px 14px", textAlign:"center", boxShadow:"0 8px 20px rgba(226,55,68,0.4)" }}>
                <div style={{ fontSize:"1.3rem", fontWeight:900 }}>30%</div>
                <div style={{ fontSize:"0.7rem", fontWeight:700, letterSpacing:"1px" }}>OFF</div>
              </div>
              <div style={{ position:"absolute", bottom:"10%", left:"-20px", background:"#fff", color:"#0a0a0a", borderRadius:"14px", padding:"10px 14px", display:"flex", alignItems:"center", gap:"8px", boxShadow:"0 8px 20px rgba(0,0,0,0.3)" }}>
                <span style={{ fontSize:"1.4rem" }}>⚡</span>
                <div><div style={{ fontSize:"0.82rem", fontWeight:800 }}>30 min</div><div style={{ fontSize:"0.7rem", color:"#888" }}>delivery</div></div>
              </div>
            </div>
            <div style={{ display:"flex", gap:"12px", marginTop:"8px" }}>
              {["🍅","🌿","🧀","🌶️","🥚"].map((ing,i) => (
                <div key={i} style={{ width:48, height:48, borderRadius:"14px", background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.4rem", animation:`floatBob ${5+i}s ease-in-out infinite`, animationDelay:`${i*0.5}s` }}>{ing}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Marquee ── */}
      <div style={{ background:"#0a0a0a", borderTop:"1px solid rgba(255,255,255,0.06)", padding:"14px 0", overflow:"hidden" }}>
        <div className="marquee-track">
          {[...Array(2)].map((_,j) => (
            <div key={j} style={{ display:"flex", gap:"40px", paddingRight:"40px" }}>
              {["🍕 Pizza","🍔 Burgers","🍛 Biryani","🍣 Sushi","🌮 Tacos","🍰 Desserts","🥗 Salads","🍜 Noodles","🥘 Curries","🍖 BBQ"].map((item,i) => (
                <span key={i} style={{ color:"rgba(255,255,255,0.4)", fontWeight:700, fontSize:"0.88rem", whiteSpace:"nowrap", letterSpacing:"1px" }}>{item} &nbsp; ✦</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── Stats ── */}
      <section className="mobile-padding" style={{ background:"#fafafa", padding:"60px 48px", borderBottom:"1px solid #f0f0f0" }}>
        <div className="desktop-grid-2" style={{ maxWidth:"900px", margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"20px" }}>
          {STATS.map((s,i) => (
            <div key={i} className="rainbow-card" style={{ background:"#fff", border:"1.5px solid #f0f0f0", borderRadius:"16px", padding:"28px 20px", textAlign:"center", cursor:"default", transition:"transform 0.25s, box-shadow 0.25s" }}
              onMouseEnter={e => { e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow="0 12px 30px rgba(0,0,0,0.08)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow=""; }}>
              <div style={{ fontSize:"2rem", fontWeight:900, color:"#0a0a0a", letterSpacing:"-1px" }}>{s.value}</div>
              <div style={{ fontSize:"0.82rem", color:"#888", fontWeight:600, marginTop:"4px" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section className="mobile-padding" style={{ padding:"90px 48px", background:"#fff" }}>
        <div style={{ maxWidth:"1100px", margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:"56px" }}>
            <p style={{ color:"#E23744", fontWeight:700, fontSize:"0.85rem", letterSpacing:"2px", textTransform:"uppercase", marginBottom:"10px" }}>Why FoodStack</p>
            <h2 style={{ fontSize:"clamp(2rem,4vw,3rem)", fontWeight:900, color:"#0a0a0a", letterSpacing:"-1px" }}>Everything you need,<br />in one app</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:"24px" }}>
            {FEATURES.map((f,i) => (
              <div key={i} className="rainbow-card" style={{ background:"#fafafa", border:"1.5px solid #f0f0f0", borderRadius:"20px", padding:"32px 24px", transition:"all 0.3s ease", cursor:"default" }}
                onMouseEnter={e=>{ e.currentTarget.style.transform="translateY(-6px)"; e.currentTarget.style.boxShadow="0 16px 40px rgba(0,0,0,0.1)"; }}
                onMouseLeave={e=>{ e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow=""; }}>
                <div style={{ fontSize:"2.2rem", marginBottom:"16px" }}>{f.icon}</div>
                <h3 style={{ fontWeight:800, fontSize:"1.05rem", color:"#0a0a0a", marginBottom:"8px" }}>{f.title}</h3>
                <p style={{ color:"#888", fontSize:"0.88rem", lineHeight:1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>

          {/* ── TV QUOTE BOX ── */}
          <TVQuoteBox />
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="mobile-padding" style={{ padding:"90px 48px", background:"#0a0a0a" }}>
        <div style={{ maxWidth:"1100px", margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:"56px" }}>
            <p style={{ color:"#E23744", fontWeight:700, fontSize:"0.85rem", letterSpacing:"2px", textTransform:"uppercase", marginBottom:"10px" }}>Reviews</p>
            <h2 style={{ fontSize:"clamp(2rem,4vw,2.8rem)", fontWeight:900, color:"#fff", letterSpacing:"-1px" }}>Loved by food lovers</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:"20px" }}>
            {TESTIMONIALS.map((t,i) => (
              <div key={i} className="rainbow-card" style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"20px", padding:"28px", transition:"all 0.3s" }}
                onMouseEnter={e=>{ e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.background="rgba(255,255,255,0.08)"; }}
                onMouseLeave={e=>{ e.currentTarget.style.transform=""; e.currentTarget.style.background="rgba(255,255,255,0.05)"; }}>
                <div style={{ color:"#f59e0b", fontSize:"1.1rem", marginBottom:"14px", letterSpacing:"2px" }}>★★★★★</div>
                <p style={{ color:"rgba(255,255,255,0.75)", fontSize:"0.92rem", lineHeight:1.7, marginBottom:"20px" }}>"{t.text}"</p>
                <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
                  <div style={{ width:42, height:42, borderRadius:"50%", background:"#E23744", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:"1rem" }}>{t.avatar}</div>
                  <div>
                    <div style={{ color:"#fff", fontWeight:700, fontSize:"0.92rem" }}>{t.name}</div>
                    <div style={{ color:"rgba(255,255,255,0.4)", fontSize:"0.78rem" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="mobile-padding" style={{ padding:"90px 48px", background:"#fff", textAlign:"center" }}>
        <div style={{ maxWidth:"700px", margin:"0 auto" }}>
          <h2 style={{ fontSize:"clamp(2rem,5vw,3.2rem)", fontWeight:900, color:"#0a0a0a", letterSpacing:"-1.5px", marginBottom:"16px" }}>
            Ready to order your<br />favourite meal?
          </h2>
          <p style={{ color:"#888", fontSize:"1rem", marginBottom:"36px" }}>Join 50,000+ customers who order with FoodStack every day.</p>
          <div style={{ display:"flex", justifyContent:"center", gap:"14px", flexWrap:"wrap" }}>
            <Link to="/home" style={{ textDecoration:"none" }}>
              <button style={{ padding:"16px 42px", background:"#0a0a0a", color:"#fff", border:"none", borderRadius:"14px", fontWeight:800, fontSize:"1.05rem", cursor:"pointer", transition:"all 0.2s", fontFamily:"'Inter',sans-serif" }}>
                Start Ordering Now →
              </button>
            </Link>
            <Link to="/menu" style={{ textDecoration:"none" }}>
              <button style={{ padding:"16px 34px", background:"#fff", color:"#0a0a0a", border:"1.5px solid #e0e0e0", borderRadius:"14px", fontWeight:700, fontSize:"1rem", cursor:"pointer", fontFamily:"'Inter',sans-serif" }}>
                Browse Menu
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ background:"#0a0a0a", padding:"40px 48px", borderTop:"1px solid rgba(255,255,255,0.06)", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"16px" }}>
        <span style={{ fontWeight:900, fontSize:"1.1rem", color:"#fff" }}>Food<span style={{ color:"#E23744" }}>Stack</span></span>
        <div style={{ display:"flex", gap:"24px" }}>
          {NAV_LINKS.map(l => (
            <Link key={l.label} to={l.to} style={{ color:"rgba(255,255,255,0.4)", fontSize:"0.85rem", fontWeight:600, textDecoration:"none", transition:"color 0.2s" }}>{l.label}</Link>
          ))}
        </div>
        <span style={{ color:"rgba(255,255,255,0.3)", fontSize:"0.8rem" }}>© 2025 FoodStack. All rights reserved.</span>
      </footer>
    </div>
  );
}

/* ══════════════════════════════════════════
   TV STATIC QUOTE BOX
   ══════════════════════════════════════════ */
function TVQuoteBox() {
  const [activeQuote, setActiveQuote] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [visible, setVisible] = useState(false);
  const [showStatic, setShowStatic] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); setShowStatic(true); setTimeout(() => setShowStatic(false), 900); } },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const timer = setInterval(() => {
      setShowStatic(true);
      setTimeout(() => {
        setActiveQuote(prev => (prev + 1) % QUOTES.length);
        setAnimKey(k => k + 1);
        setTimeout(() => setShowStatic(false), 900);
      }, 200);
    }, 4500);
    return () => clearInterval(timer);
  }, [visible]);

  const q = QUOTES[activeQuote];

  return (
    <div ref={ref} style={{ marginTop: "60px" }}>
      <div className="rainbow-card" style={{
        background: "#0a0a0a",
        borderRadius: "24px",
        padding: "52px 60px",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 16px 50px rgba(0,0,0,0.12)",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.4s",
      }}>
        {/* TV Scanlines overlay */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10,
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)",
          borderRadius: "24px",
        }} />

        {/* Moving scan line */}
        {showStatic && (
          <div style={{
            position: "absolute", left: 0, right: 0, height: "3px",
            background: "rgba(255,255,255,0.4)",
            zIndex: 11, pointerEvents: "none",
            animation: "scanLine 0.9s linear both",
            boxShadow: "0 0 10px rgba(255,255,255,0.6), 0 0 30px rgba(255,255,255,0.2)"
          }} />
        )}

        {/* Static noise flash */}
        {showStatic && (
          <div style={{
            position: "absolute", inset: 0, zIndex: 9, borderRadius: "24px",
            background: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.15'/%3E%3C/svg%3E\")",
            opacity: 0.35,
            mixBlendMode: "screen",
            animation: "staticNoise 0.1s steps(1) infinite",
            pointerEvents: "none"
          }} />
        )}

        {/* Decorative large quote mark */}
        <div style={{ position:"absolute", top:"-20px", left:"32px", fontSize:"14rem", lineHeight:1, color:"rgba(255,255,255,0.03)", fontFamily:"Georgia,serif", fontWeight:900, userSelect:"none", pointerEvents:"none" }}>"</div>

        {/* Red accent bar */}
        <div style={{ position:"absolute", left:0, top:"50%", transform:"translateY(-50%)", width:5, height:"60%", background:"#E23744", borderRadius:"0 4px 4px 0" }} />

        {/* Content */}
        <div style={{ position:"relative", zIndex:5, display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center", gap:"24px" }}>
          <div key={`icon-${animKey}`} style={{ fontSize:"2.8rem", animation: showStatic ? "none" : "scaleIn 0.5s ease both", filter:"drop-shadow(0 4px 12px rgba(226,55,68,0.3))" }}>
            {q.icon}
          </div>
          <blockquote key={`text-${animKey}`} style={{
            margin:0,
            fontSize:"clamp(1.1rem,2.5vw,1.5rem)", fontWeight:700,
            color:"#fff", lineHeight:1.65, letterSpacing:"-0.3px",
            maxWidth:"720px",
            animation: showStatic ? "none" : "tvStatic 0.9s cubic-bezier(0.22,1,0.36,1) both",
          }}>
            "{q.text}"
          </blockquote>
          <p key={`author-${animKey}`} style={{
            margin:0, color:"rgba(255,255,255,0.45)", fontSize:"0.88rem",
            fontWeight:600, letterSpacing:"0.5px",
            animation: showStatic ? "none" : "fadeUp 0.6s 0.3s ease both",
          }}>
            {q.author}
          </p>

          {/* Dot indicators */}
          <div style={{ display:"flex", gap:"8px", marginTop:"8px" }}>
            {QUOTES.map((_,i) => (
              <button key={i} onClick={() => { setShowStatic(true); setTimeout(() => { setActiveQuote(i); setAnimKey(k=>k+1); setTimeout(() => setShowStatic(false), 900); }, 200); }} style={{ width: i===activeQuote ? 24:8, height:8, borderRadius:4, background: i===activeQuote ? "#E23744":"rgba(255,255,255,0.2)", border:"none", cursor:"pointer", padding:0, transition:"all 0.35s cubic-bezier(0.4,0,0.2,1)" }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
