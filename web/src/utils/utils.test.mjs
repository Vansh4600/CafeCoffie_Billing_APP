import test from "node:test";
import assert from "node:assert/strict";
import { calculateDiscount, calculateTotals } from "./pricing.js";
import { formatItemSpecs, buildReceiptText } from "./receipt.js";

test("flat discount is capped at subtotal", () => {
  assert.equal(calculateDiscount(30, { type: "flat", value: 50 }), 30);
  const totals = calculateTotals(30, { type: "flat", value: 50 });
  assert.equal(totals.discount, 30);
  assert.equal(totals.tax, 0);
  assert.equal(totals.grandTotal, 0);
});

test("percent discount works", () => {
  const totals = calculateTotals(200, { type: "percent", value: 10 });
  assert.equal(totals.discount, 20);
  assert.equal(totals.tax, 9);
  assert.equal(totals.grandTotal, 189);
});

test("item specs include add-ons, sweetness and notes", () => {
  const specs = formatItemSpecs({
    size: { name: "Large" },
    milk: { id: "oat", name: "Oat Milk" },
    sweetness: "50% (Half Sweet)",
    addons: [{ name: "Extra Espresso Shot" }],
    note: "Less ice",
  });
  assert.match(specs, /Large/);
  assert.match(specs, /Oat Milk/);
  assert.match(specs, /50% \(Half Sweet\)/);
  assert.match(specs, /Extra Espresso Shot/);
  assert.match(specs, /Note: Less ice/);
});

test("non-customizable bakery item omits drink defaults", () => {
  const item = {
    customizable: false,
    size: { name: "Regular" },
    milk: { id: "whole", name: "Whole Milk" },
    sweetness: "100% (Standard)",
  };
  assert.equal(formatItemSpecs(item), "");
  const text = buildReceiptText({
    orderId: "BD-1",
    date: new Date("2026-12-24T10:00:00Z"),
    customerName: "Guest",
    orderType: "Takeaway",
    paymentMethod: "UPI",
    cart: [{ ...item, quantity: 1, name: "Butter Croissant", totalPrice: 140 }],
    subtotal: 140,
    discount: 0,
    tax: 7,
    grandTotal: 147,
  });
  assert.doesNotMatch(text, /Whole Milk/);
  assert.match(text, /Butter Croissant/);
});
