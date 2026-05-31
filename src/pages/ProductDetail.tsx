import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import styles from "./ProductDetail.module.css";
import { useProductBySlug, useProductsList } from "../hooks/useProducts";
import { useCartStore } from "../store/useCartStore";
import { ThreeViewer } from "../components/ThreeViewer";
import { Heart, ShoppingBag, ArrowLeft, ShieldCheck, Truck, RefreshCw } from "lucide-react";

export const ProductDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: product, isLoading } = useProductBySlug(slug || "");
  const { data: allProducts } = useProductsList();

  const [activeImage, setActiveImage] = useState<string>("");
  const [view3D, setView3D] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>("specifications");

  // Customization States
  const [selectedMetal, setSelectedMetal] = useState({ name: "Gold", color: "#D4AF37" });
  const [selectedStone, setSelectedStone] = useState({ name: "Default Gem", color: "#ffffff" });

  const addToCart = useCartStore((state) => state.addToCart);
  const addToWishlist = useCartStore((state) => state.addToWishlist);
  const isInWishlist = useCartStore((state) => state.isInWishlist);
  const removeFromWishlist = useCartStore((state) => state.removeFromWishlist);

  // Sync state when product loads
  useEffect(() => {
    if (product) {
      setActiveImage(product.images[0]);
      
      // Load initial config from product if available
      if (product.threeModelConfig) {
        setSelectedMetal({
          name: product.material.split("/")[0].trim(),
          color: product.threeModelConfig.metalColor,
        });
        setSelectedStone({
          name: product.stone.split(" ")[1] || "Gem",
          color: product.threeModelConfig.stoneColor,
        });
      }
    }
  }, [product]);

  if (isLoading) {
    return (
      <div className={styles.loadingPage}>
        <div className={styles.spinner} />
        <p>FORGING DETAILS...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className={styles.errorPage}>
        <h2>CREATION NOT FOUND</h2>
        <p>The requested jewelry piece does not exist in our Maison logs.</p>
        <Link to="/shop" className="luxury-btn" style={{ marginTop: "24px" }}>
          RETURN TO CATALOGUE
        </Link>
      </div>
    );
  }

  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p._id !== product._id)
    .slice(0, 3);

  const toggleWishlist = () => {
    if (isInWishlist(product._id)) {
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

  const handleAddToCart = () => {
    addToCart({
      id: product._id,
      name: `${product.name} (${selectedMetal.name} / ${selectedStone.name})`,
      slug: product.slug,
      price: product.price,
      image: product.images[0],
      material: selectedMetal.name,
      stone: selectedStone.name,
    });
  };

  // Luxury Customization Options
  const metals = [
    { name: "Yellow Gold", color: "#D4AF37" },
    { name: "Platinum Silver", color: "#E5E4E2" },
    { name: "Rose Gold", color: "#C5908E" },
  ];

  const stones = [
    { name: "Flawless Diamond", color: "#E0F7FA" },
    { name: "Colombian Emerald", color: "#1B5E20" },
    { name: "Royal Sapphire", color: "#0D47A1" },
    { name: "Pristine Ruby", color: "#B71C1C" },
  ];

  return (
    <div className={styles.detailPage}>
      <div className="container">
        {/* Back Link */}
        <Link to="/shop" className={styles.backLink}>
          <ArrowLeft size={14} /> BACK TO CATALOGUE
        </Link>

        {/* Core Layout Grid */}
        <div className={styles.grid}>
          {/* Left Media Column (Gallery & 3D Viewer) */}
          <div className={styles.mediaCol}>
            <div className={styles.viewModeSelector}>
              <button
                className={`${styles.modeBtn} ${!view3D ? styles.activeMode : ""}`}
                onClick={() => setView3D(false)}
              >
                PHOTOGRAPHY
              </button>
              {product.threeModelType && (
                <button
                  className={`${styles.modeBtn} ${view3D ? styles.activeMode : ""}`}
                  onClick={() => setView3D(true)}
                >
                  3D SCENE (360°)
                </button>
              )}
            </div>

            {view3D ? (
              <div className={styles.threeContainer}>
                <ThreeViewer
                  modelType={product.threeModelType}
                  metalColor={selectedMetal.color}
                  stoneColor={selectedStone.color}
                />
              </div>
            ) : (
              <div className={styles.galleryContainer}>
                <div className={styles.mainImageWrapper}>
                  <img src={activeImage} alt={product.name} className={styles.mainImg} />
                </div>
                
                <div className={styles.thumbnails}>
                  {product.images.map((imgUrl, i) => (
                    <button
                      key={i}
                      className={`${styles.thumbBtn} ${activeImage === imgUrl ? styles.activeThumb : ""}`}
                      onClick={() => setActiveImage(imgUrl)}
                    >
                      <img src={imgUrl} alt={`${product.name} view ${i + 1}`} />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Product details Column */}
          <div className={styles.infoCol}>
            <p className={styles.categorySub}>{product.category.toUpperCase()}</p>
            <h1 className={styles.productName}>{product.name}</h1>
            <p className={styles.productPrice}>₦{product.price.toLocaleString()}</p>

            <p className={styles.productDesc}>{product.description}</p>

            {/* Customization Controls */}
            {product.threeModelType && (
              <div className={styles.customizerBox}>
                <div className={styles.controlGroup}>
                  <p className={styles.controlTitle}>
                    METAL SELECTION: <span>{selectedMetal.name}</span>
                  </p>
                  <div className={styles.colorOptions}>
                    {metals.map((metal) => (
                      <button
                        key={metal.name}
                        className={`${styles.colorCircle} ${selectedMetal.name === metal.name ? styles.activeCircle : ""}`}
                        style={{ backgroundColor: metal.color }}
                        onClick={() => setSelectedMetal(metal)}
                        title={metal.name}
                      />
                    ))}
                  </div>
                </div>

                <div className={styles.controlGroup}>
                  <p className={styles.controlTitle}>
                    GEMSTONE CORE: <span>{selectedStone.name}</span>
                  </p>
                  <div className={styles.colorOptions}>
                    {stones.map((stone) => (
                      <button
                        key={stone.name}
                        className={`${styles.colorCircle} ${selectedStone.name === stone.name ? styles.activeCircle : ""}`}
                        style={{ backgroundColor: stone.color }}
                        onClick={() => setSelectedStone(stone)}
                        title={stone.name}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Purchase Buttons */}
            <div className={styles.actions}>
              <button className="luxury-btn luxury-btn-gold" style={{ flexGrow: 1 }} onClick={handleAddToCart}>
                ADD TO CART <ShoppingBag size={14} style={{ marginLeft: "8px" }} />
              </button>
              
              <button className={styles.wishlistBtn} onClick={toggleWishlist} aria-label="Toggle Wishlist">
                <Heart
                  size={20}
                  fill={isInWishlist(product._id) ? "var(--gold)" : "none"}
                  color={isInWishlist(product._id) ? "var(--gold)" : "#fff"}
                />
              </button>
            </div>

            {/* Editorial Information Tabs */}
            <div className={styles.tabsContainer}>
              <div className={styles.tabHeaders}>
                <button
                  className={`${styles.tabHeader} ${activeTab === "specifications" ? styles.activeTab : ""}`}
                  onClick={() => setActiveTab("specifications")}
                >
                  SPECIFICATIONS
                </button>
                <button
                  className={`${styles.tabHeader} ${activeTab === "shipping" ? styles.activeTab : ""}`}
                  onClick={() => setActiveTab("shipping")}
                >
                  SHIPPING & CARE
                </button>
              </div>

              <div className={styles.tabContent}>
                {activeTab === "specifications" ? (
                  <ul className={styles.specsList}>
                    <li>
                      <span className={styles.specLabel}>Material Basis</span>
                      <span className={styles.specVal}>{selectedMetal.name !== "Gold" ? selectedMetal.name : product.material}</span>
                    </li>
                    <li>
                      <span className={styles.specLabel}>Main Gemstone</span>
                      <span className={styles.specVal}>{product.stone}</span>
                    </li>
                    <li>
                      <span className={styles.specLabel}>Average Weight</span>
                      <span className={styles.specVal}>{product.weight}</span>
                    </li>
                    <li>
                      <span className={styles.specLabel}>Refinement Dimension</span>
                      <span className={styles.specVal}>{product.dimensions}</span>
                    </li>
                    <li>
                      <span className={styles.specLabel}>Ethical Audit</span>
                      <span className={styles.specVal}>Refined Eco-Gold / Conflict-Free</span>
                    </li>
                  </ul>
                ) : (
                  <div className={styles.deliveryContent}>
                    <div className={styles.deliveryRow}>
                      <Truck size={16} color="var(--gold)" />
                      <div>
                        <p className={styles.rowTitle}>Complimentary Editorial Delivery</p>
                        <p className={styles.rowDesc}>Shipped securely in armored transit packaging. Insured fully. Delivery takes 3-5 business days.</p>
                      </div>
                    </div>
                    <div className={styles.deliveryRow}>
                      <RefreshCw size={16} color="var(--gold)" />
                      <div>
                        <p className={styles.rowTitle}>Return Guidelines</p>
                        <p className={styles.rowDesc}>Complimentary exchanges or returns within 14 days of receipt (excludes bespoke engraved models).</p>
                      </div>
                    </div>
                    <div className={styles.deliveryRow}>
                      <ShieldCheck size={16} color="var(--gold)" />
                      <div>
                        <p className={styles.rowTitle}>Care Log</p>
                        <p className={styles.rowDesc}>Clean gently with a soft micropolish cloth. Avoid chlorinated solvents or salt solutions.</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <section className={styles.relatedSection}>
            <h3 className={styles.relatedTitle}>Matching Masterpieces</h3>
            <div className={styles.relatedGrid}>
              {relatedProducts.map((p) => (
                <Link key={p._id} to={`/shop/${p.slug}`} className={styles.relatedCard}>
                  <div className={styles.relatedImgWrapper}>
                    <img src={p.images[0]} alt={p.name} />
                  </div>
                  <h4 className={styles.relatedName}>{p.name}</h4>
                  <p className={styles.relatedPrice}>₦{p.price.toLocaleString()}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
