import React from "react";
import { X, TrendingUp, ShoppingBag, Coffee, Award } from "lucide-react";

export default function AnalyticsModal({ orders, onClose }) {
  const totalRevenue = orders.reduce((sum, o) => sum + o.grandTotal, 0);
  const totalOrders = orders.length;
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  // Item counts
  const itemCounts = {};
  orders.forEach((o) => {
    o.cart.forEach((item) => {
      itemCounts[item.name] = (itemCounts[item.name] || 0) + item.quantity;
    });
  });

  let topItem = "N/A";
  let topCount = 0;
  Object.entries(itemCounts).forEach(([name, count]) => {
    if (count > topCount) {
      topCount = count;
      topItem = name;
    }
  });

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card analytics-card animate-pop" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>📊 POS Analytics & Business Summary</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="analytics-metrics-grid">
            <div className="metric-box">
              <div className="metric-icon amber">
                <TrendingUp size={22} />
              </div>
              <div className="metric-info">
                <span className="metric-label">Total Revenue</span>
                <strong className="metric-value">₹{totalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong>
              </div>
            </div>

            <div className="metric-box">
              <div className="metric-icon blue">
                <ShoppingBag size={22} />
              </div>
              <div className="metric-info">
                <span className="metric-label">Total Orders</span>
                <strong className="metric-value">{totalOrders}</strong>
              </div>
            </div>

            <div className="metric-box">
              <div className="metric-icon green">
                <Coffee size={22} />
              </div>
              <div className="metric-info">
                <span className="metric-label">Avg Order Value</span>
                <strong className="metric-value">₹{avgOrderValue.toFixed(2)}</strong>
              </div>
            </div>

            <div className="metric-box">
              <div className="metric-icon purple">
                <Award size={22} />
              </div>
              <div className="metric-info">
                <span className="metric-label">Top Seller</span>
                <strong className="metric-value">{topItem} ({topCount})</strong>
              </div>
            </div>
          </div>

          <div className="bestseller-list">
            <h3>Popular Items Sold</h3>
            {Object.keys(itemCounts).length === 0 ? (
              <p className="no-data">No sales data logged yet.</p>
            ) : (
              Object.entries(itemCounts).map(([name, count]) => (
                <div key={name} className="item-bar-row">
                  <span className="bar-item-name">{name}</span>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{ width: `${Math.min(100, (count / (topCount || 1)) * 100)}%` }}
                    />
                  </div>
                  <span className="bar-count">{count} qty</span>
                </div>
              ))
            )}
          </div>
        </div>

        <style>{`
          .analytics-card {
            max-width: 580px;
          }

          .analytics-metrics-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 14px;
            margin-bottom: 20px;
          }

          .metric-box {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 16px;
            border-radius: var(--radius-md);
            background: var(--bg-card);
            border: 1px solid var(--border-color);
          }

          .metric-icon {
            width: 44px;
            height: 44px;
            border-radius: var(--radius-md);
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .metric-icon.amber { background: rgba(245, 158, 11, 0.15); color: var(--accent-amber); }
          .metric-icon.blue { background: rgba(59, 130, 246, 0.15); color: #3b82f6; }
          .metric-icon.green { background: rgba(16, 185, 129, 0.15); color: #10b981; }
          .metric-icon.purple { background: rgba(168, 85, 247, 0.15); color: #a855f7; }

          .metric-info {
            display: flex;
            flex-direction: column;
          }

          .metric-label {
            font-size: 0.76rem;
            color: var(--text-secondary);
          }

          .metric-value {
            font-size: 1.05rem;
            font-weight: 700;
            color: var(--text-primary);
          }

          .bestseller-list {
            display: flex;
            flex-direction: column;
            gap: 12px;
            background: var(--bg-card);
            padding: 18px;
            border-radius: var(--radius-md);
            border: 1px solid var(--border-color);
          }

          .bestseller-list h3 {
            font-size: 0.95rem;
            font-weight: 700;
            color: var(--accent-amber);
            margin-bottom: 4px;
          }

          .no-data {
            font-size: 0.85rem;
            color: var(--text-muted);
          }

          .item-bar-row {
            display: flex;
            align-items: center;
            gap: 12px;
            font-size: 0.84rem;
          }

          .bar-item-name {
            width: 140px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            color: var(--text-secondary);
          }

          .bar-track {
            flex: 1;
            height: 8px;
            background: var(--bg-secondary);
            border-radius: var(--radius-full);
            overflow: hidden;
          }

          .bar-fill {
            height: 100%;
            background: linear-gradient(90deg, var(--accent-amber), var(--accent-copper));
            border-radius: var(--radius-full);
          }

          .bar-count {
            font-size: 0.78rem;
            font-weight: 700;
            color: var(--text-primary);
          }
        `}</style>
      </div>
    </div>
  );
}
