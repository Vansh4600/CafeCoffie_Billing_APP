export function calculateDiscount(subtotal, promo) {
  const safeSubtotal = Math.max(0, Number(subtotal) || 0);
  if (!promo) return 0;
  let discount = 0;
  if (promo.type === "percent") {
    discount = (safeSubtotal * promo.value) / 100;
  } else if (promo.type === "flat") {
    discount = promo.value;
  }
  return Math.max(0, Math.min(safeSubtotal, discount));
}

export function calculateTotals(subtotal, promo) {
  const safeSubtotal = Math.max(0, Number(subtotal) || 0);
  const discount = calculateDiscount(safeSubtotal, promo);
  const taxableAmount = Math.max(0, safeSubtotal - discount);
  const tax = taxableAmount * 0.05;
  return {
    subtotal: safeSubtotal,
    discount,
    tax,
    grandTotal: taxableAmount + tax,
  };
}
