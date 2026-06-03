import React, { useState } from "react";
import { MessageSquare, Mail, Phone, MapPin } from "lucide-react";
import styles from "./Contact.module.css";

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
    <div className={styles.contactPage}>
      <div className="container">
        {/* Editorial Header */}
        <div className={styles.headerContainer}>
          <p className={styles.headerSubtitle}>MAISON INTERACTION</p>
          <h1 className={styles.headerTitle}>Contact Us</h1>
          <p className={styles.headerDesc}>
            Have a question about a piece or wish to start a bespoke commissioning process? Connect with our team directly.
          </p>
        </div>

        <div className={styles.contactGrid}>
          {/* Info Side */}
          <div className={styles.infoSide}>
            <div>
              <h2 className={styles.infoTitle}>Connect Directly</h2>
              <p className={styles.infoDesc}>
                Our customer assistance desk coordinates orders, measurements, and shipments. We usually respond within an hour during working schedules.
              </p>
            </div>

            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}>
                  <MessageSquare size={18} />
                </div>
                <div>
                  <p className={styles.itemLabel}>WHATSAPP</p>
                  <a href="https://wa.me/2348000000000" className={styles.itemValLink}>
                    CHAT WITH RECEPTIONS
                  </a>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}>
                  <Mail size={18} />
                </div>
                <div>
                  <p className={styles.itemLabel}>EMAIL INQUIRIES</p>
                  <a href="mailto:concierge@aurorajewelry.com" className={styles.itemValLink}>
                    concierge@aurorajewelry.com
                  </a>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}>
                  <Phone size={18} />
                </div>
                <div>
                  <p className={styles.itemLabel}>DIRECT LINE</p>
                  <p className={styles.itemVal}>+234 80 0000 0000</p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}>
                  <MapPin size={18} />
                </div>
                <div>
                  <p className={styles.itemLabel}>SHOWROOM ATELIER</p>
                  <p className={styles.itemVal}>Victoria Island, Lagos, Nigeria</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className={`${styles.formSide} glass-panel`}>
            <h3 className={styles.formTitle}>Concierge Message</h3>
            <p className={styles.formDesc}>
              Submit details of your inquiry, and a client coordinator will email you shortly.
            </p>

            <form onSubmit={handleSubmit} className={styles.contactForm}>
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
                <p className={styles.successMsg}>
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
