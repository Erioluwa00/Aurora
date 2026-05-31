import React, { useState } from "react";
import { MessageSquare, Mail, Phone, MapPin } from "lucide-react";

export const Contact: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div style={{ padding: "60px 0 120px" }}>
      <div className="container">
        {/* Editorial Header */}
        <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 80px" }}>
          <p style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "0.35em", color: "var(--gold)", marginBottom: "12px" }}>MAISON INTERACTION</p>
          <h1 style={{ fontSize: "48px", marginBottom: "20px" }}>Contact Us</h1>
          <p style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: "1.7", fontWeight: 300 }}>
            Have a question about a piece or wish to start a bespoke commissioning process? Connect with our team directly.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "80px", alignItems: "start" }}>
          {/* Info Side */}
          <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
            <div>
              <h2 style={{ fontSize: "28px", marginBottom: "24px" }}>Connect Directly</h2>
              <p style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: "1.7", marginBottom: "32px", fontWeight: 300 }}>
                Our customer assistance desk coordinates orders, measurements, and shipments. We usually respond within an hour during working schedules.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--gold-light)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold)" }}>
                  <MessageSquare size={18} style={{ margin: "auto" }} />
                </div>
                <div>
                  <p style={{ fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.1em", textTransform: "uppercase" }}>WHATSAPP</p>
                  <a href="https://wa.me/2348000000000" style={{ fontSize: "14px", color: "var(--text-primary)", borderBottom: "1px solid var(--border-color)" }}>
                    CHAT WITH RECEPTIONS
                  </a>
                </div>
              </div>

              <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--gold-light)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold)" }}>
                  <Mail size={18} style={{ margin: "auto" }} />
                </div>
                <div>
                  <p style={{ fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.1em", textTransform: "uppercase" }}>EMAIL INQUIRIES</p>
                  <a href="mailto:concierge@aurorajewelry.com" style={{ fontSize: "14px", color: "var(--text-primary)" }}>
                    concierge@aurorajewelry.com
                  </a>
                </div>
              </div>

              <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--gold-light)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold)" }}>
                  <Phone size={18} style={{ margin: "auto" }} />
                </div>
                <div>
                  <p style={{ fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.1em", textTransform: "uppercase" }}>DIRECT LINE</p>
                  <p style={{ fontSize: "14px", color: "var(--text-primary)" }}>+234 80 0000 0000</p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--gold-light)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold)" }}>
                  <MapPin size={18} style={{ margin: "auto" }} />
                </div>
                <div>
                  <p style={{ fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.1em", textTransform: "uppercase" }}>SHOWROOM ATELIER</p>
                  <p style={{ fontSize: "14px", color: "var(--text-primary)" }}>Victoria Island, Lagos, Nigeria</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div style={{ background: "var(--bg-secondary)", border: "1px solid var(--border-color)", padding: "40px" }} className="glass-panel">
            <h3 style={{ fontSize: "22px", marginBottom: "12px" }}>Concierge Message</h3>
            <p style={{ fontSize: "12px", color: "var(--text-secondary)", marginBottom: "32px", fontWeight: 300 }}>
              Submit details of your inquiry, and a client coordinator will email you shortly.
            </p>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div>
                <label className="luxury-label">YOUR NAME</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="luxury-input"
                />
              </div>

              <div>
                <label className="luxury-label">EMAIL ADDRESS</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="luxury-input"
                />
              </div>

              <div>
                <label className="luxury-label">MESSAGE</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="luxury-input"
                  style={{ resize: "none" }}
                />
              </div>

              {sent && (
                <p style={{ fontSize: "12px", color: "var(--gold)", fontWeight: 500 }}>
                  THANK YOU. YOUR MESSAGE HAS BEEN FORWARDED TO OUR TEAM.
                </p>
              )}

              <button type="submit" className="luxury-btn luxury-btn-gold" style={{ width: "100%", marginTop: "10px" }}>
                SUBMIT INQUIRY
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
