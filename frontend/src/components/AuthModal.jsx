import React, { useState } from "react";
import axios from "axios";

const API_URL = "https://foodstack-backend-x95p.onrender.com/api/auth";

export default function AuthModal({ isOpen, onClose, onSuccess }) {
  const [authMode, setAuthMode] = useState("login");
  const [useOtp, setUseOtp] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", password: "", mobile: "", otp: "" });
  const [otpSent, setOtpSent] = useState(false);
  const [otpNotice, setOtpNotice] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrorMsg("");
  };

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post(`${API_URL}/login`, { email: formData.email, password: formData.password });
      localStorage.setItem("foodstackUser", JSON.stringify(data));
      onSuccess(data); onClose();
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Invalid credentials. Please try again.");
    } finally { setLoading(false); }
  };

  const handleEmailSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API_URL}/register`, { name: formData.name, email: formData.email, password: formData.password });
      const { data } = await axios.post(`${API_URL}/login`, { email: formData.email, password: formData.password });
      localStorage.setItem("foodstackUser", JSON.stringify(data));
      onSuccess(data); onClose();
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Registration failed. Email may already be in use.");
    } finally { setLoading(false); }
  };

  const handleSendOtp = async () => {
    if (!formData.mobile || formData.mobile.length < 10) return setErrorMsg("Enter a valid 10-digit mobile number.");
    setLoading(true);
    try {
      const { data } = await axios.post(`${API_URL}/send-otp`, { mobile: formData.mobile });
      setOtpSent(true);
      setOtpNotice(`OTP sent to +91 ${formData.mobile} — Code: ${data.otp}`);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Failed to send OTP.");
    } finally { setLoading(false); }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!formData.otp) return setErrorMsg("Please enter the OTP.");
    setLoading(true);
    try {
      const { data } = await axios.post(`${API_URL}/verify-otp`, { mobile: formData.mobile, otp: formData.otp, name: formData.name || undefined });
      localStorage.setItem("foodstackUser", JSON.stringify(data));
      onSuccess(data); onClose();
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Incorrect OTP. Please try again.");
    } finally { setLoading(false); }
  };

  return (
    <div style={s.overlay} onClick={onClose}>
      <div style={s.modal} onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div style={s.header}>
          <div>
            <h2 style={s.title}>Login to continue</h2>
            <p style={s.subtitle}>Login to place your order securely</p>
          </div>
          <button style={s.closeBtn} onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Method Toggle */}
        <div style={s.methodToggle}>
          <button
            type="button"
            style={{ ...s.methodBtn, ...(useOtp ? {} : s.methodBtnActive) }}
            onClick={() => { setUseOtp(false); setOtpSent(false); setOtpNotice(null); setErrorMsg(""); }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            Email
          </button>
          <button
            type="button"
            style={{ ...s.methodBtn, ...(useOtp ? s.methodBtnActive : {}) }}
            onClick={() => { setUseOtp(true); setOtpSent(false); setOtpNotice(null); setErrorMsg(""); }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
              <line x1="12" y1="18" x2="12.01" y2="18"/>
            </svg>
            Mobile OTP
          </button>
        </div>

        <div style={{ padding: "20px 24px 24px" }}>
          {/* Error Message */}
          {errorMsg && (
            <div style={s.errorBox}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {errorMsg}
            </div>
          )}

          {/* OTP Notice */}
          {otpNotice && useOtp && (
            <div style={s.otpNoticeBox}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#155724" strokeWidth="2.5">
                <polyline points="20,6 9,17 4,12"/>
              </svg>
              {otpNotice}
            </div>
          )}

          {/* ── Mobile OTP Form ── */}
          {useOtp ? (
            <form onSubmit={handleVerifyOtp}>
              <label style={s.label}>Mobile Number</label>
              <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
                <div style={{ display: "flex", alignItems: "center", background: "#f5f5f5", borderRadius: "10px", padding: "0 12px", border: "1.5px solid #e8e8e8" }}>
                  <span style={{ fontSize: "0.88rem", color: "#555", fontWeight: 600 }}>+91</span>
                </div>
                <input
                  name="mobile" type="tel" placeholder="10-digit number"
                  value={formData.mobile} onChange={handleChange} required
                  style={{ ...s.input, flex: 1, marginBottom: 0 }}
                />
                <button type="button" onClick={handleSendOtp} disabled={loading} style={s.sendOtpBtn}>
                  {loading ? "..." : otpSent ? "Resend" : "Send OTP"}
                </button>
              </div>

              {otpSent && (
                <>
                  <label style={s.label}>Your Name (optional)</label>
                  <input name="name" type="text" placeholder="Enter your name" value={formData.name} onChange={handleChange} style={s.input} />

                  <label style={s.label}>Enter OTP</label>
                  <input
                    name="otp" type="text" placeholder="• • • •"
                    value={formData.otp} onChange={handleChange} maxLength={4} required
                    style={{ ...s.input, textAlign: "center", letterSpacing: "12px", fontSize: "1.4rem", fontWeight: 900 }}
                  />

                  <button type="submit" disabled={loading} style={s.submitBtn}>
                    {loading ? "Verifying..." : "Verify & Place Order"}
                  </button>
                </>
              )}
            </form>
          ) : (
            /* ── Email Form ── */
            <>
              {/* Sign In / Sign Up toggle */}
              <div style={s.authModeToggle}>
                <button type="button" onClick={() => setAuthMode("login")} style={{ ...s.modeBtn, ...(authMode === "login" ? s.modeBtnActive : {}) }}>
                  Sign In
                </button>
                <button type="button" onClick={() => setAuthMode("signup")} style={{ ...s.modeBtn, ...(authMode === "signup" ? s.modeBtnActive : {}) }}>
                  Create Account
                </button>
              </div>

              <form onSubmit={authMode === "login" ? handleEmailLogin : handleEmailSignup}>
                {authMode === "signup" && (
                  <>
                    <label style={s.label}>Full Name</label>
                    <input name="name" type="text" placeholder="Your name" value={formData.name} onChange={handleChange} required style={s.input} />
                  </>
                )}
                <label style={s.label}>Email Address</label>
                <input name="email" type="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required style={s.input} />

                <label style={s.label}>Password</label>
                <input name="password" type="password" placeholder="••••••••" value={formData.password} onChange={handleChange} required style={s.input} />

                <button type="submit" disabled={loading} style={s.submitBtn}>
                  {loading ? "Please wait..." : authMode === "login" ? "Sign In & Continue" : "Create Account & Order"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const s = {
  overlay: {
    position: "fixed", inset: 0,
    background: "rgba(0,0,0,0.55)",
    backdropFilter: "blur(6px)",
    zIndex: 2000,
    display: "flex", alignItems: "center", justifyContent: "center",
    padding: "16px",
    fontFamily: "'Inter', 'Outfit', sans-serif"
  },
  modal: {
    background: "#fff",
    borderRadius: "20px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 30px 80px rgba(0,0,0,0.2)",
    overflow: "hidden"
  },
  header: {
    display: "flex", justifyContent: "space-between", alignItems: "flex-start",
    padding: "22px 24px 18px"
  },
  title: {
    fontSize: "1.2rem", fontWeight: 800, color: "#0a0a0a",
    letterSpacing: "-0.3px", margin: "0 0 3px"
  },
  subtitle: {
    fontSize: "0.82rem", color: "#999", margin: 0, fontWeight: 400
  },
  closeBtn: {
    background: "#f5f5f5", border: "none", width: 32, height: 32,
    borderRadius: "50%", cursor: "pointer",
    display: "flex", alignItems: "center", justifyContent: "center"
  },
  methodToggle: {
    display: "flex", gap: "8px",
    padding: "0 24px 18px",
    borderBottom: "1px solid #f5f5f5"
  },
  methodBtn: {
    flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "7px",
    padding: "10px",
    border: "1.5px solid #e8e8e8",
    borderRadius: "10px",
    background: "#fff", color: "#888",
    fontSize: "0.87rem", fontWeight: 600, cursor: "pointer",
    transition: "all 0.2s"
  },
  methodBtnActive: {
    border: "1.5px solid #0a0a0a",
    background: "#0a0a0a", color: "#fff"
  },
  errorBox: {
    display: "flex", alignItems: "center", gap: "8px",
    background: "#fef2f2", border: "1px solid #fecaca",
    color: "#c0392b", padding: "10px 14px", borderRadius: "10px",
    fontSize: "0.83rem", fontWeight: 500, marginBottom: "16px"
  },
  otpNoticeBox: {
    display: "flex", alignItems: "center", gap: "8px",
    background: "#f0fdf4", border: "1px solid #bbf7d0",
    color: "#155724", padding: "10px 14px", borderRadius: "10px",
    fontSize: "0.83rem", fontWeight: 600, marginBottom: "16px"
  },
  label: {
    display: "block",
    fontSize: "0.82rem", fontWeight: 700, color: "#444",
    marginBottom: "6px", letterSpacing: "0.2px"
  },
  input: {
    width: "100%", padding: "12px 14px",
    border: "1.5px solid #e8e8e8",
    borderRadius: "10px",
    fontSize: "0.92rem",
    color: "#0a0a0a",
    outline: "none",
    marginBottom: "14px",
    background: "#fafafa",
    fontFamily: "'Inter', 'Outfit', sans-serif",
    transition: "border-color 0.2s",
    boxSizing: "border-box"
  },
  sendOtpBtn: {
    padding: "12px 16px",
    background: "#0a0a0a", color: "#fff",
    border: "none", borderRadius: "10px",
    fontWeight: 700, fontSize: "0.83rem", cursor: "pointer",
    whiteSpace: "nowrap", minWidth: "80px"
  },
  authModeToggle: {
    display: "flex", gap: "6px",
    background: "#f5f5f5", borderRadius: "10px", padding: "4px",
    marginBottom: "18px"
  },
  modeBtn: {
    flex: 1, padding: "9px",
    border: "none", borderRadius: "8px",
    background: "transparent", color: "#888",
    fontSize: "0.87rem", fontWeight: 600, cursor: "pointer",
    transition: "all 0.2s"
  },
  modeBtnActive: {
    background: "#fff", color: "#0a0a0a",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
  },
  submitBtn: {
    width: "100%", padding: "14px",
    background: "#0a0a0a", color: "#fff",
    border: "none", borderRadius: "12px",
    fontWeight: 800, fontSize: "0.97rem", cursor: "pointer",
    letterSpacing: "0.2px", marginTop: "4px",
    transition: "all 0.2s",
    fontFamily: "'Inter', 'Outfit', sans-serif"
  }
};
