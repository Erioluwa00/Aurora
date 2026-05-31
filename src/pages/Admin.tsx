import React, { useState } from "react";
import styles from "./Admin.module.css";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useProductsList } from "../hooks/useProducts";
import { ClipboardList, Plus, Trash2, Tag, Percent, BarChart3, LogIn, Lock } from "lucide-react";
export const Admin: React.FC = () => {
  // Simple Password Gate for local testing
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [authError, setAuthError] = useState(false);

  // Tabs
  const [activeTab, setActiveTab] = useState<"analytics" | "products" | "orders" | "categories">("analytics");

  // Convex Hooks (with try/catch fallbacks for demo mode)
  const convexOrders = useQuery(api.orders.list, {}) as any;
  const updateOrderStatus = useMutation(api.orders.updateStatus);
  const deleteProductConvex = useMutation(api.products.deleteProduct);
  const createProductConvex = useMutation(api.products.create);
  const createCategoryConvex = useMutation(api.categories.create);

  const { data: products } = useProductsList();

  // Form States for New Product
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState("rings");
  const [imageUrl, setImageUrl] = useState("");
  const [material, setMaterial] = useState("18k Yellow Gold");
  const [stone, setStone] = useState("0.5ct Round Brilliant Diamond");
  const weight = "4.2g";
  const dimensions = "Band Width: 1.8mm";
  const [featured, setFeatured] = useState(false);
  const [newArrival, setNewArrival] = useState(true);
  const bestSeller = false;
  const stock = 10;
  const [threeModelType, setThreeModelType] = useState("ring");

  // Category State
  const [newCatName, setNewCatName] = useState("");
  const [newCatSlug, setNewCatSlug] = useState("");
  const [newCatImage, setNewCatImage] = useState("");

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === "aurora2026" || adminPassword === "admin") {
      setIsAuthenticated(true);
      setAuthError(false);
    } else {
      setAuthError(true);
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !slug) return;

    try {
      await createProductConvex({
        name,
        slug,
        description,
        price: Number(price),
        category,
        images: [imageUrl || "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=400"],
        material,
        stone,
        weight,
        dimensions,
        featured,
        newArrival,
        bestSeller,
        stock: Number(stock),
        threeModelType,
        threeModelConfig: {
          metalColor: threeModelType === "ring" ? "#D4AF37" : "#E5E4E2",
          stoneColor: "#E0F7FA",
          scale: 1,
        },
      });

      alert("Product successfully added to database!");
      // Reset form
      setName("");
      setSlug("");
      setDescription("");
      setPrice(0);
      setImageUrl("");
    } catch (err) {
      console.error(err);
      alert("Error adding product. Make sure Convex is running.");
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this jewelry piece?")) return;
    try {
      await deleteProductConvex({ id: id as any });
      alert("Deleted successfully!");
    } catch (err) {
      alert("Could not delete from Convex. Using mock catalog fallback.");
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createCategoryConvex({
        name: newCatName,
        slug: newCatSlug,
        image: newCatImage || "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=400",
      });
      alert("Category created successfully!");
      setNewCatName("");
      setNewCatSlug("");
      setNewCatImage("");
    } catch (err) {
      alert("Could not add category to database.");
    }
  };

  const handleStatusChange = async (orderId: string, status: string) => {
    try {
      await updateOrderStatus({ id: orderId as any, status });
    } catch (err) {
      alert("Could not update status on Convex server.");
    }
  };

  // Login Screen if not authenticated
  if (!isAuthenticated) {
    return (
      <div className={styles.loginPage}>
        <div className={`${styles.loginBox} glass-panel`}>
          <Lock size={36} className={styles.lockIcon} />
          <h2>Maison Portal Gate</h2>
          <p className={styles.loginDesc}>Enter administrative credentials to gain entry to the Aurora dashboard portal.</p>
          
          <form onSubmit={handlePasswordSubmit} className={styles.loginForm}>
            <input
              type="password"
              placeholder="ENTER ADMIN PASSWORD"
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              className="luxury-input"
            />
            {authError && <p className={styles.errorMsg}>INVALID CREDENTIALS PROVIDED.</p>}
            
            <button type="submit" className="luxury-btn luxury-btn-gold" style={{ width: "100%", marginTop: "16px" }}>
              ACCESS ATELIER PORTAL <LogIn size={14} style={{ marginLeft: "8px" }} />
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Calculate mock or real orders metrics
  const orders = convexOrders || [];
  const totalRevenue = orders.reduce((sum: number, o: any) => sum + o.total, 0);

  return (
    <div className={styles.adminPage}>
      <div className="container">
        <h1 className={styles.pageTitle}>Portal Dashboard</h1>

        {/* Navigation Tabs */}
        <div className={styles.tabs}>
          <button className={`${styles.tabLink} ${activeTab === "analytics" ? styles.activeTab : ""}`} onClick={() => setActiveTab("analytics")}>
            <BarChart3 size={16} /> ANALYTICS
          </button>
          <button className={`${styles.tabLink} ${activeTab === "products" ? styles.activeTab : ""}`} onClick={() => setActiveTab("products")}>
            <Tag size={16} /> PRODUCTS
          </button>
          <button className={`${styles.tabLink} ${activeTab === "orders" ? styles.activeTab : ""}`} onClick={() => setActiveTab("orders")}>
            <ClipboardList size={16} /> ORDERS LOG
          </button>
          <button className={`${styles.tabLink} ${activeTab === "categories" ? styles.activeTab : ""}`} onClick={() => setActiveTab("categories")}>
            <Percent size={16} /> COLLECTIONS
          </button>
        </div>

        {/* Tab 1: Analytics Dashboard */}
        {activeTab === "analytics" && (
          <div className={styles.analyticsTab}>
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <p className={styles.statLabel}>GROSS ESTIMATED REVENUE</p>
                <h3 className={styles.statValue}>₦{totalRevenue.toLocaleString()}</h3>
                <span className={styles.statSub}>Logged via checkout logs</span>
              </div>
              <div className={styles.statCard}>
                <p className={styles.statLabel}>TOTAL INCOMING ORDERS</p>
                <h3 className={styles.statValue}>{orders.length}</h3>
                <span className={styles.statSub}>WhatsApp redirect count</span>
              </div>
              <div className={styles.statCard}>
                <p className={styles.statLabel}>CATALOG VOLUME</p>
                <h3 className={styles.statValue}>{products.length}</h3>
                <span className={styles.statSub}>Active jewelry listings</span>
              </div>
            </div>
            
            <div className={styles.recentOrdersBox}>
              <h3>Recent Order Logs</h3>
              {orders.length === 0 ? (
                <p className={styles.noData}>No orders compiled yet in database.</p>
              ) : (
                <table className={styles.orderTable}>
                  <thead>
                    <tr>
                      <th>ORDER ID</th>
                      <th>CUSTOMER</th>
                      <th>EMAIL</th>
                      <th>TOTAL</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 5).map((o: any) => (
                      <tr key={o._id}>
                        <td>#{o.orderNumber}</td>
                        <td>{o.customerName}</td>
                        <td>{o.customerEmail}</td>
                        <td>₦{o.total.toLocaleString()}</td>
                        <td>
                          <span className={`${styles.statusLabel} ${styles[o.status]}`}>
                            {o.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Product Management */}
        {activeTab === "products" && (
          <div className={styles.productsTab}>
            <div className={styles.editorGrid}>
              {/* Product Form */}
              <div className={`${styles.formBox} glass-panel`}>
                <h3>Forge New Listing</h3>
                <form onSubmit={handleCreateProduct} className={styles.form}>
                  <div className={styles.formGroup}>
                    <label className="luxury-label">JEWELRY NAME</label>
                    <input type="text" required value={name} onChange={(e) => { setName(e.target.value); setSlug(e.target.value.toLowerCase().replace(/ /g, "-")); }} className="luxury-input" placeholder="e.g. Diamond Pendant" />
                  </div>

                  <div className={styles.formGroup}>
                    <label className="luxury-label">LOOKUP SLUG (AUTO)</label>
                    <input type="text" required value={slug} onChange={(e) => setSlug(e.target.value)} className="luxury-input" />
                  </div>

                  <div className={styles.formGroup}>
                    <label className="luxury-label">PRICE IN NAIRA (₦)</label>
                    <input type="number" required value={price} onChange={(e) => setPrice(Number(e.target.value))} className="luxury-input" />
                  </div>

                  <div className={styles.formGroup}>
                    <label className="luxury-label">CATEGORY</label>
                    <select value={category} onChange={(e) => setCategory(e.target.value)} className={styles.selectInput}>
                      <option value="rings">Rings</option>
                      <option value="necklaces">Necklaces</option>
                      <option value="earrings">Earrings</option>
                      <option value="bracelets">Bracelets</option>
                      <option value="sets">Luxury Sets</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label className="luxury-label">IMAGE URL (UNSPLASH LINK)</label>
                    <input type="text" required value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="luxury-input" placeholder="https://..." />
                  </div>

                  <div className={styles.formGroup}>
                    <label className="luxury-label">METAL TYPE</label>
                    <input type="text" value={material} onChange={(e) => setMaterial(e.target.value)} className="luxury-input" />
                  </div>

                  <div className={styles.formGroup}>
                    <label className="luxury-label">STONE TYPE</label>
                    <input type="text" value={stone} onChange={(e) => setStone(e.target.value)} className="luxury-input" />
                  </div>

                  <div className={styles.formGroup}>
                    <label className="luxury-label">3D VIEWER MODEL TYPE</label>
                    <select value={threeModelType} onChange={(e) => setThreeModelType(e.target.value)} className={styles.selectInput}>
                      <option value="ring">Ring Torus Model</option>
                      <option value="necklace">Necklace Chain Model</option>
                      <option value="earring">Earrings Hoop Model</option>
                    </select>
                  </div>

                  <div className={styles.rowFormGroup}>
                    <label style={{ display: "flex", gap: "10px", fontSize: "12px", alignItems: "center" }}>
                      <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} /> FEATURED
                    </label>
                    <label style={{ display: "flex", gap: "10px", fontSize: "12px", alignItems: "center" }}>
                      <input type="checkbox" checked={newArrival} onChange={(e) => setNewArrival(e.target.checked)} /> NEW ARRIVAL
                    </label>
                  </div>

                  <button type="submit" className="luxury-btn luxury-btn-gold" style={{ width: "100%", marginTop: "20px" }}>
                    LOG CREATION <Plus size={14} style={{ marginLeft: "6px" }} />
                  </button>
                </form>
              </div>

              {/* Products List */}
              <div className={styles.listBox}>
                <h3>Active Atelier Listings ({products.length})</h3>
                <div className={styles.listContainer}>
                  {products.map((p) => (
                    <div key={p._id} className={styles.listItem}>
                      <img src={p.images[0]} alt={p.name} className={styles.listThumb} />
                      <div className={styles.listInfo}>
                        <h4>{p.name}</h4>
                        <p>₦{p.price.toLocaleString()} • {p.category}</p>
                      </div>
                      <button onClick={() => handleDeleteProduct(p._id)} className={styles.deleteBtn} title="Delete Product">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Order logs */}
        {activeTab === "orders" && (
          <div className={styles.ordersTab}>
            <h3>Complete Order Inbound Logs ({orders.length})</h3>
            {orders.length === 0 ? (
              <p className={styles.noData}>No orders compiled yet in database.</p>
            ) : (
              <div className={styles.orderCardsGrid}>
                {orders.map((o: any) => (
                  <div key={o._id} className={`${styles.orderCard} glass-panel`}>
                    <div className={styles.orderCardHeader}>
                      <div>
                        <h4>#{o.orderNumber}</h4>
                        <p>{new Date(o.createdAt).toLocaleString()}</p>
                      </div>
                      
                      <select
                        value={o.status}
                        onChange={(e) => handleStatusChange(o._id, e.target.value)}
                        className={styles.statusSelect}
                      >
                        <option value="pending">Pending</option>
                        <option value="paid">Paid</option>
                        <option value="shipped">Shipped</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>

                    <div className={styles.orderCardDetails}>
                      <p><strong>Customer:</strong> {o.customerName}</p>
                      <p><strong>Phone:</strong> {o.customerPhone}</p>
                      <p><strong>Email:</strong> {o.customerEmail}</p>
                      <p><strong>Address:</strong> {o.deliveryAddress}</p>
                    </div>

                    <div className={styles.orderItemsList}>
                      <p className={styles.itemsLabel}>ITEMS ORDERED:</p>
                      {o.items.map((item: any, idx: number) => (
                        <div key={idx} className={styles.orderItemRow}>
                          <span>{item.name} x{item.quantity}</span>
                          <span>₦{(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>

                    <div className={styles.orderCardTotal}>
                      <span>TOTAL:</span>
                      <span>₦{o.total.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Collection Categories */}
        {activeTab === "categories" && (
          <div className={styles.categoriesTab}>
            <div className={styles.editorGrid}>
              <div className={`${styles.formBox} glass-panel`}>
                <h3>Forge New Collection</h3>
                <form onSubmit={handleCreateCategory} className={styles.form}>
                  <div className={styles.formGroup}>
                    <label className="luxury-label">COLLECTION NAME</label>
                    <input type="text" required value={newCatName} onChange={(e) => { setNewCatName(e.target.value); setNewCatSlug(e.target.value.toLowerCase().replace(/ /g, "-")); }} className="luxury-input" placeholder="e.g. Wedding Sets" />
                  </div>

                  <div className={styles.formGroup}>
                    <label className="luxury-label">LOOKUP SLUG</label>
                    <input type="text" required value={newCatSlug} onChange={(e) => setNewCatSlug(e.target.value)} className="luxury-input" />
                  </div>

                  <div className={styles.formGroup}>
                    <label className="luxury-label">COVER IMAGE LINK</label>
                    <input type="text" required value={newCatImage} onChange={(e) => setNewCatImage(e.target.value)} className="luxury-input" placeholder="https://..." />
                  </div>

                  <button type="submit" className="luxury-btn luxury-btn-gold" style={{ width: "100%", marginTop: "20px" }}>
                    ADD CATEGORY
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
