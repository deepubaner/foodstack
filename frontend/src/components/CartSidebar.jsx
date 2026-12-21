import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import AuthModal from "./AuthModal";
import MyOrdersModal from "./MyOrdersModal";

export default function CartSidebar() {
  const { cart, dispatch, total } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isOrdersModalOpen, setIsOrdersModalOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const toggleSidebar = () => setIsOpen(prev => !prev);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleCheckoutClick = () => {
    if (!cart.length) return;
    const user = localStorage.getItem("foodstackUser");
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }
    processOrder();
  };

  const processOrder = async () => {
    const payload = {
      items: cart.map(({ name, qty, price }) => ({ name, qty, price })),
      total,
      date: new Date().toISOString()
    };

    console.log("Placing order:", payload);

    const BACKEND = import.meta.env.VITE_API_URL || "http://localhost:5000";

    try {
      const res = await fetch(`${BACKEND}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || `Server error: ${res.status}`);
      }

      const result = await res.json();
      console.log("Order placed successfully:", result);

      setOrderSuccess(true);
      dispatch({ type: "CLEAR" });

      setTimeout(() => {
        setOrderSuccess(false);
        setIsOpen(false);
        setIsOrdersModalOpen(true);
      }, 2000);
    } catch (e) {
      console.error("Order placement error:", e);
      alert("❌ Order failed: " + e.message + "\n\nMake sure backend server is running!");
    }
  };

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const deliveryFee = subtotal > 0 ? 30 : 0;
  const tax = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + deliveryFee + tax;

  return (
    <>
      {/* Floating action buttons */}
      <div style={styles.floatingGroup}>
        <button
          onClick={() => setIsOrdersModalOpen(true)}
          style={styles.ordersBtn}
          title="My Orders"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/>
            <rect x="9" y="3" width="6" height="4" rx="1"/>
            <line x1="9" y1="12" x2="15" y2="12"/>
            <line x1="9" y1="16" x2="13" y2="16"/>
          </svg>
          My Orders
        </button>

        <button
          onClick={toggleSidebar}
          style={styles.cartBtn}
          title="View Cart"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 001.99 1.61H19a2 2 0 001.99-1.75l1.38-9.25H6"/>
          </svg>
          {cartCount > 0 && <span style={styles.cartBadge}>{cartCount}</span>}
        </button>
      </div>

      {/* Cart Drawer */}
      <div style={{
        position: "fixed", top: 0, right: 0, height: "100vh", 
        width: window.innerWidth <= 480 ? "100vw" : window.innerWidth <= 768 ? "90vw" : 380,
        maxWidth: 420,
        background: "#fff", zIndex: 1200,
        transform: isOpen ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.35s cubic-bezier(0.4,0,0.2,1)",
        display: "flex", flexDirection: "column",
        boxShadow: "-8px 0 40px rgba(0,0,0,0.15)",
        fontFamily: "'Inter', 'Outfit', sans-serif"
      }}>
        {/* Drawer Header */}
        <div style={styles.drawerHeader}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={styles.drawerHeaderIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.5">
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 001.99 1.61H19a2 2 0 001.99-1.75l1.38-9.25H6"/>
                </svg>
              </div>
              <div>
                <h2 style={{ margin: 0, fontSize: "1.15rem", fontWeight: 800, color: "#0a0a0a", letterSpacing: "-0.3px" }}>
                  Your Cart
                </h2>
                <p style={{ margin: 0, fontSize: "0.78rem", color: "#888", fontWeight: 500 }}>
                  {cartCount} item{cartCount !== 1 ? "s" : ""} added
                </p>
              </div>
            </div>
          </div>
          <button onClick={toggleSidebar} style={styles.closeBtn}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Success Banner */}
        {orderSuccess && (
          <div style={styles.successBanner}>
            <span style={{ fontSize: "1.5rem" }}>🎉</span>
            <div>
              <div style={{ fontWeight: 800, fontSize: "1rem" }}>Order Placed!</div>
              <div style={{ fontSize: "0.82rem", opacity: 0.85 }}>Redirecting to your orders...</div>
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px" }}>
          {cart.length === 0 ? (
            <div style={styles.emptyCart}>
              <div style={{ fontSize: "3.5rem", marginBottom: "12px" }}>🛒</div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#0a0a0a", margin: "0 0 6px" }}>
                Your cart is empty
              </h3>
              <p style={{ fontSize: "0.85rem", color: "#999", margin: 0 }}>
                Browse restaurants and add items to get started
              </p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {cart.map(item => (
                <div key={item._id} style={styles.cartItem}>
                  <div style={styles.itemVeg}>
                    <div style={styles.vegDot} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, color: "#0a0a0a", fontSize: "0.92rem", lineHeight: 1.3 }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: "0.8rem", color: "#888", marginTop: "2px" }}>
                      ₹{item.price} × {item.qty}
                    </div>
                  </div>
                  <div style={styles.qtyControl}>
                    <button style={styles.qtyBtnMinus} onClick={() => dispatch({ type: "DEC", id: item._id })}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <line x1="5" y1="12" x2="19" y2="12"/>
                      </svg>
                    </button>
                    <span style={{ fontSize: "0.9rem", fontWeight: 800, color: "#0a0a0a", minWidth: "20px", textAlign: "center" }}>
                      {item.qty}
                    </span>
                    <button style={styles.qtyBtnPlus} onClick={() => dispatch({ type: "INC", id: item._id })}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                      </svg>
                    </button>
                  </div>
                  <div style={{ width: "58px", textAlign: "right", fontWeight: 800, color: "#0a0a0a", fontSize: "0.92rem" }}>
                    ₹{item.price * item.qty}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bill Summary + Checkout */}
        {cart.length > 0 && (
          <div style={styles.billArea}>
            <div style={styles.billTitle}>Bill Summary</div>
            <div style={styles.billRow}>
              <span>Item Total</span>
              <span style={{ fontWeight: 700 }}>₹{subtotal}</span>
            </div>
            <div style={styles.billRow}>
              <span>Delivery Fee</span>
              <span style={{ fontWeight: 700 }}>₹{deliveryFee}</span>
            </div>
            <div style={styles.billRow}>
              <span>GST (5%)</span>
              <span style={{ fontWeight: 700 }}>₹{tax}</span>
            </div>
            <div style={{ ...styles.billRow, ...styles.grandTotalRow }}>
              <span>To Pay</span>
              <span>₹{grandTotal}</span>
            </div>
            <button
              onClick={handleCheckoutClick}
              style={styles.checkoutBtn}
            >
              Proceed to Pay · ₹{grandTotal}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginLeft: "6px" }}>
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/>
              </svg>
            </button>
            <p style={{ textAlign: "center", fontSize: "0.75rem", color: "#aaa", margin: "10px 0 0" }}>
              🔒 Secure checkout — 100% safe
            </p>
          </div>
        )}
      </div>

      {/* Backdrop */}
      {isOpen && (
        <div
          onClick={toggleSidebar}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 1100, backdropFilter: "blur(3px)" }}
        />
      )}

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={() => {
          setIsAuthModalOpen(false);
          processOrder();
        }}
      />

      {/* Orders Modal */}
      <MyOrdersModal
        isOpen={isOrdersModalOpen}
        onClose={() => setIsOrdersModalOpen(false)}
      />
    </>
  );
}

const styles = {
  floatingGroup: {
    position: "fixed",
    bottom: window.innerWidth <= 768 ? 16 : 24,
    right: window.innerWidth <= 768 ? 16 : 24,
    display: "flex",
    flexDirection: window.innerWidth <= 480 ? "column-reverse" : "row",
    alignItems: "center",
    gap: window.innerWidth <= 480 ? "8px" : "10px",
    zIndex: 1001,
    fontFamily: "'Inter', 'Outfit', sans-serif"
  },
  ordersBtn: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    height: window.innerWidth <= 768 ? 42 : 46,
    padding: window.innerWidth <= 480 ? "0 14px" : "0 18px",
    borderRadius: window.innerWidth <= 768 ? "21px" : "23px",
    background: "#0a0a0a",
    color: "#fff",
    border: "none",
    fontSize: window.innerWidth <= 480 ? "0.8rem" : "0.88rem",
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
    letterSpacing: "0.2px",
    transition: "all 0.2s ease"
  },
  cartBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: window.innerWidth <= 768 ? 48 : 52,
    height: window.innerWidth <= 768 ? 48 : 52,
    borderRadius: "50%",
    background: "#0a0a0a",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
    position: "relative",
    transition: "all 0.2s ease"
  },
  cartBadge: {
    position: "absolute",
    top: -5,
    right: -5,
    background: "#E23744",
    color: "#fff",
    borderRadius: "50%",
    width: 20,
    height: 20,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "0.7rem",
    fontWeight: 900,
    border: "2px solid #fff"
  },
  drawerHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: window.innerWidth <= 480 ? "14px 16px" : "18px 20px",
    borderBottom: "1px solid #f0f0f0",
    background: "#fff"
  },
  drawerHeaderIcon: {
    width: window.innerWidth <= 480 ? 32 : 36,
    height: window.innerWidth <= 480 ? 32 : 36,
    borderRadius: "10px",
    background: "#f5f5f5",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  closeBtn: {
    background: "#f5f5f5",
    border: "none",
    width: 34,
    height: 34,
    borderRadius: "50%",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s"
  },
  successBanner: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background: "#0a0a0a",
    color: "#fff",
    padding: "16px 20px",
    animation: "slideDown 0.3s ease"
  },
  emptyCart: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "60px 20px",
    textAlign: "center"
  },
  cartItem: {
    display: "flex",
    alignItems: "center",
    gap: window.innerWidth <= 480 ? "8px" : "12px",
    padding: window.innerWidth <= 480 ? "10px" : "14px",
    background: "#fafafa",
    borderRadius: "12px",
    border: "1px solid #f0f0f0",
    flexWrap: window.innerWidth <= 360 ? "wrap" : "nowrap"
  },
  itemVeg: {
    width: 16,
    height: 16,
    border: "1.5px solid #1a8a1a",
    borderRadius: "3px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0
  },
  vegDot: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: "#1a8a1a"
  },
  qtyControl: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "#fff",
    border: "1.5px solid #e0e0e0",
    borderRadius: "8px",
    padding: "5px 10px"
  },
  qtyBtnMinus: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: 0,
    display: "flex",
    color: "#E23744"
  },
  qtyBtnPlus: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: 0,
    display: "flex",
    color: "#1a8a1a"
  },
  billArea: {
    borderTop: "8px solid #f5f5f5",
    padding: window.innerWidth <= 480 ? "14px 16px 16px" : "18px 20px 20px",
    background: "#fff"
  },
  billTitle: {
    fontSize: "0.9rem",
    fontWeight: 800,
    color: "#0a0a0a",
    marginBottom: "12px",
    textTransform: "uppercase",
    letterSpacing: "0.5px"
  },
  billRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "0.88rem",
    color: "#555",
    marginBottom: "8px"
  },
  grandTotalRow: {
    fontWeight: 800,
    fontSize: "1rem",
    color: "#0a0a0a",
    borderTop: "1px dashed #e0e0e0",
    paddingTop: "10px",
    marginTop: "4px",
    marginBottom: "16px"
  },
  checkoutBtn: {
    width: "100%",
    padding: window.innerWidth <= 480 ? "13px" : "15px",
    background: "#0a0a0a",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    fontWeight: 800,
    fontSize: window.innerWidth <= 480 ? "0.9rem" : "0.97rem",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    letterSpacing: "0.2px",
    transition: "all 0.2s",
    minHeight: "44px"
  }
};
