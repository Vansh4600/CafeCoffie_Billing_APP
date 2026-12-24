import React, { useState } from "react";
import { SIZES, MILK_OPTIONS, SWEETNESS_LEVELS, ADDONS } from "../data/menuData";
import { X, Plus, Minus, Coffee } from "lucide-react";

export default function CustomizeModal({ item, onClose, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState(SIZES[0]);
  const [selectedMilk, setSelectedMilk] = useState(MILK_OPTIONS[0]);
  const [selectedSweetness, setSelectedSweetness] = useState(SWEETNESS_LEVELS[3]);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");

  const toggleAddon = (addon) => {
    if (selectedAddons.some((a) => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = item.price + selectedSize.extraPrice + selectedMilk.extraPrice + addonsTotal;
  const totalPrice = unitPrice * quantity;

  const handleAdd = () => {
    onAddToCart({
      id: `${item.id}-${Date.now()}`,
      itemId: item.id,
      name: item.name,
      basePrice: item.price,
      customizable: item.customizable !== false,
      size: selectedSize,
      milk: selectedMilk,
      sweetness: selectedSweetness,
      addons: selectedAddons,
      unitPrice,
      quantity,
      totalPrice,
      note,
      image: item.image,
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card animate-pop" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-item-title">
            <Coffee size={22} className="text-amber" />
            <div>
              <h2>{item.name}</h2>
              <span className="base-price">Base Price: ₹{item.price}</span>
            </div>
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {/* Size Choice */}
          <div className="section-group">
            <label className="section-label">Select Size</label>
            <div className="option-grid">
              {SIZES.map((size) => (
                <button
                  key={size.id}
                  className={`opt-chip ${selectedSize.id === size.id ? "selected" : ""}`}
                  onClick={() => setSelectedSize(size)}
                >
                  <span className="opt-name">{size.name}</span>
                  <span className="opt-sub">{size.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Milk Choice */}
          <div className="section-group">
            <label className="section-label">Milk Preference</label>
            <div className="option-grid">
              {MILK_OPTIONS.map((milk) => (
                <button
                  key={milk.id}
                  className={`opt-chip ${selectedMilk.id === milk.id ? "selected" : ""}`}
                  onClick={() => setSelectedMilk(milk)}
                >
                  <span className="opt-name">{milk.name}</span>
                  {milk.extraPrice > 0 && <span className="opt-sub">+₹{milk.extraPrice}</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Sweetness Choice */}
          <div className="section-group">
            <label className="section-label">Sweetness Level</label>
            <div className="option-grid flex-wrap">
              {SWEETNESS_LEVELS.map((level) => (
                <button
                  key={level}
                  className={`opt-chip-sm ${selectedSweetness === level ? "selected" : ""}`}
                  onClick={() => setSelectedSweetness(level)}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Add-ons Choice */}
          <div className="section-group">
            <label className="section-label">Extra Add-ons</label>
            <div className="option-grid">
              {ADDONS.map((addon) => {
                const isSelected = selectedAddons.some((a) => a.id === addon.id);
                return (
                  <button
                    key={addon.id}
                    className={`opt-chip ${isSelected ? "selected" : ""}`}
                    onClick={() => toggleAddon(addon)}
                  >
                    <span className="opt-name">{addon.name}</span>
                    <span className="opt-sub">+₹{addon.price}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Note Input */}
          <div className="section-group">
            <label className="section-label">Special Instructions (Optional)</label>
            <input
              type="text"
              placeholder="e.g., Less ice, extra hot, decaf..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="note-input"
            />
          </div>
        </div>

        <div className="modal-footer">
          <div className="qty-picker">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} disabled={quantity <= 1}>
              <Minus size={16} />
            </button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)}>
              <Plus size={16} />
            </button>
          </div>

          <button className="add-cart-btn" onClick={handleAdd}>
            <span>Add to Cart</span>
            <strong>₹{totalPrice}</strong>
          </button>
        </div>
      </div>

      <style>{`
        .modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.75);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
        }

        .modal-card {
          width: 100%;
          max-width: 540px;
          max-height: 90vh;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-lg);
          overflow: hidden;
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 24px;
          border-bottom: 1px solid var(--border-color);
          background: var(--bg-card);
        }

        .modal-item-title {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .modal-item-title h2 {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .base-price {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .close-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 4px;
          border-radius: var(--radius-sm);
        }

        .close-btn:hover {
          color: var(--text-primary);
        }

        .modal-body {
          padding: 20px 24px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .section-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .section-label {
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--accent-amber);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .option-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
          gap: 8px;
        }

        .option-grid.flex-wrap {
          display: flex;
          flex-wrap: wrap;
        }

        .opt-chip {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 10px 12px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          background: var(--bg-card);
          color: var(--text-secondary);
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.2s;
          text-align: left;
        }

        .opt-chip:hover {
          border-color: var(--accent-amber);
          color: var(--text-primary);
        }

        .opt-chip.selected {
          background: var(--accent-amber);
          color: #ffffff;
          border-color: var(--accent-amber);
          box-shadow: 0 2px 8px rgba(245, 158, 11, 0.3);
        }

        .opt-name {
          font-weight: 600;
        }

        .opt-sub {
          font-size: 0.72rem;
          opacity: 0.85;
        }

        .opt-chip-sm {
          padding: 6px 12px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
          background: var(--bg-card);
          color: var(--text-secondary);
          font-size: 0.8rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .opt-chip-sm.selected {
          background: var(--accent-amber);
          color: #ffffff;
          border-color: var(--accent-amber);
        }

        .note-input {
          padding: 10px 14px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          background: var(--bg-card);
          color: var(--text-primary);
          font-size: 0.88rem;
          outline: none;
        }

        .note-input:focus {
          border-color: var(--accent-amber);
        }

        .modal-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 24px;
          border-top: 1px solid var(--border-color);
          background: var(--bg-card);
          gap: 16px;
        }

        .qty-picker {
          display: flex;
          align-items: center;
          gap: 12px;
          background: var(--bg-secondary);
          padding: 6px 12px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
        }

        .qty-picker button {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          display: flex;
          align-items: center;
        }

        .qty-picker button:hover:not(:disabled) {
          color: var(--accent-amber);
        }

        .qty-picker span {
          font-weight: 700;
          font-size: 1rem;
          min-width: 20px;
          text-align: center;
        }

        .add-cart-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 20px;
          border-radius: var(--radius-md);
          border: none;
          background: linear-gradient(135deg, var(--accent-amber), var(--accent-copper));
          color: #ffffff;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          box-shadow: var(--shadow-amber);
        }

        .add-cart-btn:hover {
          opacity: 0.94;
        }
      `}</style>
    </div>
  );
}
