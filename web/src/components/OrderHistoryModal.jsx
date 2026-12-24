import React from "react";
import { X, Search, FileText, Calendar, DollarSign, User } from "lucide-react";

export default function OrderHistoryModal({ orders, onClose, onViewReceipt }) {
  const [search, setSearch] = React.useState("");

  const filteredOrders = orders.filter(
    (o) =>
      o.orderId.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card history-card animate-pop" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>📜 Recent Orders History ({orders.length})</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="search-history-bar">
          <Search size={16} className="text-muted" />
          <input
            type="text"
            placeholder="Search by Order ID or Customer Name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="modal-body history-body">
          {filteredOrders.length === 0 ? (
            <div className="empty-state">
              <p>No orders found matching your search.</p>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <div key={order.orderId} className="history-item-row">
                <div className="history-left">
                  <div className="order-id-badge">
                    <strong>{order.orderId}</strong>
                    <span className="order-time">{new Date(order.date).toLocaleDateString([], { day: '2-digit', month: 'short', year: 'numeric' })} · {new Date(order.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div className="order-cust-info">
                    <span><User size={13} /> {order.customerName}</span>
                    <span>• {order.orderType}</span>
                    <span>• {order.paymentMethod}</span>
                  </div>
                </div>

                <div className="history-right">
                  <span className="order-grand-total">₹{order.grandTotal.toFixed(2)}</span>
                  <button className="view-receipt-btn" onClick={() => onViewReceipt(order)}>
                    <FileText size={14} />
                    <span>Receipt</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <style>{`
          .history-card {
            max-width: 620px;
          }

          .search-history-bar {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 12px 24px;
            background: var(--bg-card);
            border-bottom: 1px solid var(--border-color);
          }

          .search-history-bar input {
            flex: 1;
            background: none;
            border: none;
            color: var(--text-primary);
            font-size: 0.88rem;
            outline: none;
          }

          .history-body {
            display: flex;
            flex-direction: column;
            gap: 10px;
            max-height: 480px;
          }

          .history-item-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: var(--bg-card);
            border: 1px solid var(--border-color);
            padding: 14px 18px;
            border-radius: var(--radius-md);
            gap: 16px;
          }

          .history-left {
            display: flex;
            flex-direction: column;
            gap: 4px;
          }

          .order-id-badge {
            display: flex;
            align-items: center;
            gap: 10px;
          }

          .order-id-badge strong {
            color: var(--accent-amber);
            font-size: 0.95rem;
          }

          .order-time {
            font-size: 0.76rem;
            color: var(--text-muted);
          }

          .order-cust-info {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 0.8rem;
            color: var(--text-secondary);
          }

          .history-right {
            display: flex;
            align-items: center;
            gap: 16px;
          }

          .order-grand-total {
            font-size: 1.1rem;
            font-weight: 700;
            color: var(--text-primary);
          }

          .view-receipt-btn {
            display: flex;
            align-items: center;
            gap: 6px;
            padding: 6px 12px;
            border-radius: var(--radius-md);
            border: 1px solid var(--border-color);
            background: var(--bg-secondary);
            color: var(--text-secondary);
            font-size: 0.8rem;
            font-weight: 600;
            cursor: pointer;
          }

          .view-receipt-btn:hover {
            border-color: var(--accent-amber);
            color: var(--accent-amber);
          }

          .empty-state {
            text-align: center;
            padding: 40px;
            color: var(--text-muted);
          }
        `}</style>
      </div>
    </div>
  );
}
