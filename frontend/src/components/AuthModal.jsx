import React, { useState } from "react";
import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/auth`;

export default function AuthModal({ isOpen, onClose, onSuccess }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [loginMethod, setLoginMethod] = useState("email");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    otp: ""
  });
  const [otpSent, setOtpSent] = useState(false);
  const [otpNotice, setOtpNotice] = useState("");
  const [loadingOtp, setLoadingOtp] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/register`, {
        name: formData.name,
        email: formData.email,
        password: formData.password
      });
      alert("✅ Account created! Please sign in.");
      setIsSignUp(false);
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`${API_URL}/login`, {
        email: formData.email,
        password: formData.password
      });
      localStorage.setItem("foodstackUser", JSON.stringify(data));
      onSuccess();
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  const handleSendOtp = async () => {
    if (!formData.mobile || formData.mobile.length < 10) {
      return alert("Please enter a valid 10-digit mobile number!");
    }
    setLoadingOtp(true);
    try {
      const { data } = await axios.post(`${API_URL}/send-otp`, { mobile: formData.mobile });
      setOtpSent(true);
      setOtpNotice(`📱 OTP sent! Your code: [ ${data.otp} ]`);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoadingOtp(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!formData.otp) return alert("Please enter the OTP you received!");
    try {
      const { data } = await axios.post(`${API_URL}/verify-otp`, {
        mobile: formData.mobile,
        otp: formData.otp,
        name: formData.name || undefined
      });
      localStorage.setItem("foodstackUser", JSON.stringify(data));
      onSuccess();
    } catch (err) {
      alert(err.response?.data?.message || "Invalid OTP code");
    }
  };

  return (
    <>
      <div onClick={onClose} style={styles.backdrop} />
      <div style={styles.modal}>
        <button onClick={onClose} style={styles.closeBtn}>✕</button>

        {!isSignUp ? (
          <>
            <h2 style={styles.title}>Welcome Back!</h2>
            <p style={styles.subtitle}>Sign in to continue your order</p>

            <div style={styles.tabs}>
              <button
                onClick={() => { setLoginMethod("email"); setOtpSent(false); setOtpNotice(""); }}
                style={{ ...styles.tab, ...(loginMethod === "email" ? styles.tabActive : {}) }}
              >
                📧 Email
              </button>
              <button
                onClick={() => { setLoginMethod("mobile"); setOtpSent(false); setOtpNotice(""); }}
                style={{ ...styles.tab, ...(loginMethod === "mobile" ? styles.tabActive : {}) }}
              >
                📱 Mobile OTP
              </button>
            </div>

            {loginMethod === "email" ? (
              <form onSubmit={handleLogin} style={styles.form}>
                <input name="email" type="email" placeholder="Email" onChange={handleChange} required style={styles.input} />
                <input name="password" type="password" placeholder="Password" onChange={handleChange} required style={styles.input} />
                <button type="submit" style={styles.submitBtn}>Sign In</button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} style={styles.form}>
                {otpNotice && <div style={styles.otpNotice}>{otpNotice}</div>}
                <div style={styles.otpRow}>
                  <input name="mobile" type="tel" placeholder="Mobile number" onChange={handleChange} value={formData.mobile} required style={{ ...styles.input, flex: 1, margin: 0 }} />
                  <button type="button" onClick={handleSendOtp} disabled={loadingOtp || !formData.mobile} style={styles.sendOtpBtn}>
                    {loadingOtp ? "..." : otpSent ? "Resend" : "Send OTP"}
                  </button>
                </div>
                {otpSent && (
                  <>
                    <input name="name" placeholder="Your Name (optional)" onChange={handleChange} value={formData.name} style={styles.input} />
                    <input name="otp" placeholder="Enter 4-digit OTP" onChange={handleChange} value={formData.otp} maxLength={4} required style={{ ...styles.input, ...styles.otpInput }} />
                    <button type="submit" style={styles.submitBtn}>Verify & Login →</button>
                  </>
                )}
              </form>
            )}

            <p style={styles.toggle}>
              Don't have an account?{" "}
              <span onClick={() => setIsSignUp(true)} style={styles.link}>Sign Up</span>
            </p>
          </>
        ) : (
          <>
            <h2 style={styles.title}>Create Account</h2>
            <p style={styles.subtitle}>Join FoodStack today!</p>

            <form onSubmit={handleSignup} style={styles.form}>
              <input name="name" placeholder="Full Name" onChange={handleChange} required style={styles.input} />
              <input name="email" type="email" placeholder="Email" onChange={handleChange} required style={styles.input} />
              <input name="password" type="password" placeholder="Password" onChange={handleChange} required style={styles.input} />
              <button type="submit" style={styles.submitBtn}>Sign Up</button>
            </form>

            <p style={styles.toggle}>
              Already have an account?{" "}
              <span onClick={() => setIsSignUp(false)} style={styles.link}>Sign In</span>
            </p>
          </>
        )}
      </div>
    </>
  );
}

const styles = {
  backdrop: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.7)",
    backdropFilter: "blur(4px)",
    zIndex: 10000
  },
  modal: {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    background: "#fff",
    borderRadius: window.innerWidth <= 480 ? "12px" : "16px",
    padding: window.innerWidth <= 480 ? "24px" : "32px",
    width: "90%",
    maxWidth: "420px",
    maxHeight: "90vh",
    overflowY: "auto",
    zIndex: 10001,
    boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
    fontFamily: "'Inter', sans-serif"
  },
  closeBtn: {
    position: "absolute",
    top: window.innerWidth <= 480 ? "12px" : "16px",
    right: window.innerWidth <= 480 ? "12px" : "16px",
    background: "#f5f5f5",
    border: "none",
    width: window.innerWidth <= 480 ? "28px" : "32px",
    height: window.innerWidth <= 480 ? "28px" : "32px",
    minHeight: "28px",
    minWidth: "28px",
    borderRadius: "50%",
    cursor: "pointer",
    fontSize: window.innerWidth <= 480 ? "1rem" : "1.2rem",
    color: "#666",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  title: {
    fontSize: window.innerWidth <= 480 ? "1.3rem" : "1.5rem",
    fontWeight: 800,
    color: "#0a0a0a",
    marginBottom: "8px"
  },
  subtitle: {
    fontSize: window.innerWidth <= 480 ? "0.85rem" : "0.9rem",
    color: "#777",
    marginBottom: "24px"
  },
  tabs: {
    display: "flex",
    gap: "8px",
    marginBottom: "20px",
    background: "#f5f5f5",
    borderRadius: "10px",
    padding: "4px"
  },
  tab: {
    flex: 1,
    padding: window.innerWidth <= 480 ? "8px" : "10px",
    background: "none",
    border: "none",
    borderRadius: "8px",
    fontSize: window.innerWidth <= 480 ? "0.82rem" : "0.88rem",
    fontWeight: 700,
    color: "#666",
    cursor: "pointer",
    transition: "all 0.2s",
    fontFamily: "'Inter', sans-serif",
    minHeight: "40px"
  },
  tabActive: {
    background: "#2563eb",
    color: "#fff"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  input: {
    padding: window.innerWidth <= 480 ? "11px 14px" : "12px 16px",
    border: "2px solid #e0e0e0",
    borderRadius: "10px",
    fontSize: window.innerWidth <= 480 ? "14px" : "0.95rem",
    fontFamily: "'Inter', sans-serif",
    outline: "none",
    transition: "border 0.2s",
    minHeight: "44px"
  },
  otpRow: {
    display: "flex",
    gap: "8px",
    flexWrap: window.innerWidth <= 360 ? "wrap" : "nowrap"
  },
  sendOtpBtn: {
    padding: window.innerWidth <= 480 ? "0 14px" : "0 18px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontWeight: 700,
    fontSize: window.innerWidth <= 480 ? "0.8rem" : "0.85rem",
    cursor: "pointer",
    whiteSpace: "nowrap",
    fontFamily: "'Inter', sans-serif",
    minHeight: "44px",
    minWidth: window.innerWidth <= 360 ? "100%" : "auto"
  },
  otpInput: {
    textAlign: "center",
    letterSpacing: window.innerWidth <= 480 ? "6px" : "8px",
    fontSize: window.innerWidth <= 480 ? "1.2rem" : "1.3rem",
    fontWeight: 800,
    color: "#2563eb"
  },
  otpNotice: {
    background: "rgba(37, 99, 235, 0.1)",
    border: "1px solid rgba(37, 99, 235, 0.3)",
    color: "#2563eb",
    padding: "10px 14px",
    borderRadius: "8px",
    fontSize: window.innerWidth <= 480 ? "0.82rem" : "0.88rem",
    fontWeight: 700,
    textAlign: "center",
    wordBreak: "break-word"
  },
  submitBtn: {
    padding: window.innerWidth <= 480 ? "12px" : "14px",
    background: "#0a0a0a",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontWeight: 800,
    fontSize: window.innerWidth <= 480 ? "0.9rem" : "0.95rem",
    cursor: "pointer",
    marginTop: "8px",
    fontFamily: "'Inter', sans-serif",
    minHeight: "44px"
  },
  toggle: {
    textAlign: "center",
    fontSize: window.innerWidth <= 480 ? "0.82rem" : "0.88rem",
    color: "#777",
    marginTop: "16px"
  },
  link: {
    color: "#2563eb",
    fontWeight: 700,
    cursor: "pointer",
    textDecoration: "underline"
  }
};
