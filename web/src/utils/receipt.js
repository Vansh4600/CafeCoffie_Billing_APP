export function formatItemSpecs(item) {
  if (item.customizable === false) return "";
  const parts = [];
  if (item.size?.name) parts.push(item.size.name);
  if (item.milk && item.milk.id !== "none" && item.milk.name) parts.push(item.milk.name);
  if (item.sweetness) parts.push(item.sweetness);
  if (item.addons && item.addons.length > 0) {
    parts.push(...item.addons.map((a) => `+ ${a.name}`));
  }
  if (item.note && item.note.trim()) parts.push(`Note: ${item.note.trim()}`);
  return parts.join(" • ");
}

export function buildReceiptText(orderData) {
  const itemLines = orderData.cart
    .map((item) => {
      const base = `${item.quantity.toString().padEnd(3)} ${item.name.slice(0, 24).padEnd(25)} ₹${item.totalPrice}`;
      const specs = formatItemSpecs(item);
      return specs ? `${base}\n   └ ${specs}` : base;
    })
    .join("\n");

  return `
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
${itemLines}
----------------------------------------
Subtotal   : ₹${orderData.subtotal.toFixed(2)}
${orderData.discount > 0 ? `Discount   : -₹${orderData.discount.toFixed(2)}\n` : ''}GST Tax(5%): ₹${orderData.tax.toFixed(2)}
========================================
TOTAL PAID : ₹${orderData.grandTotal.toFixed(2)}
========================================
        Thank you for visiting!         
         Have a wonderful day ☕         
`;
}
