export const MENU_CATEGORIES = [
  { id: "all", name: "All Items", icon: "☕" },
  { id: "hot", name: "Hot Coffee", icon: "🔥" },
  { id: "cold", name: "Cold Beverages", icon: "🧊" },
  { id: "tea", name: "Tea & Special", icon: "🍵" },
  { id: "bakery", name: "Bakery & Snacks", icon: "🥐" },
];

export const SIZES = [
  { id: "regular", name: "Regular", extraPrice: 0, label: "12 oz" },
  { id: "large", name: "Large", extraPrice: 40, label: "16 oz (+₹40)" },
  { id: "xlarge", name: "Extra Large", extraPrice: 70, label: "20 oz (+₹70)" },
];

export const MILK_OPTIONS = [
  { id: "whole", name: "Whole Milk", extraPrice: 0 },
  { id: "skim", name: "Skim Milk", extraPrice: 0 },
  { id: "oat", name: "Oat Milk", extraPrice: 35 },
  { id: "almond", name: "Almond Milk", extraPrice: 35 },
  { id: "none", name: "No Milk / Black", extraPrice: 0 },
];

export const SWEETNESS_LEVELS = ["0% (Unsweetened)", "25% (Less Sweet)", "50% (Half Sweet)", "100% (Standard)", "Extra Sweet"];

export const ADDONS = [
  { id: "extra_shot", name: "Extra Espresso Shot", price: 30 },
  { id: "whipped_cream", name: "Whipped Cream", price: 25 },
  { id: "caramel_drizzle", name: "Caramel Drizzle", price: 20 },
  { id: "vanilla_syrup", name: "Vanilla Syrup", price: 20 },
  { id: "hazelnut", name: "Hazelnut Syrup", price: 25 },
];

export const PROMO_CODES = {
  "WELCOME10": { type: "percent", value: 10, description: "10% off for new customers" },
  "COFFEE20": { type: "percent", value: 20, description: "20% special discount" },
  "FLAT50": { type: "flat", value: 50, description: "Flat ₹50 off on orders" },
};

export const MENU_ITEMS = [
  {
    id: "esp-01",
    name: "Classic Espresso Shot",
    category: "hot",
    price: 120,
    rating: 4.9,
    description: "Rich, intense double shot of single-origin Arabica with velvet crema.",
    image: "/images/espresso.jpg",
    badge: "Bestseller",
    customizable: true,
  },
  {
    id: "cap-02",
    name: "Velvet Cappuccino",
    category: "hot",
    price: 180,
    rating: 4.8,
    description: "Equal parts espresso, steamed milk, and dense micro-foam lather.",
    image: "/images/cappuccino.jpg",
    badge: "Popular",
    customizable: true,
  },
  {
    id: "lat-03",
    name: "Iced Caramel Latte",
    category: "cold",
    price: 210,
    rating: 4.9,
    description: "Chilled espresso over creamy milk, ice, and artisanal vanilla bean.",
    image: "/images/iced_latte.jpg",
    badge: "Chef Choice",
    customizable: true,
  },
  {
    id: "mac-04",
    name: "Caramel Macchiato",
    category: "cold",
    price: 230,
    rating: 4.7,
    description: "Freshly steamed milk marked with espresso and buttery caramel drizzle.",
    image: "/images/iced_latte.jpg",
    badge: "Trending",
    customizable: true,
  },
  {
    id: "moc-05",
    name: "Chocolate Mocha Frappe",
    category: "cold",
    price: 250,
    rating: 4.9,
    description: "Blended Dutch cocoa, espresso, crushed ice, whipped cream topping.",
    image: "/images/mocha_frappe.jpg",
    badge: "Must Try",
    customizable: true,
  },
  {
    id: "cro-06",
    name: "Butter Croissant",
    category: "bakery",
    price: 140,
    rating: 4.8,
    description: "Flaky, golden-layered French butter croissant baked fresh daily.",
    image: "/images/croissant.jpg",
    badge: "Fresh Baked",
    customizable: false,
  },
  {
    id: "ame-07",
    name: "Americano Dark Roast",
    category: "hot",
    price: 150,
    rating: 4.6,
    description: "Double shot espresso diluted with hot filtered spring water.",
    image: "/images/espresso.jpg",
    customizable: true,
  },
  {
    id: "mat-08",
    name: "Kyoto Matcha Latte",
    category: "tea",
    price: 220,
    rating: 4.8,
    description: "Premium ceremonial grade Uji matcha whisked with steamed milk.",
    image: "/images/cappuccino.jpg",
    badge: "Healthy",
    customizable: true,
  },
];
