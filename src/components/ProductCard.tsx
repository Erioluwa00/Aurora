import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { useCartStore } from "../store/useCartStore";
import type { Product } from "../store/mockData";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const addToCart = useCartStore((state) => state.addToCart);
  const addToWishlist = useCartStore((state) => state.addToWishlist);
  const isInWishlist = useCartStore((state) => state.isInWishlist);
  const removeFromWishlist = useCartStore((state) => state.removeFromWishlist);

  const favorited = isInWishlist(product._id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (favorited) {
      removeFromWishlist(product._id);
    } else {
      addToWishlist({
        id: product._id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        image: product.images[0],
      });
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: product._id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.images[0],
      material: product.material,
      stone: product.stone,
    });
  };

  // Switch image on hover if multiple images exist
  const displayImage = isHovered && product.images.length > 1 
    ? product.images[1] 
    : product.images[0];

  return (
    <div 
      className={styles.card}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.imgWrapper}>
        {/* Badges */}
        <div className={styles.badgeContainer}>
          {product.newArrival && <span className={`${styles.badge} ${styles.newBadge}`}>NEW</span>}
          {product.bestSeller && <span className={`${styles.badge} ${styles.bestBadge}`}>BEST SELLER</span>}
        </div>

        <img 
          src={displayImage} 
          alt={product.name} 
          className={`${styles.productImg} ${isHovered ? styles.hoveredImg : ""}`} 
        />
        
        {/* Hover Action Overlay */}
        <div className={styles.actionOverlay}>
          <button
            className={styles.iconBtn}
            onClick={handleWishlistToggle}
            title={favorited ? "Remove from Wishlist" : "Add to Wishlist"}
          >
            <Heart 
              size={16} 
              fill={favorited ? "var(--gold)" : "none"} 
              color={favorited ? "var(--gold)" : "#1a1a1a"} 
            />
          </button>
          
          <Link 
            to={`/shop/${product.slug}`} 
            className={styles.iconBtn} 
            title="View Details"
          >
            <Eye size={16} color="#1a1a1a" />
          </Link>
          
          <button
            className={styles.iconBtn}
            onClick={handleAddToCart}
            title="Add to Cart"
          >
            <ShoppingBag size={16} color="#1a1a1a" />
          </button>
        </div>
      </div>

      <Link to={`/shop/${product.slug}`} className={styles.details}>
        <h4 className={styles.name}>{product.name}</h4>
        <p className={styles.meta}>{product.material}</p>
        <p className={styles.price}>₦{product.price.toLocaleString()}</p>
      </Link>
    </div>
  );
};
