import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "Orders", to: "/home" },
  { label: "Dashboard", to: "/dashboard" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar({ dark = false }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem("foodstackUser") || "null");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("foodstackUser");
    navigate("/");
  };

  return (
    <>
      <nav
        className={`fs-navbar ${scrolled ? "scrolled" : ""}`}
        style={dark ? { background: "rgba(10,10,10,0.95)", borderBottom: "1px solid rgba(255,255,255,0.08)" } : {}}
      >
        {/* Logo */}
        <Link to="/" className="fs-nav-logo">
          <div className="fs-logo-box">🍽️</div>
          <span className="fs-logo-text" style={dark ? { color: "#fff" } : {}}>
            Food<span>Stack</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hide-on-mobile" style={{ display: "flex", gap: "28px" }}>
          {NAV_LINKS.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              className={`fs-nav-link ${location.pathname === to ? "active" : ""}`}
              style={dark ? { color: location.pathname === to ? "#fff" : "rgba(255,255,255,0.5)" } : {}}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hide-on-mobile" style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          {user ? (
            <>
              <div style={{
                width: 34, height: 34, borderRadius: "50%",
                background: dark ? "rgba(255,255,255,0.1)" : "#f5f5f5",
                border: dark ? "1px solid rgba(255,255,255,0.15)" : "1.5px solid #e8e8e8",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 800, fontSize: "0.85rem",
                color: dark ? "#fff" : "#0a0a0a"
              }}>
                {(user.name || user.email || "U")[0].toUpperCase()}
              </div>
              <button
                onClick={handleLogout}
                style={{
                  padding: "7px 14px",
                  background: "transparent",
                  color: "#E23744",
                  border: "1.5px solid #E23744",
                  borderRadius: "8px",
                  fontWeight: 700, fontSize: "0.82rem",
                  cursor: "pointer", fontFamily: "'Inter', sans-serif"
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="fs-nav-btn outline" style={dark ? { background: "transparent", color: "#fff", borderColor: "rgba(255,255,255,0.25)" } : {}}>
                Login
              </Link>
              <Link to="/home" className="fs-nav-btn">
                Order Now →
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className="show-on-mobile"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            background: "transparent",
            border: "none",
            color: dark ? "#fff" : "#0a0a0a",
            fontSize: "1.5rem",
            cursor: "pointer",
            padding: "4px"
          }}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="show-on-mobile" style={{
          position: "fixed",
          top: 60, left: 0, right: 0, bottom: 0,
          background: dark ? "#0a0a0a" : "#fff",
          zIndex: 999,
          padding: "32px 24px",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          animation: "fadeUp 0.3s ease both"
        }}>
          {/* User Section (if logged in) */}
          {user && (
            <div style={{ display: "flex", alignItems: "center", gap: "12px", paddingBottom: "24px", borderBottom: `1px solid ${dark ? "rgba(255,255,255,0.1)" : "#f0f0f0"}` }}>
               <div style={{
                  width: 44, height: 44, borderRadius: "50%",
                  background: dark ? "rgba(255,255,255,0.1)" : "#f5f5f5",
                  border: dark ? "1px solid rgba(255,255,255,0.15)" : "1.5px solid #e8e8e8",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 800, fontSize: "1.1rem",
                  color: dark ? "#fff" : "#0a0a0a"
                }}>
                  {(user.name || user.email || "U")[0].toUpperCase()}
                </div>
                <div>
                  <div style={{ color: dark ? "#fff" : "#0a0a0a", fontWeight: 700, fontSize: "1.1rem" }}>{user.name || "Foodie"}</div>
                  <div style={{ color: dark ? "rgba(255,255,255,0.5)" : "#888", fontSize: "0.85rem" }}>{user.email || "Welcome back"}</div>
                </div>
            </div>
          )}

          {/* Links */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {NAV_LINKS.map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                onClick={() => setMobileOpen(false)}
                style={{
                  textDecoration: "none",
                  padding: "16px",
                  borderRadius: "12px",
                  background: location.pathname === to ? (dark ? "rgba(255,255,255,0.1)" : "#f5f5f5") : "transparent",
                  color: dark ? "#fff" : "#0a0a0a",
                  fontWeight: location.pathname === to ? 800 : 600,
                  fontSize: "1.1rem"
                }}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "12px" }}>
            {user ? (
               <button
                onClick={() => { handleLogout(); setMobileOpen(false); }}
                style={{
                  padding: "16px",
                  background: "#fff0f0",
                  color: "#E23744",
                  border: "none",
                  borderRadius: "12px",
                  fontWeight: 700, fontSize: "1rem",
                  cursor: "pointer", fontFamily: "'Inter', sans-serif"
                }}
              >
                Logout
              </button>
            ) : (
              <>
                <Link to="/login" style={{ textDecoration: "none" }}>
                  <button style={{ width: "100%", padding: "16px", background: "transparent", color: dark ? "#fff" : "#0a0a0a", border: `1.5px solid ${dark ? "rgba(255,255,255,0.3)" : "#e0e0e0"}`, borderRadius: "12px", fontWeight: 700, fontSize: "1rem", cursor: "pointer", fontFamily: "'Inter', sans-serif" }}>
                    Login
                  </button>
                </Link>
                <Link to="/home" style={{ textDecoration: "none" }}>
                  <button style={{ width: "100%", padding: "16px", background: dark ? "#fff" : "#0a0a0a", color: dark ? "#0a0a0a" : "#fff", border: "none", borderRadius: "12px", fontWeight: 800, fontSize: "1rem", cursor: "pointer", fontFamily: "'Inter', sans-serif" }}>
                    Order Now →
                  </button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
