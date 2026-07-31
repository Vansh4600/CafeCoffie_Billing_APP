# ☕ Brew Desk - Coffee POS & Billing Application

A complete, modern **Coffee Billing & POS Application** featuring both a **Modern Web Application** (React + Vite) and a **Python Tkinter Desktop GUI**.

---

## 🌟 Features

### 💻 1. Modern Web POS Application (`/web`)
* **Visual Menu Cards**: Rich food photography, real-time item search, and category filters (Hot Coffee, Cold Beverages, Tea, Bakery & Pastries).
* **Item Customizer**: Options for Size (Regular, Large, XL), Milk choices (Whole, Skim, Oat, Almond), Sweetness level, Extra Add-ons (Espresso shots, Syrups, Whipped cream), and special customer instructions.
* **Smart Cart & Billing**: Real-time tax calculation (5% GST), Promo code discounts (`WELCOME10`, `COFFEE20`, `FLAT50`), Dine-In / Takeaway / Delivery toggles, Customer info input.
* **Multiple Payment Options**: UPI / QR Code, Cash, Credit/Debit Card.
* **Thermal Receipt Generator**: Print-ready thermal receipt view, text file download, and order receipt history.
* **Analytics Dashboard**: Live revenue tracker, total order count, average ticket size, and top-selling beverages graph.
* **Dark / Light Theme Toggle**: Sleek dark coffee-house aesthetic with instant light mode toggle.

### 🐍 2. Python Desktop Application (`/create-a-coffie-app-using-python`)
* Clean Python Tkinter desktop GUI.
* Beverage selection radio buttons, size/milk customization, item cart treeview.
* Automated 5% GST tax calculation and instant receipt text file saving in `receipts/` directory.

---

## 🚀 How to Run

### Run the Modern Web App
```bash
cd web
npm run dev
```
Open your browser at `http://localhost:5173`.

### Run the Python Desktop App
```bash
python create-a-coffie-app-using-python/coffee_app.py
```

---

## 🛠 Tech Stack
* **Frontend**: React, Vite, Lucide Icons, Canvas Confetti, Vanilla CSS (Design Tokens & Glassmorphism).
* **Python Desktop**: Python 3, Tkinter, TTK Widgets.
