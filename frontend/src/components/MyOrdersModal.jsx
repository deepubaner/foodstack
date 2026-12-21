import React, { useState, useEffect } from "react";

export default function MyOrdersModal({ isOpen, onClose }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen) {
      fetchOrders();
    }
  }, [isOpen]);

  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    const BACKEND = import.meta.env.VITE_API_URL || "http://localhost:5000";
    try {
      let res = await fetch(`${BACKEND}/api/orders`);
      );
      
      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }
      
      const data = await res.json();
      console.log("Orders fetched:", data);
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch orders:", err);
      setError(err.message);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div onClick={onClose} style={styles.backdrop} />
      <div style={styles.modal}>
        <div style={styles.header}>
          <div>
            <h2 style={styles.title}>My Orders</h2>
            <p style={styles.subtitle}>{orders.length} order{orders.length !== 1 ? "s" : ""} found</p>
          </div>
          <button onClick={onClose} style={styles.closeBtn}>✕</button>
        </div>

        <div style={styles.content}>
          {loading ? (
            <div style={styles.loading}>
              <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>📦</div>
              <p>Loading your orders...</p>
            </div>
          ) : error ? (
            <div style={styles.empty}>
              <div style={{ fontSize: "3rem", marginBottom: "12px" }}>⚠️</div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#0a0a0a", margin: "0 0 6px" }}>
                Could not load orders
              </h3>
              <p style={{ fontSize: "0.88rem", color: "#999", marginBottom: "16px" }}>
                {error}
              </p>
              <button onClick={fetchOrders} style={styles.retryBtn}>
                Try Again
              </button>
            </div>
          ) : orders.length === 0 ? (
            <div style={styles.empty}>
              <div style={{ fontSize: "3rem", marginBottom: "12px" }}>🛒</div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#0a0a0a", margin: "0 0 6px" }}>
                No orders yet
              </h3>
              <p style={{ fontSize: "0.88rem", color: "#999" }}>
                Start ordering to see your history here!
              </p>
            </div>
          ) : (
            <div style={styles.ordersList}>
              {orders.map((order) => (
                <div key={order._id} style={styles.orderCard}>
                  <div style={styles.orderHeader}>
                    <div>
                      <div style={styles.orderId}>Order #{order._id.slice(-6)}</div>
                      <div style={styles.orderDate}>
                        {new Date(order.date).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit"
                        })}
                      </div>
                    </div>
                    <div style={styles.orderTotal}>₹{order.total}</div>
                  </div>

                  <div style={styles.itemsList}>
                    {order.items.map((item, idx) => (
                      <div key={idx} style={styles.item}>
                        <div style={styles.vegIndicator}>
                          <div style={styles.vegDot} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={styles.itemName}>{item.name}</div>
                          <div style={styles.itemQty}>Qty: {item.qty}</div>
                        </div>
                        <div style={styles.itemPrice}>₹{item.price * item.qty}</div>
                      </div>
                    ))}
                  </div>

                  <div style={styles.orderFooter}>
                    <span style={styles.statusBadge}>
                      ✓ Delivered
                    </span>
                    <span style={styles.orderItemCount}>
                      {order.items.length} item{order.items.length !== 1 ? "s" : ""}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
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
    width: window.innerWidth <= 768 ? "95%" : "90%",
    maxWidth: "600px",
    maxHeight: window.innerWidth <= 768 ? "90vh" : "85vh",
    zIndex: 10001,
    boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
    fontFamily: "'Inter', sans-serif",
    display: "flex",
    flexDirection: "column"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: window.innerWidth <= 480 ? "16px 16px 12px" : "24px 24px 16px",
    borderBottom: "1px solid #f0f0f0"
  },
  closeBtn: {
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
    fontSize: window.innerWidth <= 480 ? "1.2rem" : "1.4rem",
    fontWeight: 800,
    color: "#0a0a0a",
    margin: 0
  },
  subtitle: {
    fontSize: window.innerWidth <= 480 ? "0.78rem" : "0.85rem",
    color: "#777",
    margin: "4px 0 0"
  },
  content: {
    flex: 1,
    overflowY: "auto",
    padding: window.innerWidth <= 480 ? "16px" : "20px 24px"
  },
  loading: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "60px 20px",
    textAlign: "center",
    color: "#777"
  },
  empty: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "60px 20px",
    textAlign: "center"
  },
  ordersList: {
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  },
  orderCard: {
    background: "#fafafa",
    border: "2px solid #f0f0f0",
    borderRadius: "12px",
    padding: "16px",
    transition: "all 0.2s"
  },
  orderHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "12px",
    paddingBottom: "12px",
    borderBottom: "1px dashed #e0e0e0"
  },
  orderId: {
    fontSize: "0.95rem",
    fontWeight: 800,
    color: "#0a0a0a",
    marginBottom: "4px"
  },
  orderDate: {
    fontSize: "0.78rem",
    color: "#999"
  },
  orderTotal: {
    fontSize: "1.1rem",
    fontWeight: 900,
    color: "#0a0a0a"
  },
  itemsList: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginBottom: "12px"
  },
  item: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "8px",
    background: "#fff",
    borderRadius: "8px"
  },
  vegIndicator: {
    width: 14,
    height: 14,
    border: "1.5px solid #1a8a1a",
    borderRadius: "3px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0
  },
  vegDot: {
    width: 7,
    height: 7,
    borderRadius: "50%",
    background: "#1a8a1a"
  },
  itemName: {
    fontSize: "0.9rem",
    fontWeight: 700,
    color: "#0a0a0a"
  },
  itemQty: {
    fontSize: "0.78rem",
    color: "#999"
  },
  itemPrice: {
    fontSize: "0.88rem",
    fontWeight: 800,
    color: "#0a0a0a"
  },
  orderFooter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: "12px",
    borderTop: "1px dashed #e0e0e0"
  },
  statusBadge: {
    background: "#dcfce7",
    color: "#15803d",
    padding: "4px 12px",
    borderRadius: "6px",
    fontSize: "0.78rem",
    fontWeight: 700
  },
  orderItemCount: {
    fontSize: "0.82rem",
    color: "#777",
    fontWeight: 600
  },
  retryBtn: {
    padding: "10px 24px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: 700,
    fontSize: "0.9rem",
    cursor: "pointer",
    fontFamily: "'Inter', sans-serif"
  }
};
