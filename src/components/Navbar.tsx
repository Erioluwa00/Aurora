import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Navbar.module.css";
import { Search, Heart, ShoppingBag, User, Menu, X, Crown } from "lucide-react";
import { useCartStore } from "../store/useCartStore";
import { SearchOverlay } from "./SearchOverlay";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  const cart = useCartStore((state) => state.cart);
  const wishlist = useCartStore((state) => state.wishlist);

  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on page transition
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""} glass-panel`}>
        <div className={styles.navContainer}>
          {/* Left Menu Items (Desktop Only) */}
          <nav className={styles.desktopNav}>
            <Link to="/shop" className={styles.navLink}>
              THE SHOP
            </Link>
            <Link to="/about" className={styles.navLink}>
              OUR STORY
            </Link>
            <Link to="/faq" className={styles.navLink}>
              CARE GUIDE
            </Link>
          </nav>

          {/* Mobile Menu Icon */}
          <button
            className={styles.mobileMenuBtn}
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={20} />
          </button>

          {/* Center Logo */}
          <Link to="/" className={styles.logoWrapper}>
            <Crown className={styles.crownIcon} size={28} strokeWidth={1.5} />
            <span className={styles.logoText}>AURORA</span>
          </Link>

          {/* Right Action Icons */}
          <div className={styles.actionGroup}>
            <button
              className={styles.actionBtn}
              onClick={() => setSearchOpen(true)}
              aria-label="Search Catalog"
            >
              <Search size={18} />
            </button>

            <Link to="/profile" className={styles.actionBtn} aria-label="Account Profile">
              <User size={18} />
            </Link>

            <Link to="/wishlist" className={styles.actionBtn} aria-label="Wishlist">
              <Heart size={18} />
              {wishlist.length > 0 && (
                <span className={styles.badge}>{wishlist.length}</span>
              )}
            </Link>

            <Link to="/cart" className={`${styles.actionBtn} ${styles.cartBtn}`} aria-label="Cart">
              <ShoppingBag size={18} />
              {totalCartItems > 0 && (
                <span className={styles.badge}>{totalCartItems}</span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div className={`${styles.mobileDrawer} ${mobileMenuOpen ? styles.open : ""}`}>
          <div className={styles.drawerHeader}>
            <Link to="/" className={styles.logoWrapperMobile}>
              <Crown className={styles.crownIcon} size={22} strokeWidth={1.5} />
              <span className={styles.logoTextMobile}>AURORA</span>
            </Link>
            <button
              className={styles.closeBtn}
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
            >
              <X size={24} />
            </button>
          </div>

          <nav className={styles.mobileNav}>
            <Link to="/" className={styles.mobileLink}>
              HOME
            </Link>
            <Link to="/shop" className={styles.mobileLink}>
              THE COLLECTION
            </Link>
            <Link to="/about" className={styles.mobileLink}>
              OUR STORY
            </Link>
            <Link to="/contact" className={styles.mobileLink}>
              CONTACT US
            </Link>
            <Link to="/faq" className={styles.mobileLink}>
              FAQ & GUIDELINES
            </Link>
            <Link to="/admin" className={styles.mobileLink} style={{ color: "var(--gold)" }}>
              PORTAL ADMIN
            </Link>
          </nav>
        </div>

        {/* Mobile Drawer Backdrop Overlay */}
        <div 
          className={`${styles.drawerOverlay} ${mobileMenuOpen ? styles.overlayVisible : ""}`} 
          onClick={() => setMobileMenuOpen(false)}
        />
      </header>

      {/* Search overlay component */}
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};
