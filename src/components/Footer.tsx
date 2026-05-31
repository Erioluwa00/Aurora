import React from "react";
import { Link } from "react-router-dom";
import styles from "./Footer.module.css";
import { ArrowRight } from "lucide-react";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`${styles.container} container`}>
        {/* Brand Column */}
        <div className={styles.brandCol}>
          <Link to="/" className={styles.logo}>
            AURORA
          </Link>
          <p className={styles.tagline}>
            Crafting flawless gold and conflict-free diamond jewelry that captures eternal luxury and bespoke stories.
          </p>
          <div className={styles.socials}>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
          </div>
        </div>

        {/* Links Column 1 */}
        <div className={styles.linksCol}>
          <h4 className={styles.heading}>COLLECTIONS</h4>
          <ul className={styles.linkList}>
            <li><Link to="/shop?category=rings">Rings</Link></li>
            <li><Link to="/shop?category=necklaces">Necklaces</Link></li>
            <li><Link to="/shop?category=earrings">Earrings</Link></li>
            <li><Link to="/shop?category=bracelets">Bracelets</Link></li>
            <li><Link to="/shop?category=sets">Luxury Sets</Link></li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className={styles.linksCol}>
          <h4 className={styles.heading}>THE MAISON</h4>
          <ul className={styles.linkList}>
            <li><Link to="/about">Our Story</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/faq">Care Guide</Link></li>
            <li><Link to="/admin">Admin Portal</Link></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className={styles.newsletterCol}>
          <h4 className={styles.heading}>NEWSLETTER</h4>
          <p className={styles.newsletterText}>
            Subscribe to receive private collection previews, exclusive invitations, and story updates.
          </p>
          <form className={styles.newsletterForm} onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="ENTER YOUR EMAIL"
              className={styles.newsletterInput}
              required
            />
            <button type="submit" className={styles.newsletterBtn} aria-label="Subscribe">
              <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={`${styles.bottomContainer} container`}>
          <p className={styles.copy}>
            © {currentYear} AURORA. All rights reserved. Inspired by high fashion editorial craftsmanship.
          </p>
          <div className={styles.legalLinks}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
