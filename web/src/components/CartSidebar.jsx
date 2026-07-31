import React, { useState } from "react";
import { PROMO_CODES } from "../data/menuData";
import { ShoppingBag, Trash2, Plus, Minus, CreditCard, QrCode, Banknote, Tag, Check, ArrowRight } from "lucide-react";

export default function CartSidebar({
  cart,
  updateQuantity,
  removeItem,
  clearCart,
  onCheckout
}) {
  const [orderType, setOrderType] = useState("Dine-In");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI");

  const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);

  let discount = 0;
  if (appliedPromo) {
    if (appliedPromo.type === "percent") {
      discount = (subtotal * appliedPromo.value) / 100;
    } else if (appliedPromo.type === "flat") {
      discount = appliedPromo.value;
    }
  }

  const taxableAmount = Math.max(0, subtotal - discount);
  const tax = taxableAmount * 0.05; // 5% GST
  const grandTotal = taxableAmount + tax;

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setAppliedPromo(PROMO_CODES[code]);
      setPromoError("");
    } else {
      setPromoError("Invalid promo code");
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoInput("");
    setPromoError("");
  };

  const handleProceedCheckout = () => {
    if (cart.length === 0) return;
    onCheckout({
      orderId: `BD-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date(),
      orderType,
      customerName: customerName.trim() || "Guest Customer",
      customerPhone: customerPhone.trim() || "N/A",
      cart,
      subtotal,
      discount,
      promoCode: appliedPromo ? promoInput.toUpperCase() : null,
      tax,
      grandTotal,
      paymentMethod,
    });
  };

  return (
    <aside className="cart-sidebar">
      <div className="sidebar-header">
        <div className="sidebar-title">
          <ShoppingBag size={20} className="text-amber" />
          <h2>Current Order</h2>
          <span className="cart-badge-count">{cart.reduce((s, i) => s + i.quantity, 0)}</span>
        </div>
        {cart.length > 0 && (
          <button className="clear-all-btn" onClick={clearCart} title="Clear cart">
            <Trash2 size={16} />
          </button>
        )}
      </div>

      {/* Order Type Toggle */}
      <div className="order-type-tabs">
        {["Dine-In", "Takeaway", "Delivery"].map((type) => (
          <button
            key={type}
            className={`type-btn ${orderType === type ? "active" : ""}`}
            onClick={() => setOrderType(type)}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Customer Info Inputs */}
      <div className="customer-info-box">
        <input
          type="text"
          placeholder="Customer Name (Optional)"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="cust-input"
        />
      </div>

      {/* Cart Items List */}
      <div className="cart-items-container">
        {cart.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={48} className="empty-icon" />
            <p>Your order cart is empty.</p>
            <span>Select items from the menu to start billing.</span>
          </div>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="cart-item-card animate-fade">
              <div className="cart-item-top">
                <div className="item-details">
                  <h4 className="cart-item-name">{item.name}</h4>
                  <div className="cart-item-specs">
                    <span>{item.size.name}</span>
                    {item.milk.id !== "none" && <span> • {item.milk.name}</span>}
                    {item.sweetness && <span> • {item.sweetness}</span>}
                  </div>
                  {item.addons && item.addons.length > 0 && (
                    <div className="addons-tags">
                      {item.addons.map((a) => (
                        <span key={a.id} className="addon-tag">+ {a.name}</span>
                      ))}
                    </div>
                  )}
                  {item.note && <div className="note-tag">Note: {item.note}</div>}
                </div>
                <button className="remove-item-btn" onClick={() => removeItem(item.id)}>
                  ✕
                </button>
              </div>

              <div className="cart-item-bottom">
                <div className="qty-controls">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    <Minus size={14} />
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    <Plus size={14} />
                  </button>
                </div>
                <span className="cart-line-price">₹{item.totalPrice}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Financial Summary & Promo */}
      {cart.length > 0 && (
        <div className="cart-footer">
          {/* Promo Code Input */}
          <div className="promo-box">
            {appliedPromo ? (
              <div className="promo-applied">
                <Tag size={16} className="text-amber" />
                <span>Promo <strong>{promoInput.toUpperCase()}</strong> Applied ({appliedPromo.description})</span>
                <button onClick={handleRemovePromo}>✕</button>
              </div>
            ) : (
              <div className="promo-input-wrap">
                <Tag size={16} className="text-muted" />
                <input
                  type="text"
                  placeholder="Promo Code (WELCOME10)"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                />
                <button onClick={handleApplyPromo}>Apply</button>
              </div>
            )}
            {promoError && <span className="promo-err">{promoError}</span>}
          </div>

          {/* Money Breakdown */}
          <div className="bill-breakdown">
            <div className="bill-row">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="bill-row discount">
                <span>Discount</span>
                <span>- ₹{discount.toFixed(2)}</span>
              </div>
            )}
            <div className="bill-row">
              <span>GST Tax (5%)</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>
            <div className="bill-row grand-total">
              <span>Total Payable</span>
              <span>₹{grandTotal.toFixed(2)}</span>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="payment-selector">
            <span className="pay-label">Payment Method:</span>
            <div className="pay-methods">
              <button
                className={`pay-btn ${paymentMethod === "UPI" ? "selected" : ""}`}
                onClick={() => setPaymentMethod("UPI")}
              >
                <QrCode size={16} />
                <span>UPI / QR</span>
              </button>
              <button
                className={`pay-btn ${paymentMethod === "Cash" ? "selected" : ""}`}
                onClick={() => setPaymentMethod("Cash")}
              >
                <Banknote size={16} />
                <span>Cash</span>
              </button>
              <button
                className={`pay-btn ${paymentMethod === "Card" ? "selected" : ""}`}
                onClick={() => setPaymentMethod("Card")}
              >
                <CreditCard size={16} />
                <span>Card</span>
              </button>
            </div>
          </div>

          {/* Checkout Button */}
          <button className="checkout-btn" onClick={handleProceedCheckout}>
            <span>Process & Print Receipt</span>
            <ArrowRight size={18} />
          </button>
        </div>
      )}

      <style>{`
        .cart-sidebar {
          width: 360px;
          background: var(--bg-secondary);
          border-left: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          border-bottom: 1px solid var(--border-color);
          background: var(--bg-card);
        }

        .sidebar-title {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .sidebar-title h2 {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .cart-badge-count {
          background: var(--accent-amber);
          color: #ffffff;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: var(--radius-full);
        }

        .clear-all-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 4px;
        }

        .clear-all-btn:hover {
          color: var(--danger);
        }

        .order-type-tabs {
          display: flex;
          padding: 12px 20px 6px;
          gap: 8px;
        }

        .type-btn {
          flex: 1;
          padding: 6px 10px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
          background: var(--bg-card);
          color: var(--text-secondary);
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .type-btn.active {
          background: var(--accent-amber);
          color: #ffffff;
          border-color: var(--accent-amber);
        }

        .customer-info-box {
          padding: 6px 20px 12px;
        }

        .cust-input {
          width: 100%;
          padding: 8px 12px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          background: var(--bg-card);
          color: var(--text-primary);
          font-size: 0.84rem;
          outline: none;
        }

        .cust-input:focus {
          border-color: var(--accent-amber);
        }

        .cart-items-container {
          flex: 1;
          overflow-y: auto;
          padding: 10px 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .empty-cart {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          text-align: center;
          color: var(--text-muted);
          gap: 8px;
          padding: 40px 20px;
        }

        .empty-icon {
          opacity: 0.4;
        }

        .empty-cart p {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .empty-cart span {
          font-size: 0.78rem;
        }

        .cart-item-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .cart-item-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 8px;
        }

        .cart-item-name {
          font-size: 0.92rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .cart-item-specs {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .addons-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 4px;
          margin-top: 4px;
        }

        .addon-tag {
          font-size: 0.68rem;
          background: var(--bg-secondary);
          color: var(--accent-amber);
          padding: 1px 6px;
          border-radius: var(--radius-sm);
        }

        .note-tag {
          font-size: 0.7rem;
          font-style: italic;
          color: var(--text-muted);
          margin-top: 2px;
        }

        .remove-item-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          font-size: 0.85rem;
        }

        .remove-item-btn:hover {
          color: var(--danger);
        }

        .cart-item-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px dashed var(--border-color);
          padding-top: 8px;
        }

        .qty-controls {
          display: flex;
          align-items: center;
          gap: 8px;
          background: var(--bg-secondary);
          padding: 3px 8px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
        }

        .qty-controls button {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          display: flex;
        }

        .qty-controls button:hover {
          color: var(--accent-amber);
        }

        .qty-controls span {
          font-size: 0.82rem;
          font-weight: 700;
          min-width: 14px;
          text-align: center;
        }

        .cart-line-price {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--accent-amber);
        }

        .cart-footer {
          background: var(--bg-card);
          border-top: 1px solid var(--border-color);
          padding: 16px 20px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .promo-box {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .promo-input-wrap {
          display: flex;
          align-items: center;
          gap: 6px;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 6px 10px;
        }

        .promo-input-wrap input {
          flex: 1;
          background: none;
          border: none;
          color: var(--text-primary);
          font-size: 0.8rem;
          outline: none;
          text-transform: uppercase;
        }

        .promo-input-wrap button {
          background: var(--accent-amber);
          color: #ffffff;
          border: none;
          padding: 4px 10px;
          border-radius: var(--radius-sm);
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
        }

        .promo-applied {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.76rem;
          background: rgba(245, 158, 11, 0.12);
          border: 1px solid var(--accent-amber);
          padding: 6px 10px;
          border-radius: var(--radius-md);
          color: var(--text-primary);
        }

        .promo-applied button {
          margin-left: auto;
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
        }

        .promo-err {
          font-size: 0.72rem;
          color: var(--danger);
        }

        .bill-breakdown {
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 0.84rem;
        }

        .bill-row {
          display: flex;
          justify-content: space-between;
          color: var(--text-secondary);
        }

        .bill-row.discount {
          color: var(--success);
        }

        .bill-row.grand-total {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
          border-top: 1px dashed var(--border-color);
          padding-top: 8px;
          margin-top: 4px;
        }

        .bill-row.grand-total span:last-child {
          color: var(--accent-amber);
        }

        .payment-selector {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .pay-label {
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .pay-methods {
          display: flex;
          gap: 6px;
        }

        .pay-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          padding: 6px 4px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-secondary);
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .pay-btn.selected {
          border-color: var(--accent-amber);
          background: rgba(245, 158, 11, 0.15);
          color: var(--accent-amber);
        }

        .checkout-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          padding: 12px;
          border-radius: var(--radius-md);
          border: none;
          background: linear-gradient(135deg, var(--accent-amber), var(--accent-copper));
          color: #ffffff;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          box-shadow: var(--shadow-amber);
          transition: all 0.2s;
        }

        .checkout-btn:hover {
          opacity: 0.94;
          transform: translateY(-1px);
        }
      `}</style>
    </aside>
  );
}
