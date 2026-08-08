import React, { useEffect, useState } from "react";
import axios from "axios";

const ORDER_STATUS_STEPS = ["Order Placed", "Preparing", "Out for Delivery", "Delivered"];

function StatusTracker({ statusIndex }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 0, margin: "14px 0 4px" }}>
      {ORDER_STATUS_STEPS.map((step, idx) => {
        const done = idx <= statusIndex;
        const active = idx === statusIndex;
        return (
          <React.Fragment key={step}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: idx < ORDER_STATUS_STEPS.length - 1 ? "none" : 1, minWidth: 0 }}>
              <div style={{
                width: 26, height: 26, borderRadius: "50%",
                background: done ? "#0a0a0a" : "#e8e8e8",
                border: active ? "3px solid #0a0a0a" : done ? "none" : "2px solid #ddd",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
                boxShadow: active ? "0 0 0 4px rgba(0,0,0,0.1)" : "none",
                transition: "all 0.3s"
              }}>
                {done && (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.5">
                    <polyline points="20,6 9,17 4,12"/>
                  </svg>
                )}
              </div>
              <span style={{
                fontSize: "0.64rem", marginTop: "4px", fontWeight: active ? 700 : 500,
                color: done ? "#0a0a0a" : "#aaa", textAlign: "center",
                whiteSpace: "nowrap", letterSpacing: "0px"
              }}>
                {step}
              </span>
            </div>
            {idx < ORDER_STATUS_STEPS.length - 1 && (
              <div style={{
                flex: 1, height: 2,
                background: idx < statusIndex ? "#0a0a0a" : "#e8e8e8",
                marginBottom: "16px", transition: "all 0.3s", minWidth: "10px"
              }} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default function MyOrdersModal({ isOpen, onClose }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("all"); // 'current' | 'past' | 'all'
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    if (isOpen) fetchOrders();
  }, [isOpen]);

  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get("https://foodstack-backend-x95p.onrender.com/api/orders");
      // Sort newest first
      const sorted = [...res.data].sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
      setOrders(sorted);
    } catch (err) {
      setError("Unable to load orders. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const currentUser = JSON.parse(localStorage.getItem("foodstackUser") || "null");

  // Simulate: most recent order is "current", rest are "past"
  const currentOrders = orders.slice(0, 1);
  const pastOrders = orders.slice(1);
  const displayOrders = activeTab === "current" ? currentOrders : activeTab === "past" ? pastOrders : orders;

  const formatDate = (dateStr) => {
    if (!dateStr) return "Just now";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  };

  const getStatusIndex = (order, idx) => {
    // Simulate: latest order is "Preparing", older orders are "Delivered"
    if (idx === 0 && orders.length > 0) return 1; // Preparing
    return 3; // Delivered
  };

  return (
    <div style={styles.backdrop} onClick={onClose}>
      <div style={styles.sheet} onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div style={styles.header}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={styles.headerIcon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" strokeWidth="2.5">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/>
                <rect x="9" y="3" width="6" height="4" rx="1"/>
                <line x1="9" y1="12" x2="15" y2="12"/>
                <line x1="9" y1="16" x2="13" y2="16"/>
              </svg>
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 800, color: "#0a0a0a", letterSpacing: "-0.3px" }}>
                My Orders
              </h2>
              {currentUser && (
                <p style={{ margin: 0, fontSize: "0.78rem", color: "#888" }}>
                  {currentUser.name || currentUser.email || currentUser.mobile}
                </p>
              )}
            </div>
          </div>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <button onClick={fetchOrders} style={styles.refreshBtn} title="Refresh">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5">
                <polyline points="23,4 23,11 16,11"/>
                <path d="M20.49 15a9 9 0 11-2.12-9.36L23 11"/>
              </svg>
            </button>
            <button onClick={onClose} style={styles.closeBtn}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Tab Bar */}
        <div style={styles.tabBar}>
          {[["all", "All Orders"], ["current", "Current"], ["past", "Past"]].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              style={{
                ...styles.tabBtn,
                ...(activeTab === key ? styles.tabBtnActive : {})
              }}
            >
              {label}
              {key === "current" && currentOrders.length > 0 && (
                <span style={styles.tabBadge}>{currentOrders.length}</span>
              )}
              {key === "all" && orders.length > 0 && (
                <span style={styles.tabBadge}>{orders.length}</span>
              )}
            </button>
          ))}
        </div>

        {/* Body */}
        <div style={styles.body}>
          {loading && (
            <div style={styles.centeredState}>
              <div style={styles.spinner} />
              <p style={{ color: "#888", fontSize: "0.9rem", marginTop: "12px" }}>Loading your orders...</p>
            </div>
          )}

          {error && (
            <div style={styles.centeredState}>
              <div style={{ fontSize: "2.5rem", marginBottom: "8px" }}>⚠️</div>
              <p style={{ color: "#555", fontWeight: 600 }}>{error}</p>
              <button onClick={fetchOrders} style={styles.retryBtn}>Retry</button>
            </div>
          )}

          {!loading && !error && displayOrders.length === 0 && (
            <div style={styles.centeredState}>
              <div style={{ fontSize: "3.5rem", marginBottom: "12px" }}>📋</div>
              <h3 style={{ color: "#0a0a0a", fontWeight: 800, margin: "0 0 6px", fontSize: "1.05rem" }}>
                {activeTab === "current" ? "No Active Orders" : "No Orders Yet"}
              </h3>
              <p style={{ color: "#aaa", fontSize: "0.85rem", margin: 0, maxWidth: "220px", textAlign: "center" }}>
                {activeTab === "current"
                  ? "You don't have any active orders right now."
                  : "Browse restaurants and place your first order!"}
              </p>
            </div>
          )}

          {!loading && !error && displayOrders.map((order, idx) => {
            const statusIndex = getStatusIndex(order, idx);
            const isCurrent = idx === 0 && activeTab !== "past";
            const isExpanded = expandedOrder === order._id;
            const orderTotal = order.total || order.items?.reduce((s, i) => s + i.price * i.qty, 0) || 0;

            return (
              <div key={order._id} style={{
                ...styles.orderCard,
                ...(isCurrent && activeTab === "all" ? styles.currentOrderHighlight : {})
              }}>
                {/* Order Card Header */}
                <div style={styles.orderCardHeader}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                    {isCurrent && activeTab !== "past" && (
                      <span style={styles.currentBadge}>
                        <span style={styles.pulsingDot} />
                        Active Order
                      </span>
                    )}
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ fontSize: "0.82rem", fontWeight: 800, color: "#0a0a0a", letterSpacing: "0.5px" }}>
                        #{order._id.slice(-8).toUpperCase()}
                      </span>
                      <span style={isCurrent ? styles.statusBadgeActive : styles.statusBadgeDone}>
                        {isCurrent ? "🍳 Preparing" : "✓ Delivered"}
                      </span>
                    </div>
                    <span style={{ fontSize: "0.76rem", color: "#aaa" }}>{formatDate(order.date)}</span>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "1.15rem", fontWeight: 900, color: "#0a0a0a" }}>₹{orderTotal}</div>
                    <div style={{ fontSize: "0.75rem", color: "#aaa" }}>{order.items?.length || 0} items</div>
                  </div>
                </div>

                {/* Live Tracker for current orders */}
                {isCurrent && activeTab !== "past" && (
                  <StatusTracker statusIndex={statusIndex} />
                )}

                {/* Items preview */}
                <div style={styles.itemsPreview}>
                  {order.items?.slice(0, isExpanded ? undefined : 2).map((item, i) => (
                    <div key={i} style={styles.itemLine}>
                      <span style={{ color: "#555", fontSize: "0.85rem" }}>
                        <span style={{ fontWeight: 700, color: "#0a0a0a" }}>{item.qty}×</span> {item.name}
                      </span>
                      <span style={{ fontWeight: 700, fontSize: "0.85rem", color: "#0a0a0a" }}>
                        ₹{(item.price * item.qty).toFixed(0)}
                      </span>
                    </div>
                  ))}
                  {!isExpanded && order.items?.length > 2 && (
                    <button
                      onClick={() => setExpandedOrder(order._id)}
                      style={styles.viewMoreBtn}
                    >
                      + {order.items.length - 2} more items
                    </button>
                  )}
                  {isExpanded && (
                    <button
                      onClick={() => setExpandedOrder(null)}
                      style={styles.viewMoreBtn}
                    >
                      Show less
                    </button>
                  )}
                </div>

                {/* Footer */}
                <div style={styles.orderFooter}>
                  <div style={styles.deliveryInfo}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                    <span style={{ fontSize: "0.75rem", color: "#888" }}>Home delivery</span>
                  </div>
                  {isCurrent && (
                    <button style={styles.trackBtn}>Track Order →</button>
                  )}
                  {!isCurrent && (
                    <button style={styles.reorderBtn}>Reorder</button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const styles = {
  backdrop: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    backdropFilter: "blur(4px)",
    zIndex: 1300,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "16px",
    fontFamily: "'Inter', 'Outfit', sans-serif"
  },
  sheet: {
    background: "#fff",
    borderRadius: "20px",
    width: "100%",
    maxWidth: "480px",
    maxHeight: "88vh",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    boxShadow: "0 30px 80px rgba(0,0,0,0.25)"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 20px",
    borderBottom: "1px solid #f0f0f0"
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: "12px",
    background: "#f5f5f5",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  refreshBtn: {
    background: "#f5f5f5",
    border: "none",
    width: 34,
    height: 34,
    borderRadius: "50%",
    cursor: "pointer",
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
    justifyContent: "center"
  },
  tabBar: {
    display: "flex",
    gap: "4px",
    padding: "12px 20px",
    borderBottom: "1px solid #f0f0f0",
    background: "#fafafa"
  },
  tabBtn: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "8px 16px",
    border: "none",
    borderRadius: "10px",
    background: "transparent",
    color: "#888",
    fontSize: "0.86rem",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s"
  },
  tabBtnActive: {
    background: "#0a0a0a",
    color: "#fff"
  },
  tabBadge: {
    background: "#E23744",
    color: "#fff",
    borderRadius: "10px",
    padding: "1px 6px",
    fontSize: "0.7rem",
    fontWeight: 800
  },
  body: {
    flex: 1,
    overflowY: "auto",
    padding: "16px 20px",
    display: "flex",
    flexDirection: "column",
    gap: "14px"
  },
  centeredState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "50px 20px",
    textAlign: "center"
  },
  spinner: {
    width: 36,
    height: 36,
    border: "3px solid #f0f0f0",
    borderTop: "3px solid #0a0a0a",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite"
  },
  retryBtn: {
    marginTop: "14px",
    padding: "10px 24px",
    background: "#0a0a0a",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: "0.88rem"
  },
  orderCard: {
    background: "#fff",
    border: "1.5px solid #f0f0f0",
    borderRadius: "16px",
    padding: "16px",
    transition: "all 0.2s"
  },
  currentOrderHighlight: {
    borderColor: "#0a0a0a",
    background: "#fafafa"
  },
  orderCardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start"
  },
  currentBadge: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    fontSize: "0.72rem",
    fontWeight: 700,
    color: "#1a8a1a",
    marginBottom: "2px"
  },
  pulsingDot: {
    display: "inline-block",
    width: 7,
    height: 7,
    borderRadius: "50%",
    background: "#1a8a1a",
    animation: "pulse 1.4s infinite"
  },
  statusBadgeActive: {
    background: "#FFF4E5",
    color: "#D96A00",
    padding: "3px 8px",
    borderRadius: "6px",
    fontSize: "0.72rem",
    fontWeight: 700
  },
  statusBadgeDone: {
    background: "#E8F5E9",
    color: "#1a8a1a",
    padding: "3px 8px",
    borderRadius: "6px",
    fontSize: "0.72rem",
    fontWeight: 700
  },
  itemsPreview: {
    margin: "12px 0 10px",
    display: "flex",
    flexDirection: "column",
    gap: "6px"
  },
  itemLine: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  viewMoreBtn: {
    background: "none",
    border: "none",
    color: "#E23744",
    fontSize: "0.8rem",
    fontWeight: 700,
    cursor: "pointer",
    padding: 0,
    textAlign: "left"
  },
  orderFooter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "12px",
    paddingTop: "12px",
    borderTop: "1px solid #f0f0f0"
  },
  deliveryInfo: {
    display: "flex",
    alignItems: "center",
    gap: "5px"
  },
  trackBtn: {
    background: "#0a0a0a",
    color: "#fff",
    border: "none",
    padding: "7px 16px",
    borderRadius: "8px",
    fontSize: "0.8rem",
    fontWeight: 700,
    cursor: "pointer"
  },
  reorderBtn: {
    background: "#fff",
    color: "#0a0a0a",
    border: "1.5px solid #0a0a0a",
    padding: "7px 16px",
    borderRadius: "8px",
    fontSize: "0.8rem",
    fontWeight: 700,
    cursor: "pointer"
  }
};
