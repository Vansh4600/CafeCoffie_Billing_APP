import React from "react";
import { MENU_CATEGORIES } from "../data/menuData";

export default function CategoryNav({ activeCategory, setActiveCategory, getItemCount }) {
  return (
    <div className="category-nav">
      {MENU_CATEGORIES.map((cat) => {
        const count = getItemCount(cat.id);
        const isActive = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            className={`cat-btn ${isActive ? "active" : ""}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            <span className="cat-icon">{cat.icon}</span>
            <span className="cat-name">{cat.name}</span>
            <span className="cat-count">{count}</span>
          </button>
        );
      })}

      <style>{`
        .category-nav {
          display: flex;
          align-items: center;
          gap: 10px;
          overflow-x: auto;
          padding: 16px 24px;
          background: var(--bg-primary);
          border-bottom: 1px solid var(--border-color);
        }

        .cat-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
          background: var(--bg-card);
          color: var(--text-secondary);
          font-family: var(--font-main);
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .cat-btn:hover {
          background: var(--bg-card-hover);
          color: var(--text-primary);
          border-color: var(--accent-amber);
        }

        .cat-btn.active {
          background: linear-gradient(135deg, var(--accent-amber), var(--accent-copper));
          color: #ffffff;
          border-color: transparent;
          box-shadow: var(--shadow-amber);
        }

        .cat-icon {
          font-size: 1.1rem;
        }

        .cat-count {
          font-size: 0.75rem;
          padding: 2px 7px;
          border-radius: var(--radius-full);
          background: rgba(255, 255, 255, 0.15);
          font-weight: 600;
        }

        .cat-btn.active .cat-count {
          background: rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </div>
  );
}
