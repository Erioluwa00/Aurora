import React from "react";

export const About: React.FC = () => {
  return (
    <div style={{ padding: "60px 0 120px" }}>
      <div className="container">
        {/* Editorial Header */}
        <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 80px" }}>
          <p style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "0.35em", color: "var(--gold)", marginBottom: "12px" }}>THE MAISON HERITAGE</p>
          <h1 style={{ fontSize: "48px", marginBottom: "20px" }}>Our Story</h1>
          <p style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: "1.7", fontWeight: 300 }}>
            Established on the foundations of architectural geometry and eternal luxury, Aurora crafts fine jewelry that honors raw metals and flawless diamonds.
          </p>
        </div>

        {/* Brand Chapter 1 */}
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "80px", alignItems: "center", marginBottom: "100px" }}>
          <div>
            <p style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "0.2em", color: "var(--gold)", marginBottom: "12px" }}>CHAPTER I</p>
            <h2 style={{ fontSize: "36px", marginBottom: "24px" }}>The Golden Solstice</h2>
            <p style={{ fontSize: "15px", lineHeight: "1.8", color: "var(--text-secondary)", marginBottom: "20px", fontWeight: 300 }}>
              Aurora was born out of a desire to create jewelry that speaks a modern dialect of design. We rejected the over-decorated legacy layouts of traditional jewelry, choosing instead to focus on the interplay of clean geometric lines and premium structural integrity.
            </p>
            <p style={{ fontSize: "15px", lineHeight: "1.8", color: "var(--text-secondary)", fontWeight: 300 }}>
              Based in Nigeria and serving clients worldwide, our workshop blends local artisanal filigree methods with state-of-the-art metal forging technology to create pieces that feel completely solid, balanced, and exclusive.
            </p>
          </div>
          <div style={{ border: "1px solid var(--border-color)", padding: "16px" }}>
            <img
              src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=600"
              alt="Maison workroom"
              style={{ width: "100%", height: "450px", objectFit: "cover" }}
            />
          </div>
        </div>

        {/* Quality Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "32px", marginTop: "80px", borderTop: "1px solid var(--border-color)", paddingTop: "80px" }}>
          <div style={{ background: "var(--bg-secondary)", border: "1px solid var(--border-color)", padding: "40px", textAlign: "center" }}>
            <h3 style={{ fontSize: "20px", color: "var(--gold)", marginBottom: "16px" }}>Conflict-Free</h3>
            <p style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: "1.6", fontWeight: 300 }}>
              Every diamond processed at our Maison is sourced through suppliers complying strictly with the Kimberley Process, ensuring conflict-free operations.
            </p>
          </div>
          <div style={{ background: "var(--bg-secondary)", border: "1px solid var(--border-color)", padding: "40px", textAlign: "center" }}>
            <h3 style={{ fontSize: "20px", color: "var(--gold)", marginBottom: "16px" }}>Eco-Refined Gold</h3>
            <p style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: "1.6", fontWeight: 300 }}>
              We utilize certified recycled gold and platinum to minimize extraction footprint while preserving the metal's core brilliance and molecular structure.
            </p>
          </div>
          <div style={{ background: "var(--bg-secondary)", border: "1px solid var(--border-color)", padding: "40px", textAlign: "center" }}>
            <h3 style={{ fontSize: "20px", color: "var(--gold)", marginBottom: "16px" }}>Bespoke Heritage</h3>
            <p style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: "1.6", fontWeight: 300 }}>
              Your story is forged into the metal. We accommodate custom inscriptions, custom carats, and unique band modifications via direct consultations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
