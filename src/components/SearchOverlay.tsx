import React, { useState, useEffect, useRef } from "react";
import styles from "./SearchOverlay.module.css";
import { X, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose }) => {
  const [queryStr, setQueryStr] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  
  // Fetch all products from Convex for instant search
  const products = useQuery(api.products.list, {}) as any;

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setQueryStr("");
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredProducts = queryStr.trim()
    ? products?.filter(
        (p: any) =>
          p.name.toLowerCase().includes(queryStr.toLowerCase()) ||
          p.category.toLowerCase().includes(queryStr.toLowerCase()) ||
          p.material.toLowerCase().includes(queryStr.toLowerCase())
      ) || []
    : [];

  const popularSearches = ["Diamond Ring", "Gold Necklace", "Emerald Earrings", "Luxury Sets"];

  return (
    <div className={styles.overlay}>
      <button className={styles.closeBtn} onClick={onClose} aria-label="Close search">
        <X size={24} />
      </button>

      <div className={styles.container}>
        <div className={styles.searchBox}>
          <Search className={styles.searchIcon} size={28} />
          <input
            ref={inputRef}
            type="text"
            placeholder="SEARCH THE MAISON..."
            value={queryStr}
            onChange={(e) => setQueryStr(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        {queryStr.trim() === "" ? (
          <div className={styles.suggestions}>
            <p className={styles.sectionTitle}>POPULAR SEARCHES</p>
            <div className={styles.tagGrid}>
              {popularSearches.map((term) => (
                <button
                  key={term}
                  onClick={() => setQueryStr(term)}
                  className={styles.tagBtn}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className={styles.resultsContainer}>
            <p className={styles.sectionTitle}>
              {filteredProducts.length > 0
                ? `RESULTS FOR "${queryStr}" (${filteredProducts.length})`
                : `NO RESULTS FOR "${queryStr}"`}
            </p>

            <div className={styles.resultsGrid}>
              {filteredProducts.map((product: any) => (
                <Link
                  key={product._id}
                  to={`/shop/${product.slug}`}
                  onClick={onClose}
                  className={styles.productCard}
                >
                  <div className={styles.imgWrapper}>
                    <img
                      src={product.images[0] || "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=300"}
                      alt={product.name}
                    />
                  </div>
                  <div className={styles.productInfo}>
                    <p className={styles.productName}>{product.name}</p>
                    <p className={styles.productCategory}>{product.category}</p>
                    <p className={styles.productPrice}>₦{product.price.toLocaleString()}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
