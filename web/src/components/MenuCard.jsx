import React from "react";
import { Plus, Sliders, Star } from "lucide-react";

export default function MenuCard({ item, onSelect, onQuickAdd }) {
  return (
    <div className="menu-card animate-fade">
      <div className="card-image-wrap">
        <img src={item.image} alt={item.name} className="card-image" loading="lazy" />
        {item.badge && <span className="card-badge">{item.badge}</span>}
        <div className="card-rating">
          <Star size={12} fill="#f59e0b" color="#f59e0b" />
          <span>{item.rating}</span>
        </div>
      </div>

      <div className="card-content">
        <div className="card-header-info">
          <h3 className="item-title">{item.name}</h3>
          <span className="item-price">₹{item.price}</span>
        </div>

        <p className="item-desc">{item.description}</p>

        <div className="card-actions">
          {item.customizable ? (
            <button className="customize-btn" onClick={() => onSelect(item)}>
              <Sliders size={15} />
              <span>Customize</span>
            </button>
          ) : null}

          <button className="quick-add-btn" onClick={() => onQuickAdd(item)}>
            <Plus size={16} />
            <span>Add</span>
          </button>
        </div>
      </div>

      <style>{`
        .menu-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s, box-shadow 0.25s;
        }

        .menu-card:hover {
          transform: translateY(-4px);
          border-color: var(--accent-amber);
          box-shadow: var(--shadow-lg);
        }

        .card-image-wrap {
          position: relative;
          width: 100%;
          height: 170px;
          overflow: hidden;
          background: var(--bg-secondary);
        }

        .card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .menu-card:hover .card-image {
          transform: scale(1.06);
        }

        .card-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          background: rgba(245, 158, 11, 0.9);
          color: #ffffff;
          font-size: 0.72rem;
          font-weight: 700;
          padding: 3px 10px;
          border-radius: var(--radius-full);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          backdrop-filter: blur(4px);
        }

        .card-rating {
          position: absolute;
          bottom: 10px;
          right: 10px;
          background: rgba(0, 0, 0, 0.65);
          color: #ffffff;
          font-size: 0.75rem;
          font-weight: 600;
          padding: 3px 8px;
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          gap: 4px;
          backdrop-filter: blur(4px);
        }

        .card-content {
          padding: 16px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .card-header-info {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 6px;
        }

        .item-title {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--text-primary);
          line-height: 1.25;
        }

        .item-price {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--accent-amber);
          white-space: nowrap;
        }

        .item-desc {
          font-size: 0.82rem;
          color: var(--text-secondary);
          line-height: 1.4;
          margin-bottom: 16px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex: 1;
        }

        .card-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .customize-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 8px 12px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-secondary);
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .customize-btn:hover {
          border-color: var(--accent-amber);
          color: var(--accent-amber);
        }

        .quick-add-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          padding: 8px 12px;
          border-radius: var(--radius-md);
          border: none;
          background: linear-gradient(135deg, var(--accent-amber), var(--accent-copper));
          color: #ffffff;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(245, 158, 11, 0.2);
          transition: all 0.2s;
        }

        .quick-add-btn:hover {
          opacity: 0.92;
          transform: scale(1.02);
        }
      `}</style>
    </div>
  );
}
