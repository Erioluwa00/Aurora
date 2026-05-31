import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import styles from "./Shop.module.css";
import { useProductsList } from "../hooks/useProducts";
import { SlidersHorizontal } from "lucide-react";
import { ProductCard } from "../components/ProductCard";

export const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // States
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedMaterial, setSelectedMaterial] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(6000000);
  const [sortBy, setSortBy] = useState<string>("featured");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showFiltersMobile, setShowFiltersMobile] = useState<boolean>(false);

  // Read initial category from search query params
  useEffect(() => {
    const catParam = searchParams.get("category");
    if (catParam) {
      setSelectedCategory(catParam);
    }
  }, [searchParams]);

  // Fetch products
  const { data: products, isLoading } = useProductsList();

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    if (category === "all") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", category);
    }
    setSearchParams(searchParams);
  };

  // Filter logic
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    
    const matchesMaterial = selectedMaterial === "all" || 
      product.material.toLowerCase().includes(selectedMaterial.toLowerCase());
      
    const matchesPrice = product.price <= maxPrice;
    
    const matchesSearch = searchQuery.trim() === "" || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesMaterial && matchesPrice && matchesSearch;
  });

  // Sort logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "newest") return b.newArrival ? 1 : -1;
    // Featured (default)
    return b.featured ? 1 : -1;
  });

  const categories = [
    { label: "ALL CREATIONS", value: "all" },
    { label: "RINGS", value: "rings" },
    { label: "NECKLACES", value: "necklaces" },
    { label: "EARRINGS", value: "earrings" },
    { label: "BRACELETS", value: "bracelets" },
    { label: "LUXURY SETS", value: "sets" },
  ];

  const materials = [
    { label: "ALL METALS", value: "all" },
    { label: "GOLD", value: "gold" },
    { label: "PLATINUM", value: "platinum" },
    { label: "ROSE GOLD", value: "rose" },
  ];

  return (
    <div className={styles.shopPage}>
      <div className="container">
        {/* Page Editorial Header */}
        <div className={styles.editorialHeader}>
          <p className={styles.sub}>THE MAISON CATALOGUE</p>
          <h1 className={styles.title}>All Collections</h1>
          <p className={styles.desc}>
            Immerse yourself in our collection of flawlessly crafted designs. Refined details, ethically sourced gemstones, and solid structural integrity.
          </p>
        </div>

        {/* Toolbar */}
        <div className={styles.toolbar}>
          <button 
            className={styles.filterToggleBtn}
            onClick={() => setShowFiltersMobile(!showFiltersMobile)}
          >
            <SlidersHorizontal size={16} /> FILTERS
          </button>
          
          <div className={styles.searchBar}>
            <input
              type="text"
              placeholder="SEARCH CATALOG..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
          </div>

          <div className={styles.sortWrapper}>
            <span className={styles.sortLabel}>SORT BY:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={styles.sortSelect}
            >
              <option value="featured">FEATURED</option>
              <option value="price-low">PRICE: LOW TO HIGH</option>
              <option value="price-high">PRICE: HIGH TO LOW</option>
              <option value="newest">NEW ARRIVALS</option>
            </select>
          </div>
        </div>

        {/* Core Layout Grid */}
        <div className={styles.layoutGrid}>
          {/* Left Sidebar (Desktop Filters) */}
          <aside className={`${styles.sidebar} ${showFiltersMobile ? styles.activeMobile : ""}`}>
            <div className={styles.filterSection}>
              <h4 className={styles.filterHeading}>CATEGORIES</h4>
              <ul className={styles.filterList}>
                {categories.map((cat) => (
                  <li key={cat.value}>
                    <button
                      className={`${styles.filterBtn} ${selectedCategory === cat.value ? styles.activeFilter : ""}`}
                      onClick={() => handleCategoryChange(cat.value)}
                    >
                      {cat.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.filterSection}>
              <h4 className={styles.filterHeading}>MATERIALS</h4>
              <ul className={styles.filterList}>
                {materials.map((mat) => (
                  <li key={mat.value}>
                    <button
                      className={`${styles.filterBtn} ${selectedMaterial === mat.value ? styles.activeFilter : ""}`}
                      onClick={() => setSelectedMaterial(mat.value)}
                    >
                      {mat.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.filterSection}>
              <h4 className={styles.filterHeading}>PRICE RANGE</h4>
              <div className={styles.priceSliderContainer}>
                <input
                  type="range"
                  min="500000"
                  max="6000000"
                  step="100000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className={styles.priceRangeInput}
                />
                <div className={styles.priceLabels}>
                  <span>₦500k</span>
                  <span className={styles.currentMax}>UNDER ₦{maxPrice.toLocaleString()}</span>
                  <span>₦6M+</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Product Grid */}
          <div className={styles.productsArea}>
            {isLoading ? (
              <div className={styles.loadingGrid}>
                <div className={styles.spinner} />
                <p>RETRIEVING MASTERPIECES...</p>
              </div>
            ) : sortedProducts.length === 0 ? (
              <div className={styles.emptyGrid}>
                <p>NO PRODUCTS MATCHED YOUR SELECTED CRITERIA.</p>
                <button
                  className="luxury-btn"
                  style={{ marginTop: "24px" }}
                  onClick={() => {
                    setSelectedCategory("all");
                    setSelectedMaterial("all");
                    setMaxPrice(6000000);
                    setSearchQuery("");
                  }}
                >
                  RESET FILTERS
                </button>
              </div>
            ) : (
              <div className={styles.productsGrid}>
                {sortedProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
