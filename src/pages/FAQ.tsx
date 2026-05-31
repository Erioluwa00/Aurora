import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How does the WhatsApp ordering process operate?",
      a: "When you click 'Complete Order' inside the bag checkout, the details of your selected items are compiled and logged in our system. You are then redirected to WhatsApp with a prefilled message. Sending this message connects you directly with our customer concierge to coordinate local shipping arrangements, custom sizing adjustments, and wire payment details."
    },
    {
      q: "What types of metals and stones do you offer?",
      a: "We manufacture jewelry strictly using eco-certified recycled metals: 18k Solid Yellow Gold, 18k Rose Gold, and Platinum 950. All diamond stones utilized are minimum VVS1 clarity and conflict-free, certified by globally accepted ethical audits."
    },
    {
      q: "Do you facilitate custom sizing?",
      a: "Yes. For rings, we support standard sizes US 4 through US 10. For bracelets and necklaces, we support custom band and chain adjustments. You can discuss specific sizing requests with the customer support team once redirected to WhatsApp."
    },
    {
      q: "What are your delivery logistics and timelines?",
      a: "All shipments inside Nigeria are coordinated via secure courier services. Shipments are fully insured and packaged in heavy editorial signature cases. Delivery usually takes 2-3 business days within Lagos and 3-5 business days across other states."
    },
    {
      q: "How should I clean and preserve my Aurora jewelry?",
      a: "Fine gold and platinum jewelry can be wiped gently with a soft micro-polish cloth. We recommend avoiding exposure to chlorinated swimming pools, harsh household cleansers, and abrasive items that might microscopically scratch the polished surface."
    }
  ];

  return (
    <div style={{ padding: "60px 0 120px" }}>
      <div className="container" style={{ maxWidth: "800px" }}>
        {/* Editorial Header */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <p style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "0.35em", color: "var(--gold)", marginBottom: "12px" }}>GUIDELINES & SUPPORT</p>
          <h1 style={{ fontSize: "48px", marginBottom: "20px" }}>Care & Guidelines</h1>
          <p style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: "1.7", fontWeight: 300 }}>
            Review our curated guidelines concerning orders, materials, logistics, and cleaning guides.
          </p>
        </div>

        {/* Accordion */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                style={{
                  border: "1px solid var(--border-color)",
                  background: "var(--bg-secondary)",
                  transition: "var(--transition-smooth)",
                  overflow: "hidden"
                }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  style={{
                    width: "100%",
                    padding: "24px 30px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "transparent",
                    border: "none",
                    color: "var(--text-primary)",
                    textAlign: "left",
                    fontWeight: 400,
                    letterSpacing: "0.02em"
                  }}
                >
                  <span style={{ fontSize: "16px", fontFamily: "var(--font-serif)" }}>{faq.q}</span>
                  {isOpen ? <Minus size={14} color="var(--gold)" /> : <Plus size={14} color="var(--gold)" />}
                </button>

                <div
                  style={{
                    maxHeight: isOpen ? "200px" : "0px",
                    opacity: isOpen ? 1 : 0,
                    transition: "all 0.4s ease-in-out",
                    padding: isOpen ? "0 30px 30px" : "0 30px",
                    color: "var(--text-secondary)",
                    fontSize: "14px",
                    lineHeight: "1.7",
                    fontWeight: 300
                  }}
                >
                  {faq.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
