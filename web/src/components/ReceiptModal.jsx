import React from "react";
import { Printer, Download, CheckCircle, Coffee, X } from "lucide-react";
import confetti from "canvas-confetti";

export default function ReceiptModal({ orderData, onClose, onNewOrder }) {
  React.useEffect(() => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 }
    });
  }, []);

  if (!orderData) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadTxt = () => {
    const text = `
========================================
           BREW DESK COFFEE             
       123 Coffee Lane, Silicon City     
           GSTIN: 29ABCDE1234F1Z5        
========================================
Order ID   : ${orderData.orderId}
Date       : ${new Date(orderData.date).toLocaleString('en-IN')}
Customer   : ${orderData.customerName}
Order Type : ${orderData.orderType}
Payment    : ${orderData.paymentMethod}
----------------------------------------
QTY  ITEM                         PRICE
----------------------------------------
${orderData.cart
  .map(
    (item) =>
      `${item.quantity.toString().padEnd(3)} ${item.name.slice(0, 24).padEnd(25)} ₹${item.totalPrice}\n   └ ${item.size.name}, ${item.milk.name}`
  )
  .join("\n")}
----------------------------------------
Subtotal   : ₹${orderData.subtotal.toFixed(2)}
${orderData.discount > 0 ? `Discount   : -₹${orderData.discount.toFixed(2)}\n` : ''}GST Tax(5%): ₹${orderData.tax.toFixed(2)}
========================================
TOTAL PAID : ₹${orderData.grandTotal.toFixed(2)}
========================================
        Thank you for visiting!         
         Have a wonderful day ☕         
`;
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Receipt-${orderData.orderId}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="receipt-backdrop">
      <div className="receipt-modal animate-pop">
        <div className="modal-top-bar no-print">
          <div className="success-badge">
            <CheckCircle size={18} />
            <span>Order Completed Successfully!</span>
          </div>
          <button className="close-receipt" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Printable Thermal Receipt Card */}
        <div className="receipt-paper receipt-printable">
          <div className="receipt-header">
            <div className="receipt-logo">
              <Coffee size={24} />
            </div>
            <h2 className="shop-name">BREW DESK COFFEE</h2>
            <p className="shop-address">123 Coffee Lane, Silicon Valley</p>
            <p className="gst-no">GSTIN: 29ABCDE1234F1Z5</p>
          </div>

          <div className="receipt-divider">================================</div>

          <div className="receipt-meta">
            <div className="meta-row">
              <span>Order ID:</span> <strong>{orderData.orderId}</strong>
            </div>
            <div className="meta-row">
              <span>Date:</span> <span>{new Date(orderData.date).toLocaleString()}</span>
            </div>
            <div className="meta-row">
              <span>Customer:</span> <span>{orderData.customerName}</span>
            </div>
            <div className="meta-row">
              <span>Type:</span> <span>{orderData.orderType}</span>
            </div>
            <div className="meta-row">
              <span>Payment:</span> <span>{orderData.paymentMethod}</span>
            </div>
          </div>

          <div className="receipt-divider">--------------------------------</div>

          <table className="receipt-table">
            <thead>
              <tr>
                <th style={{ textAlign: "left" }}>QTY & ITEM</th>
                <th style={{ textAlign: "right" }}>AMOUNT</th>
              </tr>
            </thead>
            <tbody>
              {orderData.cart.map((item, idx) => (
                <tr key={idx}>
                  <td className="item-cell">
                    <div className="item-main-row">
                      <span>{item.quantity}x {item.name}</span>
                    </div>
                    <div className="item-sub-spec">
                      {item.size.name} • {item.milk.name}
                    </div>
                  </td>
                  <td className="amount-cell">₹{item.totalPrice}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="receipt-divider">--------------------------------</div>

          <div className="receipt-totals">
            <div className="total-row">
              <span>Subtotal:</span>
              <span>₹{orderData.subtotal.toFixed(2)}</span>
            </div>
            {orderData.discount > 0 && (
              <div className="total-row discount">
                <span>Discount:</span>
                <span>-₹{orderData.discount.toFixed(2)}</span>
              </div>
            )}
            <div className="total-row">
              <span>GST (5%):</span>
              <span>₹{orderData.tax.toFixed(2)}</span>
            </div>
            <div className="receipt-divider">================================</div>
            <div className="total-row grand">
              <span>GRAND TOTAL:</span>
              <span>₹{orderData.grandTotal.toFixed(2)}</span>
            </div>
            <div className="receipt-divider">================================</div>
          </div>

          <div className="receipt-footer">
            <p>Thank you for your visit!</p>
            <p className="tagline">Have a wonderful day ☕</p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="receipt-actions no-print">
          <button className="action-btn print" onClick={handlePrint}>
            <Printer size={16} />
            <span>Print Receipt</span>
          </button>
          <button className="action-btn download" onClick={handleDownloadTxt}>
            <Download size={16} />
            <span>Download TXT</span>
          </button>
          <button className="action-btn new-order" onClick={onNewOrder}>
            <span>Start Next Order</span>
          </button>
        </div>
      </div>

      <style>{`
        .receipt-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1200;
          padding: 20px;
        }

        .receipt-modal {
          width: 100%;
          max-width: 420px;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-lg);
          overflow: hidden;
          max-height: 92vh;
        }

        .modal-top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 18px;
          background: rgba(16, 185, 129, 0.15);
          border-bottom: 1px solid var(--border-color);
        }

        .success-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--success);
          font-size: 0.85rem;
          font-weight: 600;
        }

        .close-receipt {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
        }

        .receipt-paper {
          background: #ffffff;
          color: #1a1a1a;
          padding: 24px 20px;
          font-family: 'Courier New', Courier, monospace;
          font-size: 0.82rem;
          overflow-y: auto;
          line-height: 1.4;
        }

        .receipt-header {
          text-align: center;
        }

        .receipt-logo {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: #1a1a1a;
          color: #ffffff;
          border-radius: 50%;
          margin-bottom: 6px;
        }

        .shop-name {
          font-size: 1.1rem;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .shop-address, .gst-no {
          font-size: 0.72rem;
          color: #555;
        }

        .receipt-divider {
          text-align: center;
          color: #777;
          margin: 6px 0;
          font-weight: 700;
        }

        .receipt-meta {
          display: flex;
          flex-direction: column;
          gap: 2px;
          font-size: 0.78rem;
        }

        .meta-row {
          display: flex;
          justify-content: space-between;
        }

        .receipt-table {
          width: 100%;
          border-collapse: collapse;
          margin: 4px 0;
        }

        .receipt-table th {
          font-size: 0.75rem;
          padding-bottom: 4px;
          border-bottom: 1px dashed #ccc;
        }

        .receipt-table td {
          padding: 4px 0;
        }

        .item-cell {
          text-align: left;
        }

        .amount-cell {
          text-align: right;
          vertical-align: top;
          font-weight: 700;
        }

        .item-main-row {
          font-weight: 600;
        }

        .item-sub-spec {
          font-size: 0.7rem;
          color: #666;
        }

        .receipt-totals {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .total-row {
          display: flex;
          justify-content: space-between;
        }

        .total-row.grand {
          font-size: 1rem;
          font-weight: 800;
        }

        .receipt-footer {
          text-align: center;
          margin-top: 10px;
          font-size: 0.78rem;
        }

        .tagline {
          font-style: italic;
          color: #555;
        }

        .receipt-actions {
          display: flex;
          gap: 8px;
          padding: 14px 18px;
          background: var(--bg-card);
          border-top: 1px solid var(--border-color);
        }

        .action-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 10px 8px;
          border-radius: var(--radius-md);
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          border: none;
          transition: all 0.2s;
        }

        .action-btn.print {
          background: var(--bg-secondary);
          color: var(--text-primary);
          border: 1px solid var(--border-color);
        }

        .action-btn.download {
          background: var(--bg-secondary);
          color: var(--accent-amber);
          border: 1px solid var(--border-color);
        }

        .action-btn.new-order {
          background: linear-gradient(135deg, var(--accent-amber), var(--accent-copper));
          color: #ffffff;
        }

        .action-btn:hover {
          opacity: 0.9;
        }
      `}</style>
    </div>
  );
}
