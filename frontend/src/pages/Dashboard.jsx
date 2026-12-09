import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import useRainbowBorder from "../hooks/useRainbowBorder";

const QUICK_ACTIONS = [
  { icon: "🛒", label: "Order Food", to: "/home", color: "#0a0a0a" },
  { icon: "📋", label: "View Menu", to: "/menu", color: "#0a0a0a" },
  { icon: "📞", label: "Contact Us", to: "/contact", color: "#0a0a0a" },
];

const WEEKLY = [
  { day: "Mon", orders: 2 },
  { day: "Tue", orders: 4 },
  { day: "Wed", orders: 1 },
  { day: "Thu", orders: 6 },
  { day: "Fri", orders: 3 },
  { day: "Sat", orders: 8 },
  { day: "Sun", orders: 5 },
];

const MOCK_ORDERS = [
  { id: "#FS-59312", date: "Today, 10:24 AM", items: "2× Margherita Pizza, 1× Gulab Jamun", total: 620, status: "Delivered" },
  { id: "#FS-59245", date: "Yesterday, 8:45 PM", items: "1× Butter Chicken, 2× Garlic Naan", total: 470, status: "Delivered" },
  { id: "#FS-59100", date: "2 days ago", items: "1× Veg Biryani, 1× Mango Lassi", total: 320, status: "Delivered" },
];

const POPULAR_ITEMS = [
  { name: "Butter Chicken", orders: 128, icon: "🍛", growth: "+12%" },
  { name: "Margherita Pizza", orders: 97, icon: "🍕", growth: "+8%" },
  { name: "Chicken Biryani", orders: 84, icon: "🍲", growth: "+5%" },
  { name: "Veg Burger", orders: 71, icon: "🍔", growth: "+15%" },
];

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("foodstackUser") || "null");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        let res;
        try {
          // Try local first
          res = await axios.get("http://localhost:5000/api/orders", { timeout: 3000 });
        } catch (localError) {
          console.log("Local backend not available, trying remote...");
          // Fallback to remote
          res = await axios.get("https://foodstack-backend-x95p.onrender.com/api/orders", { timeout: 10000 });
        }
        
        setOrders(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
        setLoading(false);
      }
    };
    
    fetchOrders();
  }, []);

  const totalOrders = orders.length + 14;
  const totalSpent = orders.reduce((s, o) => s + (o.total || 0), 0) + 3420;
  const loyaltyPoints = Math.round(totalSpent * 0.1) + 342;
  const avgOrder = Math.round(totalSpent / totalOrders);
  const maxBar = Math.max(...WEEKLY.map(d => d.orders));

  const allOrders = [
    ...orders.map(o => ({
      id: "#" + o._id.slice(-8).toUpperCase(),
      date: o.date ? new Date(o.date).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "Recent",
      items: o.items?.map(i => `${i.qty}× ${i.name}`).join(", ") || "Custom",
      total: o.total,
      status: "Delivered"
    })),
    ...MOCK_ORDERS
  ];

  return (
    <div style={{ background: "#fafafa", minHeight: "100vh", fontFamily: "'Inter', 'Outfit', sans-serif" }}>
      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        @keyframes countUp { from { opacity:0; transform:scale(0.8); } to { opacity:1; transform:scale(1); } }
        @keyframes barGrow { from { height:0; } to { } }
        @keyframes slideIn { from { opacity:0; transform:translateX(-20px); } to { opacity:1; transform:translateX(0); } }
        .fade-up { animation: fadeUp 0.5s ease both; }
        .slide-in { animation: slideIn 0.4s ease both; }
        .stat-card-dash { transition: all 0.25s ease; cursor: default; }
        .stat-card-dash:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(0,0,0,0.1)!important; }
        .order-row { transition: background 0.2s ease; }
        .order-row:hover { background: #f8f8f8!important; }
        .action-btn-dash { transition: all 0.2s ease; }
        .action-btn-dash:hover { transform: translateY(-3px); box-shadow: 0 8px 20px rgba(0,0,0,0.15)!important; }
        .tab-btn { transition: all 0.2s ease; }
        .popular-row { transition: all 0.2s; }
        .popular-row:hover { background:#f5f5f5!important; }
        .nav-dash-link { transition: color 0.2s; }
        .nav-dash-link:hover { color: #0a0a0a!important; }
      `}</style>

      {/* ── Navbar ── */}
      <nav className="fs-navbar" style={{ background: "#fff", borderBottom: "1px solid #f0f0f0", position: "sticky", top: 0, zIndex: 100, display: "flex", justifyContent: "space-between", alignItems: "center", height: 60 }}>
        <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{ width: 32, height: 32, borderRadius: "8px", background: "#0a0a0a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem" }}>🍽️</div>
          <span className="hide-on-mobile" style={{ fontWeight: 900, fontSize: "1.15rem", color: "#0a0a0a" }}>Food<span style={{ color: "#E23744" }}>Stack</span></span>
        </Link>

        <div className="hide-on-mobile" style={{ display: "flex", gap: "6px" }}>
          {[["overview", "Overview"], ["orders", "Orders"], ["analytics", "Analytics"]].map(([key, label]) => (
            <button key={key} onClick={() => setActiveTab(key)} className="tab-btn" style={{
              padding: "7px 16px", border: "none", borderRadius: "8px",
              background: activeTab === key ? "#0a0a0a" : "transparent",
              color: activeTab === key ? "#fff" : "#888",
              fontWeight: 600, fontSize: "0.85rem", cursor: "pointer"
            }}>
              {label}
            </button>
          ))}
        </div>

        <div className="hide-on-mobile" style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          {[["home", "Orders"], ["contact", "Contact"]].map(([to, label]) => (
            <Link key={to} to={`/${to}`} className="nav-dash-link" style={{ textDecoration: "none", color: "#888", fontWeight: 600, fontSize: "0.85rem" }}>{label}</Link>
          ))}
          {user ? (
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: 34, height: 34, borderRadius: "50%", background: "#0a0a0a", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "0.85rem" }}>
                {(user.name || user.email || "U")[0].toUpperCase()}
              </div>
              <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "#0a0a0a" }}>{user.name || "User"}</span>
            </div>
          ) : (
            <Link to="/login" style={{ textDecoration: "none" }}>
              <button style={{ padding: "8px 16px", background: "#0a0a0a", color: "#fff", border: "none", borderRadius: "8px", fontWeight: 700, fontSize: "0.85rem", cursor: "pointer" }}>Login</button>
            </Link>
          )}
        </div>
      </nav>

      <div className="mobile-padding" style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px 40px 60px" }}>

        {/* ── Page Header ── */}
        <div className="fade-up" style={{ marginBottom: "32px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <h1 style={{ fontSize: "1.9rem", fontWeight: 900, color: "#0a0a0a", letterSpacing: "-0.7px", margin: "0 0 4px" }}>
              {user ? `Welcome back, ${user.name || "Foodie"} 👋` : "Dashboard"}
            </h1>
            <p style={{ color: "#888", fontSize: "0.9rem", margin: 0 }}>Here's what's happening with your account today.</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "50px", padding: "8px 14px" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", display: "inline-block", boxShadow: "0 0 6px #22c55e" }} />
            <span style={{ color: "#15803d", fontWeight: 700, fontSize: "0.8rem" }}>System Live</span>
          </div>
        </div>

        {/* ── Stats Grid ── */}
        <div className="fade-up" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "28px" }}>
          {[
            { label: "Total Orders", value: totalOrders, sub: "+18% this month", icon: "📦", color: "#fff0f0", iconColor: "#E23744" },
            { label: "Total Spent", value: `₹${totalSpent.toLocaleString()}`, sub: "+12% from average", icon: "💳", color: "#f0f4ff", iconColor: "#4f46e5" },
            { label: "Reward Points", value: loyaltyPoints, sub: "Gold Member", icon: "⭐", color: "#fffbf0", iconColor: "#f59e0b" },
            { label: "Avg. Order Value", value: `₹${avgOrder}`, sub: "Per order", icon: "📊", color: "#f0fdf4", iconColor: "#22c55e" },
          ].map((stat, i) => (
            <div key={i} className="stat-card-dash fade-up" style={{ animationDelay: `${i * 0.08}s`, background: "#fff", border: "1.5px solid #f0f0f0", borderRadius: "16px", padding: "22px 20px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: "0.5px" }}>{stat.label}</span>
                <div style={{ width: 36, height: 36, borderRadius: "10px", background: stat.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem" }}>{stat.icon}</div>
              </div>
              <div style={{ fontSize: "1.9rem", fontWeight: 900, color: "#0a0a0a", letterSpacing: "-0.5px" }}>{stat.value}</div>
              <div style={{ fontSize: "0.78rem", color: "#22c55e", fontWeight: 600 }}>↑ {stat.sub}</div>
            </div>
          ))}
        </div>

        {/* ── Main Grid: Chart + Loyalty ── */}
        <div className="desktop-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "20px", marginBottom: "20px" }}>

          {/* Bar Chart */}
          <div className="fade-up" style={{ background: "#fff", border: "1.5px solid #f0f0f0", borderRadius: "16px", padding: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
              <div>
                <h3 style={{ margin: 0, fontWeight: 800, fontSize: "1rem", color: "#0a0a0a" }}>Weekly Order Frequency</h3>
                <p style={{ margin: "2px 0 0", fontSize: "0.78rem", color: "#aaa" }}>Orders placed per day this week</p>
              </div>
              <span style={{ fontSize: "0.78rem", color: "#888", background: "#f5f5f5", padding: "4px 10px", borderRadius: "6px", fontWeight: 600 }}>This Week</span>
            </div>

            <div style={{ display: "flex", alignItems: "flex-end", gap: "10px", height: "160px", padding: "0 4px" }}>
              {WEEKLY.map((d, i) => {
                const heightPct = (d.orders / maxBar) * 100;
                const isMax = d.orders === maxBar;
                return (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", height: "100%", justifyContent: "flex-end" }}>
                    <span style={{ fontSize: "0.72rem", fontWeight: 700, color: isMax ? "#0a0a0a" : "#aaa" }}>{d.orders}</span>
                    <div style={{
                      width: "100%", height: `${heightPct}%`,
                      background: isMax ? "#0a0a0a" : "#f0f0f0",
                      borderRadius: "6px 6px 0 0",
                      transition: "height 0.8s cubic-bezier(0.4,0,0.2,1)",
                      minHeight: "4px"
                    }} />
                    <span style={{ fontSize: "0.72rem", color: "#aaa", fontWeight: 600 }}>{d.day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Loyalty Card */}
          <div className="fade-up" style={{ background: "#0a0a0a", border: "none", borderRadius: "16px", padding: "24px", display: "flex", flexDirection: "column" }}>
            <h3 style={{ margin: "0 0 6px", fontWeight: 800, fontSize: "1rem", color: "#fff" }}>Loyalty Status</h3>
            <p style={{ margin: "0 0 24px", fontSize: "0.78rem", color: "rgba(255,255,255,0.4)" }}>Earn points with every order</p>

            {/* Tier badge */}
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "3rem", marginBottom: "6px" }}>🥇</div>
                <div style={{ color: "#f59e0b", fontWeight: 900, fontSize: "1.1rem", letterSpacing: "1px" }}>GOLD MEMBER</div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.78rem", marginTop: "2px" }}>{loyaltyPoints} points</div>
              </div>
            </div>

            {/* Progress bar */}
            <div style={{ marginBottom: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.75rem" }}>Gold</span>
                <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.75rem" }}>Platinum</span>
              </div>
              <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "50px", height: 8, overflow: "hidden" }}>
                <div style={{ width: "75%", height: "100%", background: "linear-gradient(90deg, #f59e0b, #fde68a)", borderRadius: "50px", transition: "width 1s ease" }} />
              </div>
              <div style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.72rem", marginTop: "6px", textAlign: "center" }}>158 points to Platinum</div>
            </div>

            <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: "10px", padding: "12px 14px", marginTop: "auto" }}>
              <div style={{ color: "#fff", fontSize: "0.82rem", fontWeight: 700 }}>Next reward: 20% discount</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem", marginTop: "2px" }}>Keep ordering to unlock</div>
            </div>
          </div>
        </div>

        {/* ── Popular Items + Quick Actions ── */}
        <div className="desktop-grid" style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: "20px", marginBottom: "20px" }}>

          {/* Popular Items */}
          <div className="fade-up" style={{ background: "#fff", border: "1.5px solid #f0f0f0", borderRadius: "16px", padding: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h3 style={{ margin: 0, fontWeight: 800, fontSize: "1rem", color: "#0a0a0a" }}>Most Ordered Items</h3>
              <Link to="/home" style={{ color: "#E23744", fontSize: "0.8rem", fontWeight: 700, textDecoration: "none" }}>Order Again →</Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {POPULAR_ITEMS.map((item, i) => (
                <div key={i} className="popular-row" style={{ display: "flex", alignItems: "center", gap: "14px", padding: "10px 12px", borderRadius: "10px", background: "#fafafa" }}>
                  <div style={{ width: 38, height: 38, borderRadius: "10px", background: "#fff", border: "1.5px solid #f0f0f0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem" }}>{item.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: "0.9rem", color: "#0a0a0a" }}>{item.name}</div>
                    <div style={{ fontSize: "0.75rem", color: "#aaa" }}>{item.orders} orders</div>
                  </div>
                  <div style={{ background: "#f0fdf4", color: "#16a34a", fontSize: "0.75rem", fontWeight: 700, padding: "4px 8px", borderRadius: "6px" }}>{item.growth}</div>
                  <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#0a0a0a" }}>#{i + 1}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="fade-up" style={{ background: "#fff", border: "1.5px solid #f0f0f0", borderRadius: "16px", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
            <h3 style={{ margin: "0 0 6px", fontWeight: 800, fontSize: "1rem", color: "#0a0a0a" }}>Quick Actions</h3>

            {QUICK_ACTIONS.map((a, i) => (
              <Link key={i} to={a.to} style={{ textDecoration: "none" }}>
                <button className="action-btn-dash" style={{ width: "100%", padding: "14px 18px", background: "#fafafa", border: "1.5px solid #f0f0f0", borderRadius: "12px", display: "flex", alignItems: "center", gap: "12px", cursor: "pointer", textAlign: "left" }}>
                  <span style={{ fontSize: "1.4rem" }}>{a.icon}</span>
                  <span style={{ fontWeight: 700, fontSize: "0.9rem", color: "#0a0a0a" }}>{a.label}</span>
                  <svg style={{ marginLeft: "auto" }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>
                </button>
              </Link>
            ))}

            {/* Logout */}
            {user && (
              <button className="action-btn-dash" onClick={() => { localStorage.removeItem("foodstackUser"); window.location.href = "/"; }} style={{ width: "100%", padding: "14px 18px", background: "#fff0f0", border: "1.5px solid #fecaca", borderRadius: "12px", display: "flex", alignItems: "center", gap: "12px", cursor: "pointer", marginTop: "4px" }}>
                <span style={{ fontSize: "1.2rem" }}>🚪</span>
                <span style={{ fontWeight: 700, fontSize: "0.9rem", color: "#E23744" }}>Logout</span>
              </button>
            )}
          </div>
        </div>

        {/* ── Order History Table ── */}
        <div className="fade-up" style={{ background: "#fff", border: "1.5px solid #f0f0f0", borderRadius: "16px", padding: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <div>
              <h3 style={{ margin: 0, fontWeight: 800, fontSize: "1rem", color: "#0a0a0a" }}>Recent Order History</h3>
              <p style={{ margin: "2px 0 0", fontSize: "0.78rem", color: "#aaa" }}>{allOrders.length} orders total</p>
            </div>
            <Link to="/home" style={{ padding: "8px 16px", background: "#0a0a0a", color: "#fff", borderRadius: "9px", textDecoration: "none", fontSize: "0.82rem", fontWeight: 700 }}>
              New Order +
            </Link>
          </div>

          {loading ? (
            <div style={{ textAlign: "center", padding: "30px", color: "#aaa", fontSize: "0.9rem" }}>Loading orders...</div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "600px" }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid #f5f5f5" }}>
                    {["Order ID", "Date", "Items", "Total", "Status"].map(h => (
                      <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: "0.75rem", fontWeight: 700, color: "#aaa", textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {allOrders.slice(0, 8).map((o, i) => (
                    <tr key={i} className="order-row" style={{ borderBottom: "1px solid #f5f5f5" }}>
                      <td style={{ padding: "14px 14px", fontWeight: 700, fontSize: "0.88rem", color: "#0a0a0a" }}>{o.id}</td>
                      <td style={{ padding: "14px 14px", fontSize: "0.85rem", color: "#888" }}>{o.date}</td>
                      <td style={{ padding: "14px 14px", fontSize: "0.85rem", color: "#555", maxWidth: "220px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{o.items}</td>
                      <td style={{ padding: "14px 14px", fontWeight: 800, fontSize: "0.9rem", color: "#0a0a0a" }}>₹{o.total}</td>
                      <td style={{ padding: "14px 14px" }}>
                        <span style={{ background: "#f0fdf4", color: "#16a34a", padding: "4px 10px", borderRadius: "6px", fontSize: "0.78rem", fontWeight: 700 }}>
                          ✓ {o.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
