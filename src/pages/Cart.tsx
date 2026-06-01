import React, { useState } from "react";
import styles from "./Cart.module.css";
import { useCartStore } from "../store/useCartStore";
import { Trash2, ShoppingBag, ArrowRight, ClipboardCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

export const Cart: React.FC = () => {
  const { 
    cart, 
    updateQuantity, 
    removeFromCart, 
    clearCart, 
    clientProfile, 
    setClientProfile, 
    addLocalOrder 
  } = useCartStore();
  const saveOrder = useMutation(api.orders.create);

  // Form States pre-filled from clientProfile
  const [name, setName] = useState(clientProfile?.name || "");
  const [phone, setPhone] = useState(clientProfile?.phone || "");
  const [email, setEmail] = useState(clientProfile?.email || "");
  const [address, setAddress] = useState(clientProfile?.address || "");
  const [submitting, setSubmitting] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setSubmitting(true);

    // 1. Generate Order ID
    const orderNumber = "AUR-" + Math.floor(10000 + Math.random() * 90000);

    // Prepare items array for DB
    const dbItems = cart.map((item) => ({
      productId: item.id as any,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image,
    }));

    // 2. Update saved profile details in LocalStorage
    setClientProfile({
      name,
      phone,
      email,
      address,
    });

    // Save to local order history (so it works immediately in local fallback/offline mode)
    const itemsDescription = cart.map((item) => `${item.name} x${item.quantity}`).join(", ");
    addLocalOrder({
      orderNumber,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      items: itemsDescription,
      total: subtotal,
      status: "WhatsApp Verification",
    });

    try {
      // 3. Save Order to Convex Database (if configured, otherwise it will try/catch fail gracefully)
      await saveOrder({
        orderNumber,
        customerName: name,
        customerPhone: phone,
        customerEmail: email,
        deliveryAddress: address,
        items: dbItems,
        total: subtotal,
        status: "pending",
      });
    } catch (err) {
      console.warn("Could not save order log to Convex database. Proceeding directly to WhatsApp checkout.", err);
    }

    // 3. Compile WhatsApp Text Message
    const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || "2348000000000"; // Placeholder Nigerian number to be updated later
    
    let productsList = "";
    cart.forEach((item) => {
      productsList += `• ${item.name} x${item.quantity} - ₦${(item.price * item.quantity).toLocaleString()}\n`;
    });

    const message = `Hello,

I would like to place an order.

Order Number: #${orderNumber}
Name: ${name}
Phone: ${phone}
Email: ${email}

Products:
${productsList}
Total: ₦${subtotal.toLocaleString()}

Delivery Address:
${address}

Thank you.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // 4. Clear Local Cart state and redirect to WhatsApp
    clearCart();
    setSubmitting(false);
    window.location.href = whatsappUrl;
  };

  if (cart.length === 0) {
    return (
      <div className={styles.emptyCartPage}>
        <ShoppingBag size={48} className={styles.emptyIcon} />
        <h2>YOUR CART IS EMPTY</h2>
        <p>No masterpieces currently selected. Browse our collections to select jewelry.</p>
        <Link to="/shop" className="luxury-btn" style={{ marginTop: "24px" }}>
          DISCOVER CREATIONS
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.cartPage}>
      <div className="container">
        <h1 className={styles.pageTitle}>Maison Bag</h1>

        <div className={styles.layout}>
          {/* Left: Cart Items List */}
          <div className={styles.itemsCol}>
            <div className={styles.itemsHeader}>
              <span>PRODUCT</span>
              <span className={styles.headerQty}>QUANTITY</span>
              <span className={styles.headerTotal}>TOTAL</span>
            </div>

            <div className={styles.itemsList}>
              {cart.map((item) => (
                <div key={item.id} className={styles.cartRow}>
                  <div className={styles.productInfo}>
                    <div className={styles.imgWrapper}>
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div>
                      <h4 className={styles.prodName}>{item.name}</h4>
                      {item.material && <p className={styles.prodSpec}>{item.material}</p>}
                      <p className={styles.prodPrice}>₦{item.price.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className={styles.qtyContainer}>
                    <button
                      className={styles.qtyBtn}
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className={styles.qtyVal}>{item.quantity}</span>
                    <button
                      className={styles.qtyBtn}
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  <div className={styles.totalContainer}>
                    <span className={styles.rowTotal}>
                      ₦{(item.price * item.quantity).toLocaleString()}
                    </span>
                    <button
                      className={styles.removeBtn}
                      onClick={() => removeFromCart(item.id)}
                      title="Remove Item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Checkout Details Form */}
          <div className={styles.checkoutCol}>
            <div className={`${styles.checkoutBox} glass-panel`}>
              <h3 className={styles.boxTitle}>Delivery Details</h3>
              <p className={styles.boxDesc}>
                Complete the billing information below. Placing the order will log it on our servers and redirect you to WhatsApp to coordinate shipment.
              </p>

              <form onSubmit={handleCheckout} className={styles.checkoutForm}>
                <div className={styles.formGroup}>
                  <label className="luxury-label">FULL NAME</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="luxury-input"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className="luxury-label">PHONE NUMBER</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +234 80 1234 5678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="luxury-input"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className="luxury-label">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="luxury-input"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className="luxury-label">DELIVERY ADDRESS</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Enter complete shipping address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="luxury-input"
                    style={{ resize: "none" }}
                  />
                </div>

                <div className={styles.subtotalRow}>
                  <span>BAG SUB-TOTAL:</span>
                  <span className={styles.subtotalVal}>₦{subtotal.toLocaleString()}</span>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="luxury-btn luxury-btn-gold"
                  style={{ width: "100%", marginTop: "16px" }}
                >
                  {submitting ? (
                    "PROMPTING REDIRECT..."
                  ) : (
                    <>
                      COMPLETE ORDER VIA WHATSAPP <ArrowRight size={14} style={{ marginLeft: "8px" }} />
                    </>
                  )}
                </button>
              </form>

              <div className={styles.notice}>
                <ClipboardCheck size={14} color="var(--gold)" />
                <span>Orders are verified manually via chat logs. No online billing details required.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
