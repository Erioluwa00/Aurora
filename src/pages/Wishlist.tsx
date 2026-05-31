import React from "react";
import styles from "./Wishlist.module.css";
import { useCartStore } from "../store/useCartStore";
import { Heart, Trash2, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

export const Wishlist: React.FC = () => {
  const { wishlist, removeFromWishlist, moveToCart } = useCartStore();

  if (wishlist.length === 0) {
    return (
      <div className={styles.emptyPage}>
        <Heart size={48} className={styles.emptyIcon} />
        <h2>YOUR WISHLIST IS EMPTY</h2>
        <p>Save items you love here to keep track of them for future shopping sessions.</p>
        <Link to="/shop" className="luxury-btn" style={{ marginTop: "24px" }}>
          EXPLORE CREATIONS
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.wishlistPage}>
      <div className="container">
        <h1 className={styles.pageTitle}>Maison Wishlist</h1>

        <div className={styles.grid}>
          {wishlist.map((item) => (
            <div key={item.id} className={styles.card}>
              <div className={styles.imgWrapper}>
                <img src={item.image} alt={item.name} />
                <button
                  className={styles.removeBtn}
                  onClick={() => removeFromWishlist(item.id)}
                  title="Remove from Wishlist"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className={styles.details}>
                <h4 className={styles.prodName}>{item.name}</h4>
                <p className={styles.prodPrice}>₦{item.price.toLocaleString()}</p>
                
                <button
                  className="luxury-btn luxury-btn-gold"
                  style={{ width: "100%", marginTop: "16px", padding: "10px 0" }}
                  onClick={() => moveToCart(item.id)}
                >
                  MOVE TO BAG <ShoppingBag size={12} style={{ marginLeft: "6px" }} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
