import React, { useState, useEffect } from "react";
import { Coffee, Search, Clock, History, BarChart2, Sun, Moon, Sparkles } from "lucide-react";

export default function Header({
  searchQuery,
  setSearchQuery,
  theme,
  toggleTheme,
  onOpenHistory,
  onOpenAnalytics,
  todayOrderCount,
  todayRevenue
}) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="header-container">
      <div className="brand-group">
        <div className="brand-icon">
          <Coffee size={28} />
        </div>
        <div>
          <h1 className="brand-title">
            Brew Desk <span>POS</span>
          </h1>
          <p className="brand-subtitle">Automated Coffee Billing System</p>
        </div>
      </div>

      <div className="search-bar">
        <Search size={18} className="search-icon" />
        <input
          type="text"
          placeholder="Search espresso, cappuccino, snacks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button className="clear-search" onClick={() => setSearchQuery("")}>
            ✕
          </button>
        )}
      </div>

      <div className="header-stats">
        <div className="stat-pill">
          <Sparkles size={16} className="text-amber" />
          <span>Orders: <strong>{todayOrderCount}</strong></span>
        </div>
        <div className="stat-pill">
          <span>Sales: <strong>₹{todayRevenue.toLocaleString('en-IN')}</strong></span>
        </div>
      </div>

      <div className="header-actions">
        <div className="live-clock">
          <Clock size={16} />
          <span>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
        </div>

        <button className="icon-btn" title="Order History" onClick={onOpenHistory}>
          <History size={20} />
        </button>

        <button className="icon-btn" title="Analytics & Revenue" onClick={onOpenAnalytics}>
          <BarChart2 size={20} />
        </button>

        <button className="icon-btn" title="Toggle Light/Dark Theme" onClick={toggleTheme}>
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>

      <style>{`
        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 24px;
          background-color: var(--bg-secondary);
          border-bottom: 1px solid var(--border-color);
          gap: 16px;
          flex-wrap: wrap;
        }

        .brand-group {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .brand-icon {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          background: linear-gradient(135deg, var(--accent-amber), var(--accent-copper));
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          box-shadow: var(--shadow-amber);
        }

        .brand-title {
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.1;
        }

        .brand-title span {
          color: var(--accent-amber);
        }

        .brand-subtitle {
          font-size: 0.78rem;
          color: var(--text-secondary);
        }

        .search-bar {
          position: relative;
          flex: 1;
          max-width: 380px;
          min-width: 220px;
        }

        .search-bar input {
          width: 100%;
          padding: 10px 38px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
          background: var(--bg-card);
          color: var(--text-primary);
          font-size: 0.9rem;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .search-bar input:focus {
          border-color: var(--accent-amber);
          box-shadow: 0 0 0 3px var(--border-glow);
        }

        .search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }

        .clear-search {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          font-size: 0.9rem;
        }

        .header-stats {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .stat-pill {
          display: flex;
          align-items: center;
          gap: 6px;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          padding: 6px 14px;
          border-radius: var(--radius-full);
          font-size: 0.84rem;
          color: var(--text-secondary);
        }

        .stat-pill strong {
          color: var(--text-primary);
        }

        .text-amber {
          color: var(--accent-amber);
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .live-clock {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--accent-amber);
          background: rgba(245, 158, 11, 0.1);
          padding: 6px 14px;
          border-radius: var(--radius-full);
        }

        .icon-btn {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          background: var(--bg-card);
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }

        .icon-btn:hover {
          background: var(--bg-card-hover);
          color: var(--accent-amber);
          border-color: var(--accent-amber);
        }
      `}</style>
    </header>
  );
}
