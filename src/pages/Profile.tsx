import React, { useState } from "react";
import { User, MapPin, ClipboardList, ShieldAlert } from "lucide-react";

export const Profile: React.FC = () => {
  const [address, setAddress] = useState("123 Luxury Avenue, Ikoyi, Lagos");
  const [editing, setEditing] = useState(false);
  const [inputValue, setInputValue] = useState(address);

  const mockOrders = [
    {
      id: "AUR-87421",
      date: "May 28, 2026",
      items: "The Aurora Halo Ring x1",
      total: 1250000,
      status: "WhatsApp Verification",
    },
    {
      id: "AUR-34901",
      date: "April 15, 2026",
      items: "Celestial Solstice Pendant x1",
      total: 950000,
      status: "Delivered",
    },
  ];

  const handleSave = () => {
    setAddress(inputValue);
    setEditing(false);
  };

  return (
    <div style={{ padding: "60px 0 120px" }}>
      <div className="container">
        <h1 style={{ fontSize: "42px", marginBottom: "48px", borderBottom: "1px solid var(--border-color)", paddingBottom: "24px" }}>
          Client Space
        </h1>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "60px", alignItems: "start" }}>
          {/* Profile Card */}
          <div style={{ background: "var(--bg-secondary)", border: "1px solid var(--border-color)", padding: "40px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "32px" }}>
              <div style={{ width: "60px", height: "60px", borderRadius: "50%", background: "var(--gold-light)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold)" }}>
                <User size={28} style={{ margin: "auto" }} />
              </div>
              <div>
                <h3 style={{ fontSize: "20px" }}>Erioluwa A.</h3>
                <p style={{ fontSize: "12px", color: "var(--text-secondary)" }}>Platinum Tier Member</p>
              </div>
            </div>

            {/* Address box */}
            <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <span style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.15em", color: "var(--text-muted)", textTransform: "uppercase" }}>
                  SHIPPING ADDRESS
                </span>
                {!editing ? (
                  <button onClick={() => setEditing(true)} style={{ background: "transparent", border: "none", color: "var(--gold)", fontSize: "11px", fontWeight: 600 }}>
                    EDIT
                  </button>
                ) : (
                  <button onClick={handleSave} style={{ background: "transparent", border: "none", color: "var(--gold)", fontSize: "11px", fontWeight: 600 }}>
                    SAVE
                  </button>
                )}
              </div>

              {!editing ? (
                <div style={{ display: "flex", gap: "8px", alignItems: "flex-start", fontSize: "13px", color: "var(--text-secondary)" }}>
                  <MapPin size={14} style={{ marginTop: "3px", color: "var(--gold)" }} />
                  <p>{address}</p>
                </div>
              ) : (
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  style={{ width: "100%", background: "var(--bg-primary)", border: "1px solid var(--border-gold)", color: "var(--text-primary)", padding: "10px", fontSize: "13px", resize: "none" }}
                  rows={3}
                />
              )}
            </div>
          </div>

          {/* Orders Box */}
          <div>
            <h2 style={{ fontSize: "24px", marginBottom: "24px", display: "flex", alignItems: "center", gap: "12px" }}>
              <ClipboardList size={20} color="var(--gold)" /> Order History
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {mockOrders.map((order) => (
                <div key={order.id} style={{ border: "1px solid var(--border-color)", background: "var(--bg-secondary)", padding: "24px 30px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <span style={{ fontSize: "11px", letterSpacing: "0.15em", color: "var(--text-muted)" }}>
                      ORDER NUMBER: {order.id}
                    </span>
                    <h4 style={{ fontSize: "16px", marginTop: "4px", marginBottom: "8px" }}>{order.items}</h4>
                    <p style={{ fontSize: "12px", color: "var(--text-secondary)" }}>Placed on {order.date}</p>
                  </div>

                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontSize: "16px", fontWeight: 600, color: "var(--gold)", marginBottom: "8px" }}>
                      ₦{order.total.toLocaleString()}
                    </p>
                    <span
                      style={{
                        fontSize: "9px",
                        fontWeight: 600,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        padding: "4px 10px",
                        border: "1px solid",
                        borderColor: order.status === "Delivered" ? "#22c55e" : "var(--gold)",
                        color: order.status === "Delivered" ? "#22c55e" : "var(--gold)",
                        borderRadius: "10px"
                      }}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "12px", background: "rgba(212, 175, 55, 0.05)", border: "1px solid var(--border-gold)", padding: "24px", marginTop: "32px" }}>
              <ShieldAlert size={20} color="var(--gold)" style={{ flexShrink: 0 }} />
              <p style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: "1.6", margin: 0 }}>
                Orders marked as <strong>WhatsApp Verification</strong> require confirming local logistics and bank wire clearance. Please click your order number and resume chat if you haven't finalised payments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
