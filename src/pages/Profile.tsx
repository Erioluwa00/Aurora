import React, { useState } from "react";
import { User, MapPin, ClipboardList, ShieldAlert, Phone, Mail, Edit3, Save } from "lucide-react";
import { useCartStore } from "../store/useCartStore";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export const Profile: React.FC = () => {
  const { clientProfile, setClientProfile, localOrders } = useCartStore();

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(clientProfile?.name || "");
  const [phone, setPhone] = useState(clientProfile?.phone || "");
  const [email, setEmail] = useState(clientProfile?.email || "");
  const [address, setAddress] = useState(clientProfile?.address || "");

  // Fetch orders from Convex if customerPhone exists and Convex is configured
  const dbOrders = useQuery(
    api.orders.listByPhone,
    phone ? { customerPhone: phone } : "skip" as any
  );

  const handleSave = () => {
    setClientProfile({ name, phone, email, address });
    setEditing(false);
  };

  // Combine live database orders and local orders fallback (avoiding duplicates by orderNumber)
  const getCombinedOrders = () => {
    const combined: any[] = [];
    const seenNumbers = new Set();

    // 1. Add database orders if they loaded
    if (dbOrders && Array.isArray(dbOrders)) {
      dbOrders.forEach((order) => {
        const itemsText = order.items.map((i: any) => `${i.name} x${i.quantity}`).join(", ");
        combined.push({
          id: order.orderNumber,
          date: new Date(order.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }),
          items: itemsText,
          total: order.total,
          status: order.status === "pending" 
            ? "WhatsApp Verification" 
            : order.status === "paid" 
            ? "Paid & Verifying" 
            : order.status === "shipped" 
            ? "Shipped" 
            : order.status === "cancelled" 
            ? "Cancelled" 
            : order.status,
        });
        seenNumbers.add(order.orderNumber);
      });
    }

    // 2. Add local orders if not already in the list
    if (localOrders && Array.isArray(localOrders)) {
      localOrders.forEach((order) => {
        if (!seenNumbers.has(order.orderNumber)) {
          combined.push({
            id: order.orderNumber,
            date: order.date,
            items: order.items,
            total: order.total,
            status: order.status,
          });
          seenNumbers.add(order.orderNumber);
        }
      });
    }

    return combined;
  };

  const displayOrders = getCombinedOrders();

  // If profile is completely empty, default to "Erioluwa A." for visual editorial feel
  const displayName = clientProfile?.name || "Erioluwa A.";
  const displayAddress = clientProfile?.address || "No shipping address saved. Complete a profile to prefill checkout.";
  const displayTier = clientProfile?.name ? "Silver Tier Member" : "Platinum Tier Member"; // default mock tier

  return (
    <div style={{ padding: "60px 0 120px" }}>
      <div className="container">
        <h1 style={{ fontSize: "42px", marginBottom: "48px", borderBottom: "1px solid var(--border-color)", paddingBottom: "24px", fontFamily: "var(--font-serif)" }}>
          Client Space
        </h1>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 2.2fr", gap: "60px", alignItems: "start" }}>
          {/* Profile Card */}
          <div style={{ background: "var(--bg-secondary)", border: "1px solid var(--border-color)", padding: "40px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "32px" }}>
              <div style={{ width: "60px", height: "60px", borderRadius: "50%", background: "rgba(212, 175, 55, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold)" }}>
                <User size={28} style={{ margin: "auto" }} />
              </div>
              <div>
                <h3 style={{ fontSize: "20px", fontFamily: "var(--font-serif)", margin: 0 }}>{displayName}</h3>
                <p style={{ fontSize: "12px", color: "var(--text-secondary)", margin: "4px 0 0" }}>{displayTier}</p>
              </div>
            </div>

            {/* Profile fields */}
            <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.15em", color: "var(--text-muted)", textTransform: "uppercase" }}>
                  CLIENT PROFILE DETAILS
                </span>
                {!editing ? (
                  <button 
                    onClick={() => setEditing(true)} 
                    style={{ background: "transparent", border: "none", color: "var(--gold)", fontSize: "11px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}
                  >
                    <Edit3 size={12} /> EDIT
                  </button>
                ) : (
                  <button 
                    onClick={handleSave} 
                    style={{ background: "transparent", border: "none", color: "var(--gold)", fontSize: "11px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}
                  >
                    <Save size={12} /> SAVE
                  </button>
                )}
              </div>

              {!editing ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "13px", color: "var(--text-secondary)" }}>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <User size={13} color="var(--gold)" />
                    <span>{clientProfile?.name || "No name set"}</span>
                  </div>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <Phone size={13} color="var(--gold)" />
                    <span>{clientProfile?.phone || "No phone set"}</span>
                  </div>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <Mail size={13} color="var(--gold)" />
                    <span>{clientProfile?.email || "No email set"}</span>
                  </div>
                  <div style={{ display: "flex", gap: "8px", alignItems: "flex-start", marginTop: "4px" }}>
                    <MapPin size={13} color="var(--gold)" style={{ marginTop: "3px", flexShrink: 0 }} />
                    <p style={{ margin: 0 }}>{displayAddress}</p>
                  </div>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div>
                    <label style={{ fontSize: "9px", letterSpacing: "0.1em", color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>FULL NAME</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      style={{ width: "100%", background: "var(--bg-primary)", border: "1px solid var(--border-color)", color: "var(--text-primary)", padding: "8px 12px", fontSize: "13px" }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: "9px", letterSpacing: "0.1em", color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>PHONE NUMBER (FOR RETRIEVAL)</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      style={{ width: "100%", background: "var(--bg-primary)", border: "1px solid var(--border-color)", color: "var(--text-primary)", padding: "8px 12px", fontSize: "13px" }}
                      placeholder="e.g. +234..."
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: "9px", letterSpacing: "0.1em", color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>EMAIL ADDRESS</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={{ width: "100%", background: "var(--bg-primary)", border: "1px solid var(--border-color)", color: "var(--text-primary)", padding: "8px 12px", fontSize: "13px" }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: "9px", letterSpacing: "0.1em", color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>SHIPPING ADDRESS</label>
                    <textarea
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      style={{ width: "100%", background: "var(--bg-primary)", border: "1px solid var(--border-color)", color: "var(--text-primary)", padding: "8px 12px", fontSize: "13px", resize: "none" }}
                      rows={3}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Orders Box */}
          <div>
            <h2 style={{ fontSize: "24px", marginBottom: "24px", display: "flex", alignItems: "center", gap: "12px", fontFamily: "var(--font-serif)" }}>
              <ClipboardList size={20} color="var(--gold)" /> Order History
            </h2>

            {displayOrders.length === 0 ? (
              <div style={{ border: "1px dashed var(--border-color)", padding: "48px", textAlign: "center", color: "var(--text-secondary)" }}>
                <ClipboardList size={32} color="var(--text-muted)" style={{ marginBottom: "16px" }} />
                <h4 style={{ fontSize: "16px", margin: "0 0 8px 0" }}>NO ORDERS DETECTED</h4>
                <p style={{ fontSize: "12px", margin: 0 }}>
                  You have not placed any orders yet, or your profile phone number does not match any order records.
                </p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {displayOrders.map((order) => (
                  <div key={order.id} style={{ border: "1px solid var(--border-color)", background: "var(--bg-secondary)", padding: "24px 30px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <span style={{ fontSize: "11px", letterSpacing: "0.15em", color: "var(--text-muted)", fontWeight: 500 }}>
                        ORDER NUMBER: #{order.id}
                      </span>
                      <h4 style={{ fontSize: "16px", marginTop: "6px", marginBottom: "8px", fontWeight: 400 }}>{order.items}</h4>
                      <p style={{ fontSize: "12px", color: "var(--text-secondary)", margin: 0 }}>Placed on {order.date}</p>
                    </div>

                    <div style={{ textAlign: "right", marginLeft: "20px", flexShrink: 0 }}>
                      <p style={{ fontSize: "16px", fontWeight: 600, color: "var(--gold)", marginBottom: "8px", margin: 0 }}>
                        ₦{order.total.toLocaleString()}
                      </p>
                      <span
                        style={{
                          fontSize: "9px",
                          fontWeight: 600,
                          letterSpacing: "0.15em",
                          textTransform: "uppercase",
                          display: "inline-block",
                          marginTop: "8px",
                          padding: "4px 10px",
                          border: "1px solid",
                          borderColor: 
                            order.status.toLowerCase() === "delivered" || order.status.toLowerCase() === "shipped" 
                              ? "#22c55e" 
                              : order.status.toLowerCase() === "cancelled" 
                              ? "#ef4444" 
                              : "var(--gold)",
                          color: 
                            order.status.toLowerCase() === "delivered" || order.status.toLowerCase() === "shipped" 
                              ? "#22c55e" 
                              : order.status.toLowerCase() === "cancelled" 
                              ? "#ef4444" 
                              : "var(--gold)",
                          borderRadius: "12px"
                        }}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: "flex", gap: "12px", background: "rgba(212, 175, 55, 0.05)", border: "1px solid var(--border-gold)", padding: "24px", marginTop: "32px" }}>
              <ShieldAlert size={20} color="var(--gold)" style={{ flexShrink: 0 }} />
              <p style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: "1.6", margin: 0 }}>
                Orders marked as <strong>WhatsApp Verification</strong> or <strong>pending</strong> require confirming payment and logistics details. Your order history automatically retrieves purchases matching your phone number when you connect to a live Convex backend.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
