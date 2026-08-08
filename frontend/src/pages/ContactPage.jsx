import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import useRainbowBorder from "../hooks/useRainbowBorder";
import Navbar from "../components/Navbar";

const CONTACT_ITEMS = [
  {
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E23744" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    label: "Email Address", value: "deepbner1@gmail.com", href: "mailto:deepbner1@gmail.com",
  },
  {
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 01.07 2.18 2 2 0 012.05 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>,
    label: "Phone Number", value: "+91 7876784076", href: "tel:+917876784076",
  },
  {
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
    label: "Location", value: "CGC Landran, Mohali", href: "https://www.bing.com/maps?q=cgc+landran+logo",
  },
];

const SOCIAL = [
  { icon: "fab fa-whatsapp", label: "WhatsApp", href: "https://wa.me/+917876784076", color: "#25D366" },
  { icon: "fab fa-linkedin-in", label: "LinkedIn", href: "https://www.linkedin.com/in/gagandeep1894", color: "#0A66C2" },
  { icon: "fab fa-instagram", label: "Instagram", href: "https://www.instagram.com/deepubaner_3700", color: "#E1306C" },
];

const Contact = () => {
  useRainbowBorder();

  return (
    <div style={{ minHeight: "100vh", background: "#fafafa", fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        .contact-item-row { transition: all 0.2s ease; cursor: pointer; }
        .contact-item-row:hover { transform: translateX(4px); background: #f0f0f0!important; }
        .nav-cl { transition:color 0.2s; }
        .nav-cl:hover { color:#0a0a0a!important; }
        .social-contact-btn { transition: all 0.2s ease; cursor:pointer; }
        .social-contact-btn:hover { transform:translateY(-3px); box-shadow:0 8px 20px rgba(0,0,0,0.15)!important; }
      `}</style>

      {/* ── Navbar ── */}
      <Navbar />

      {/* ── Hero ── */}
      <div style={{ background:"#0a0a0a", padding:"56px 40px 48px", textAlign:"center" }}>
        <p style={{ color:"#E23744", fontWeight:700, fontSize:"0.82rem", letterSpacing:"3px", textTransform:"uppercase", marginBottom:"10px" }}>Contact Us</p>
        <h1 style={{ fontSize:"clamp(2rem,5vw,3rem)", fontWeight:900, color:"#fff", letterSpacing:"-1.5px", marginBottom:"12px", animation:"fadeUp 0.6s ease both" }}>
          We'd love to hear from you
        </h1>
        <p style={{ color:"rgba(255,255,255,0.5)", fontSize:"0.95rem", maxWidth:"480px", margin:"0 auto" }}>
          Questions about orders, partnerships, or just want to say hi? Reach out anytime.
        </p>
      </div>

      {/* ── Main grid ── */}
      <div className="desktop-grid mobile-padding" style={{ maxWidth:"900px", margin:"0 auto", padding:"48px 32px 80px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"24px" }}>

        {/* Left: Contact info */}
        <div style={{ display:"flex", flexDirection:"column", gap:"16px" }}>
          <h2 style={{ fontWeight:800, fontSize:"1.1rem", color:"#0a0a0a", marginBottom:"4px" }}>Get in touch</h2>

          {CONTACT_ITEMS.map((ci, i) => (
            <a key={i} href={ci.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration:"none" }}>
              <div className="contact-item-row rainbow-card" style={{ display:"flex", alignItems:"center", gap:"16px", padding:"16px 18px", background:"#fff", border:"1.5px solid #f0f0f0", borderRadius:"14px", animation:`fadeUp 0.5s ${i*0.1}s ease both` }}>
                <div style={{ width:46, height:46, borderRadius:"12px", background:"#fafafa", border:"1.5px solid #f0f0f0", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  {ci.icon}
                </div>
                <div>
                  <p style={{ fontSize:"0.72rem", fontWeight:700, color:"#aaa", textTransform:"uppercase", letterSpacing:"0.5px", margin:"0 0 2px" }}>{ci.label}</p>
                  <p style={{ fontSize:"0.97rem", fontWeight:700, color:"#0a0a0a", margin:0 }}>{ci.value}</p>
                </div>
                <svg style={{ marginLeft:"auto", color:"#aaa" }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>
              </div>
            </a>
          ))}

          {/* Social links */}
          <div style={{ marginTop:"8px" }}>
            <p style={{ fontSize:"0.75rem", fontWeight:700, color:"#aaa", textTransform:"uppercase", letterSpacing:"0.5px", marginBottom:"10px" }}>Find us on</p>
            <div style={{ display:"flex", gap:"10px" }}>
              {SOCIAL.map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration:"none" }}>
                  <button className="social-contact-btn" style={{ display:"flex", alignItems:"center", gap:"8px", padding:"10px 16px", background:"#fff", border:"1.5px solid #f0f0f0", borderRadius:"10px", fontWeight:600, fontSize:"0.82rem", color:"#555" }}>
                    <i className={s.icon} style={{ color: s.color }} />
                    {s.label}
                  </button>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Quick contact card */}
        <div className="rainbow-card" style={{ background:"#0a0a0a", borderRadius:"20px", padding:"32px", display:"flex", flexDirection:"column", gap:"20px", animation:"fadeUp 0.6s 0.2s ease both" }}>
          <div>
            <h3 style={{ fontWeight:800, fontSize:"1.1rem", color:"#fff", marginBottom:"6px" }}>Quick Message</h3>
            <p style={{ color:"rgba(255,255,255,0.45)", fontSize:"0.85rem" }}>Drop us a message and we'll get back to you within 24 hours.</p>
          </div>
          <input placeholder="Your name" style={{ background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"10px", padding:"12px 14px", color:"#fff", fontSize:"0.9rem", outline:"none", fontFamily:"'Inter',sans-serif" }} />
          <input placeholder="Email address" style={{ background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"10px", padding:"12px 14px", color:"#fff", fontSize:"0.9rem", outline:"none", fontFamily:"'Inter',sans-serif" }} />
          <textarea placeholder="Your message..." rows={4} style={{ background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"10px", padding:"12px 14px", color:"#fff", fontSize:"0.9rem", outline:"none", resize:"none", fontFamily:"'Inter',sans-serif" }} />
          <button style={{ padding:"13px", background:"#fff", color:"#0a0a0a", border:"none", borderRadius:"10px", fontWeight:800, fontSize:"0.95rem", cursor:"pointer", transition:"all 0.2s", fontFamily:"'Inter',sans-serif" }}
            onClick={() => alert("Message sent! We'll get back to you shortly. 🙏")}>
            Send Message →
          </button>
        </div>
      </div>

      {/* Quick nav footer */}
      <div style={{ borderTop:"1px solid #f0f0f0", padding:"24px 40px", display:"flex", justifyContent:"center", gap:"16px", background:"#fff", flexWrap:"wrap" }}>
        {[["← Back to Home", "/"], ["Browse Menu", "/menu"], ["View Orders", "/home"], ["Dashboard", "/dashboard"]].map(([l, to]) => (
          <Link key={l} to={to} style={{ textDecoration:"none", padding:"9px 20px", border:"1.5px solid #e0e0e0", borderRadius:"9px", color:"#555", fontWeight:600, fontSize:"0.85rem", transition:"all 0.2s" }}>{l}</Link>
        ))}
      </div>
    </div>
  );
};

export default Contact;
