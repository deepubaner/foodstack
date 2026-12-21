import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/auth`;

const LoginPage = () => {
  const navigate = useNavigate();
  const [isSignUpActive, setIsSignUpActive] = useState(false);
  const [loginMethod, setLoginMethod] = useState("email"); // 'email' | 'otp'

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

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  /* ---------- Email Signup ---------- */
  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/register`, {
        name: formData.name,
        email: formData.email,
        password: formData.password
      });
      alert("✅ Account created! Please sign in.");
      setIsSignUpActive(false);
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  /* ---------- Email Login ---------- */
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`${API_URL}/login`, {
        email: formData.email,
        password: formData.password
      });

      localStorage.setItem("foodstackUser", JSON.stringify(data));

      if (data.role === "admin") {
        localStorage.setItem("AdminId", JSON.stringify(data.id));
        navigate("/contact");
      } else {
        navigate("/home");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  /* ---------- Send OTP ---------- */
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

  /* ---------- Verify OTP ---------- */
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
      navigate("/home");
    } catch (err) {
      alert(err.response?.data?.message || "Invalid OTP code");
    }
  };

  const skipLogin = () => navigate("/home");

  return (
    <>
      {/* Animated Food Background */}
      <div className="food-bg-container">
        <div className="food-particle">🍕</div>
        <div className="food-particle">🍔</div>
        <div className="food-particle">🍜</div>
        <div className="food-particle">🍱</div>
        <div className="food-particle">🌮</div>
        <div className="food-particle">🍣</div>
        <div className="food-particle">🍰</div>
        <div className="food-particle">🍩</div>
      </div>

      <button onClick={skipLogin} className="skip-btn">
        Skip Login →
      </button>

      <div className={`container ${isSignUpActive ? "right-panel-active" : ""}`}>

        {/* ===== SIGN UP PANEL ===== */}
        <div className="form-container sign-up-container">
          <form onSubmit={handleSignup}>
            <h1>Create Account</h1>
            <div className="social-container">
              <a href="https://www.facebook.com/" className="social">
                <img src="facebook.jpg" alt="Facebook" />
              </a>
              <a href="https://foodstack-1-mli9.onrender.com" className="social">
                <img src="logo.jpg" alt="FoodStack" />
              </a>
              <a href="https://www.linkedin.com/in/jashanpreet-singh-a54b8931b/" className="social">
                <img src="linkdin.jpeg" alt="LinkedIn" />
              </a>
            </div>
            <span>or use your email for registration</span>
            <input name="name" placeholder="Full Name" onChange={handleChange} required />
            <input name="email" type="email" placeholder="Email Address" onChange={handleChange} required />
            <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
            <button type="submit" className="submit-btn">Sign Up</button>
            <div className="mobile-toggle" onClick={() => setIsSignUpActive(false)}>
              Already have an account? Sign In
            </div>
          </form>
        </div>

        {/* ===== SIGN IN PANEL ===== */}
        <div className="form-container sign-in-container">

          {/* Login Method Tabs */}
          <div className="method-tabs">
            <button
              type="button"
              className={`method-tab ${loginMethod === "email" ? "active" : ""}`}
              onClick={() => { setLoginMethod("email"); setOtpSent(false); setOtpNotice(""); }}
            >
              📧 Email
            </button>
            <button
              type="button"
              className={`method-tab ${loginMethod === "otp" ? "active" : ""}`}
              onClick={() => { setLoginMethod("otp"); setOtpSent(false); setOtpNotice(""); }}
            >
              📱 Mobile OTP
            </button>
          </div>

          {/* ---- Email Login Form ---- */}
          {loginMethod === "email" && (
            <form onSubmit={handleLogin} style={{ paddingTop: 0 }}>
              <h1>Sign In</h1>
              <div className="social-container">
                <a href="https://www.facebook.com/" className="social">
                  <img src="facebook.jpg" alt="Facebook" />
                </a>
                <a href="https://foodstack-1-mli9.onrender.com" className="social">
                  <img src="logo.jpg" alt="FoodStack" />
                </a>
                <a href="https://www.linkedin.com/in/jashanpreet-singh-a54b8931b/" className="social">
                  <img src="linkdin.jpeg" alt="LinkedIn" />
                </a>
              </div>
              <span>or use your account</span>
              <input name="email" type="email" placeholder="Email Address" onChange={handleChange} required />
              <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
              <button type="submit" className="submit-btn">Sign In</button>
              <div className="mobile-toggle" onClick={() => setIsSignUpActive(true)}>
                Don't have an account? Sign Up
              </div>
            </form>
          )}

          {/* ---- Mobile OTP Login Form ---- */}
          {loginMethod === "otp" && (
            <form onSubmit={handleVerifyOtp} style={{ paddingTop: 0 }}>
              <h1>OTP Login</h1>
              <span>Enter your mobile number to receive OTP</span>

              {otpNotice && (
                <div className="otp-notice">{otpNotice}</div>
              )}

              <div className="otp-row">
                <input
                  name="mobile"
                  type="tel"
                  placeholder="10-digit mobile number"
                  onChange={handleChange}
                  value={formData.mobile}
                  required
                />
                <button
                  type="button"
                  className="send-otp-btn"
                  onClick={handleSendOtp}
                  disabled={loadingOtp || !formData.mobile}
                >
                  {loadingOtp ? "..." : otpSent ? "Resend" : "Send OTP"}
                </button>
              </div>

              {otpSent && (
                <>
                  <input
                    name="name"
                    type="text"
                    placeholder="Your Name (optional)"
                    onChange={handleChange}
                    value={formData.name}
                  />
                  <input
                    name="otp"
                    type="text"
                    placeholder="Enter 4-digit OTP"
                    onChange={handleChange}
                    value={formData.otp}
                    maxLength={4}
                    className="otp-input"
                    required
                  />
                  <button type="submit" className="submit-btn">Verify & Login →</button>
                </>
              )}
              <div className="mobile-toggle" onClick={() => setIsSignUpActive(true)}>
                Don't have an account? Sign Up
              </div>
            </form>
          )}
        </div>

        {/* ===== OVERLAY PANEL ===== */}
        <div className="overlay-container">
          <div className="overlay">
            <div className="overlay-panel overlay-left">
              <h1>Welcome Back!</h1>
              <p>Sign in to your FoodStack account and continue ordering your favourite meals!</p>
              <button className="ghost" onClick={() => setIsSignUpActive(false)}>
                Sign In
              </button>
            </div>
            <div className="overlay-panel overlay-right">
              <h1>Hello, Foodie!</h1>
              <p>Create an account on FoodStack and explore amazing restaurants near you!</p>
              <button className="ghost" onClick={() => setIsSignUpActive(true)}>
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ========== INTERNAL CSS ========== */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap');

        * { box-sizing: border-box; }

        body {
          font-family: 'Outfit', sans-serif;
          background: linear-gradient(135deg, #090d16 0%, #0f172a 50%, #1e293b 100%);
          margin: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100vh;
          overflow: hidden;
          position: relative;
        }

        /* Animated Food Background */
        .food-bg-container {
          position: fixed;
          top: 0; left: 0;
          width: 100%; height: 100%;
          overflow: hidden;
          z-index: 0;
          pointer-events: none;
        }

        .food-particle {
          position: absolute;
          font-size: 3rem;
          opacity: 0.05;
          animation: floatFood 15s infinite ease-in-out;
        }

        .food-particle:nth-child(1) { left: 10%; top: 20%; animation-delay: 0s; animation-duration: 12s; }
        .food-particle:nth-child(2) { left: 80%; top: 10%; animation-delay: 2s; animation-duration: 15s; }
        .food-particle:nth-child(3) { left: 50%; top: 60%; animation-delay: 4s; animation-duration: 18s; }
        .food-particle:nth-child(4) { left: 20%; top: 80%; animation-delay: 1s; animation-duration: 14s; }
        .food-particle:nth-child(5) { left: 70%; top: 70%; animation-delay: 3s; animation-duration: 16s; }
        .food-particle:nth-child(6) { left: 40%; top: 30%; animation-delay: 5s; animation-duration: 13s; }
        .food-particle:nth-child(7) { left: 90%; top: 50%; animation-delay: 2.5s; animation-duration: 17s; }
        .food-particle:nth-child(8) { left: 15%; top: 45%; animation-delay: 4.5s; animation-duration: 19s; }

        @keyframes floatFood {
          0%, 100% { transform: translate(0, 0) rotate(0deg) scale(1); }
          25%  { transform: translate(30px, -30px) rotate(90deg) scale(1.2); }
          50%  { transform: translate(-20px, 20px) rotate(180deg) scale(0.9); }
          75%  { transform: translate(40px, 10px) rotate(270deg) scale(1.1); }
        }

        /* Skip Button */
        .skip-btn {
          position: absolute;
          top: 20px; right: 20px;
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          color: #fff;
          border: none;
          padding: 12px 24px;
          border-radius: 25px;
          cursor: pointer;
          z-index: 10;
          font-weight: 700;
          font-size: 0.95rem;
          letter-spacing: 0.5px;
          box-shadow: 0 4px 0px #1e40af, 0 8px 20px rgba(37, 99, 235, 0.4);
          transform: translateY(-2px);
          transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .skip-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 6px 0px #1e40af, 0 12px 25px rgba(37, 99, 235, 0.5);
        }
        .skip-btn:active {
          transform: translateY(2px);
          box-shadow: 0 0px 0px #1e40af, 0 3px 8px rgba(0, 0, 0, 0.3);
        }

        h1 {
          font-weight: 800;
          margin: 0 0 10px 0;
          letter-spacing: -0.5px;
          background: linear-gradient(135deg, #fff 0%, #60a5fa 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-shadow: none;
        }

        .container {
          background: rgba(9, 13, 22, 0.85);
          backdrop-filter: blur(30px);
          -webkit-backdrop-filter: blur(30px);
          border: 2px solid rgba(37, 99, 235, 0.4);
          border-radius: 25px;
          box-shadow:
            0 30px 60px rgba(0,0,0,0.7),
            0 0 50px rgba(37, 99, 235, 0.2),
            inset 0 1px 0 rgba(255, 255, 255, 0.08);
          position: relative;
          overflow: hidden;
          width: 850px;
          max-width: 100%;
          min-height: 540px;
          z-index: 5;
        }

        form {
          background: linear-gradient(135deg, rgba(9, 13, 22, 0.98) 0%, rgba(15, 23, 42, 0.98) 100%);
          display: flex;
          flex-direction: column;
          padding: 0 50px;
          height: 100%;
          justify-content: center;
          align-items: center;
          text-align: center;
          color: #f5f5f7;
        }

        input {
          background: rgba(15, 23, 42, 0.9);
          border: 2px solid rgba(255, 255, 255, 0.08);
          padding: 13px 16px;
          margin: 7px 0;
          width: 100%;
          color: #fff;
          border-radius: 12px;
          outline: none;
          font-size: 0.95rem;
          font-family: 'Outfit', sans-serif;
          transition: all 0.3s ease;
        }
        input::placeholder { color: #64748b; }
        input:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.2), 0 0 20px rgba(37, 99, 235, 0.25);
          transform: translateY(-2px);
        }

        .submit-btn {
          border-radius: 12px;
          border: none;
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          color: #fff;
          font-size: 13px;
          font-weight: 700;
          padding: 14px 50px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          cursor: pointer;
          box-shadow: 0 6px 0px #1e40af, 0 10px 25px rgba(0, 0, 0, 0.5), 0 0 20px rgba(37, 99, 235, 0.3);
          transform: translateY(-3px);
          transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          margin-top: 16px;
          position: relative;
          overflow: hidden;
          font-family: 'Outfit', sans-serif;
        }
        .submit-btn::before {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
          transition: left 0.5s;
        }
        .submit-btn:hover::before { left: 100%; }
        .submit-btn:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 0px #1e40af, 0 15px 30px rgba(37, 99, 235, 0.4), 0 0 30px rgba(37, 99, 235, 0.5);
        }
        .submit-btn:active {
          transform: translateY(2px);
          box-shadow: 0 0px 0px #1e40af, 0 5px 10px rgba(0, 0, 0, 0.3);
        }

        .ghost {
          background-color: transparent;
          border: 2px solid rgba(255, 255, 255, 0.7);
          color: #fff;
          padding: 12px 45px;
          border-radius: 12px;
          font-weight: 700;
          font-size: 0.9rem;
          letter-spacing: 1px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: 'Outfit', sans-serif;
        }
        .ghost:hover {
          background-color: rgba(255, 255, 255, 0.15);
          border-color: #60a5fa;
          color: #60a5fa;
          box-shadow: 0 0 20px rgba(96, 165, 250, 0.4);
          transform: scale(1.06);
        }

        .form-container {
          position: absolute;
          top: 0;
          height: 100%;
          transition: all 0.6s ease-in-out;
        }

        .sign-in-container {
          left: 0;
          width: 50%;
          z-index: 2;
        }

        .sign-up-container {
          left: 0;
          width: 50%;
          opacity: 0;
          z-index: 1;
        }

        .container.right-panel-active .sign-in-container {
          transform: translateX(100%);
        }

        .container.right-panel-active .sign-up-container {
          transform: translateX(100%);
          opacity: 1;
          z-index: 5;
        }

        .overlay-container {
          position: absolute;
          top: 0;
          left: 50%;
          width: 50%;
          height: 100%;
          overflow: hidden;
          transition: transform 0.6s ease-in-out;
          z-index: 100;
        }

        .container.right-panel-active .overlay-container {
          transform: translateX(-100%);
        }

        .overlay {
          background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 40%, #3b82f6 70%, #1e40af 100%);
          background-size: 200% 200%;
          animation: gradientShift 8s ease infinite;
          color: #fff;
          position: relative;
          left: -100%;
          height: 100%;
          width: 200%;
          transform: translateX(0);
          transition: transform 0.6s ease-in-out;
          box-shadow: inset 0 0 80px rgba(0, 0, 0, 0.2);
        }

        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .container.right-panel-active .overlay {
          transform: translateX(50%);
        }

        .overlay-panel {
          position: absolute;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 0 40px;
          height: 100%;
          width: 50%;
          transition: transform 0.6s ease-in-out;
        }

        .overlay-panel h1 {
          background: none;
          -webkit-text-fill-color: #fff;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
        }

        .overlay-panel p {
          font-size: 1rem;
          font-weight: 400;
          line-height: 1.6;
          margin: 20px 0 30px;
          opacity: 0.9;
        }

        .overlay-left { transform: translateX(-20%); }
        .overlay-right { right: 0; transform: translateX(0); }
        .container.right-panel-active .overlay-left { transform: translateX(0); }
        .container.right-panel-active .overlay-right { transform: translateX(20%); }

        .social-container { margin: 16px 0; }

        .social-container a {
          border: 2px solid rgba(255, 255, 255, 0.15);
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin: 0 8px;
          height: 44px; width: 44px;
          background: rgba(255, 255, 255, 0.05);
          transition: all 0.3s ease;
          overflow: hidden;
        }
        .social-container a:hover {
          background: rgba(37, 99, 235, 0.3);
          transform: scale(1.15) translateY(-3px);
          box-shadow: 0 6px 15px rgba(37, 99, 235, 0.4);
          border-color: #3b82f6;
        }
        .social-container a img {
          height: 100%; width: 100%;
          object-fit: cover;
          border-radius: 50%;
        }

        span {
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.5);
          margin: 12px 0;
        }

        /* ---- Login Method Tabs ---- */
        .method-tabs {
          display: flex;
          background: rgba(15, 23, 42, 0.9);
          border-radius: 12px;
          padding: 4px;
          gap: 4px;
          width: 100%;
          margin-bottom: 10px;
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .method-tab {
          flex: 1;
          background: none;
          border: none;
          color: #64748b;
          padding: 10px;
          border-radius: 9px;
          font-size: 0.88rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.25s ease;
          font-family: 'Outfit', sans-serif;
        }

        .method-tab.active {
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          color: #fff;
          box-shadow: 0 3px 10px rgba(37, 99, 235, 0.4);
        }

        /* ---- OTP UI ---- */
        .otp-row {
          display: flex;
          gap: 8px;
          width: 100%;
          margin: 7px 0;
        }

        .otp-row input {
          flex: 1;
          margin: 0;
        }

        .send-otp-btn {
          padding: 0 18px;
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          color: #fff;
          border: none;
          border-radius: 12px;
          font-weight: 800;
          font-size: 0.85rem;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.25s;
          font-family: 'Outfit', sans-serif;
          min-width: 90px;
        }
        .send-otp-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .send-otp-btn:hover:not(:disabled) {
          box-shadow: 0 4px 15px rgba(37, 99, 235, 0.5);
          transform: translateY(-2px);
        }

        .otp-input {
          text-align: center;
          letter-spacing: 10px;
          font-size: 1.3rem !important;
          font-weight: 800 !important;
          color: #60a5fa !important;
        }

        .otp-notice {
          background: rgba(37, 99, 235, 0.15);
          border: 1px solid rgba(96, 165, 250, 0.4);
          color: #60a5fa;
          padding: 10px 14px;
          border-radius: 10px;
          font-size: 0.88rem;
          font-weight: 700;
          width: 100%;
          text-align: center;
          margin: 8px 0;
        }

        .mobile-toggle { display: none; }

        @media (max-width: 768px) {
          .container { min-height: 100vh; border-radius: 0; width: 100%; border: none; }
          .form-container { width: 100%; }
          .sign-in-container { left: 0; transform: translateX(0) !important; opacity: 1 !important; z-index: 5 !important; }
          .sign-up-container { left: 0; transform: translateX(0) !important; opacity: 0 !important; z-index: 1 !important; }
          .container.right-panel-active .sign-in-container { opacity: 0 !important; z-index: 1 !important; }
          .container.right-panel-active .sign-up-container { opacity: 1 !important; z-index: 5 !important; }
          .overlay-container { display: none; }
          .mobile-toggle { display: block; margin-top: 20px; font-size: 0.9rem; color: #60a5fa; cursor: pointer; text-decoration: underline; font-weight: 700; }
        }
      `}</style>
    </>
  );
};

export default LoginPage;
