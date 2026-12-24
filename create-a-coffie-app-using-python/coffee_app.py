import datetime as dt
import tkinter as tk
from pathlib import Path
from tkinter import messagebox
from tkinter import ttk

MENU = [
    {"name": "Espresso", "price": 120},
    {"name": "Americano", "price": 150},
    {"name": "Cappuccino", "price": 180},
    {"name": "Cafe Latte", "price": 190},
    {"name": "Caramel Macchiato", "price": 220},
    {"name": "Iced Mocha Frappe", "price": 240},
]

SIZE_PRICES = {
    "Regular": 0,
    "Large": 40,
    "Extra Large": 70,
}

MILK_PRICES = {
    "Whole milk": 0,
    "Skim milk": 0,
    "Oat milk": 35,
    "Almond milk": 35,
    "No milk": 0,
}

TAX_RATE = 0.05  # 5% Tax Rate


class CoffeeApp(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title("Brew Desk Coffee - Billing App")
        self.geometry("980x660")
        self.minsize(860, 560)

        self.cart = []
        self.selected_drink = tk.StringVar(value=MENU[0]["name"])
        self.size = tk.StringVar(value="Regular")
        self.milk = tk.StringVar(value="Whole milk")
        self.quantity = tk.IntVar(value=1)
        self.customer_name = tk.StringVar()
        self.pickup_time = tk.StringVar(value="ASAP")
        self.status = tk.StringVar(value="Select a beverage to customize your order.")

        self._configure_style()
        self._build_layout()
        self._refresh_cart()

    def _configure_style(self):
        self.configure(bg="#1a1412")
        style = ttk.Style(self)
        style.theme_use("clam")
        
        style.configure("TFrame", background="#1a1412")
        style.configure("Panel.TFrame", background="#261e19", relief="flat")
        style.configure("TLabel", background="#1a1412", foreground="#f3ebd9", font=("Segoe UI", 10))
        style.configure("Title.TLabel", font=("Segoe UI Semibold", 24), foreground="#f59e0b")
        style.configure("Subtitle.TLabel", font=("Segoe UI", 10), foreground="#a39688")
        style.configure("PanelTitle.TLabel", background="#261e19", font=("Segoe UI Semibold", 14), foreground="#f59e0b")
        style.configure("PanelText.TLabel", background="#261e19", foreground="#d4c7b8", font=("Segoe UI", 10))
        style.configure("Coffee.TButton", font=("Segoe UI Semibold", 10), padding=(12, 8))
        style.configure("Coffee.TRadiobutton", background="#261e19", foreground="#f3ebd9", font=("Segoe UI Semibold", 10), padding=(8, 6))
        style.configure("Accent.TButton", font=("Segoe UI Semibold", 10), padding=(14, 9), background="#d97706", foreground="#ffffff")
        style.map("Accent.TButton", background=[("active", "#b45309")])
        style.configure("Danger.TButton", font=("Segoe UI Semibold", 10), padding=(10, 7), background="#ef4444", foreground="#ffffff")
        style.map("Danger.TButton", background=[("active", "#dc2626")])
        style.configure("Treeview", rowheight=32, font=("Segoe UI", 10), background="#1f1814", fieldbackground="#1f1814", foreground="#f3ebd9")
        style.configure("Treeview.Heading", font=("Segoe UI Semibold", 10), background="#332922", foreground="#f59e0b")

    def _build_layout(self):
        container = ttk.Frame(self, padding=24)
        container.pack(fill="both", expand=True)

        header = ttk.Frame(container)
        header.pack(fill="x", pady=(0, 18))
        ttk.Label(header, text="☕ Brew Desk POS & Billing App", style="Title.TLabel").pack(anchor="w")
        ttk.Label(header, text="Fast, automated coffee billing and receipt generation", style="Subtitle.TLabel").pack(anchor="w")

        body = ttk.Frame(container)
        body.pack(fill="both", expand=True)
        body.columnconfigure(0, weight=3)
        body.columnconfigure(1, weight=2)
        body.rowconfigure(0, weight=1)

        left = ttk.Frame(body, style="Panel.TFrame", padding=18)
        left.grid(row=0, column=0, sticky="nsew", padx=(0, 14))
        right = ttk.Frame(body, style="Panel.TFrame", padding=18)
        right.grid(row=0, column=1, sticky="nsew")

        self._build_order_panel(left)
        self._build_cart_panel(right)

        footer = ttk.Label(container, textvariable=self.status, style="Subtitle.TLabel")
        footer.pack(fill="x", pady=(14, 0))

    def _build_order_panel(self, parent):
        ttk.Label(parent, text="Beverage Menu", style="PanelTitle.TLabel").pack(anchor="w", pady=(0, 10))

        menu_grid = ttk.Frame(parent, style="Panel.TFrame")
        menu_grid.pack(fill="x")
        for index, drink in enumerate(MENU):
            button = ttk.Radiobutton(
                menu_grid,
                text=f"{drink['name']}  (Rs. {drink['price']})",
                value=drink["name"],
                variable=self.selected_drink,
                style="Coffee.TRadiobutton",
            )
            button.grid(row=index // 2, column=index % 2, sticky="ew", padx=5, pady=5)
        menu_grid.columnconfigure(0, weight=1)
        menu_grid.columnconfigure(1, weight=1)

        options = ttk.Frame(parent, style="Panel.TFrame")
        options.pack(fill="x", pady=(20, 0))
        options.columnconfigure(0, weight=1)
        options.columnconfigure(1, weight=1)

        ttk.Label(options, text="Size Choice", style="PanelText.TLabel").grid(row=0, column=0, sticky="w")
        ttk.Combobox(options, textvariable=self.size, values=list(SIZE_PRICES), state="readonly").grid(
            row=1, column=0, sticky="ew", padx=(0, 10), pady=(4, 12)
        )

        ttk.Label(options, text="Milk Customization", style="PanelText.TLabel").grid(row=0, column=1, sticky="w")
        ttk.Combobox(options, textvariable=self.milk, values=list(MILK_PRICES), state="readonly").grid(
            row=1, column=1, sticky="ew", padx=(10, 0), pady=(4, 12)
        )

        ttk.Label(options, text="Quantity", style="PanelText.TLabel").grid(row=2, column=0, sticky="w")
        ttk.Spinbox(options, from_=1, to=50, textvariable=self.quantity, width=8).grid(
            row=3, column=0, sticky="w", pady=(4, 12)
        )

        ttk.Label(options, text="Pickup Time", style="PanelText.TLabel").grid(row=2, column=1, sticky="w")
        ttk.Combobox(
            options,
            textvariable=self.pickup_time,
            values=["ASAP", "10 minutes", "20 minutes", "30 minutes"],
            state="readonly",
        ).grid(row=3, column=1, sticky="ew", padx=(10, 0), pady=(4, 12))

        ttk.Label(options, text="Customer Name", style="PanelText.TLabel").grid(row=4, column=0, sticky="w")
        ttk.Entry(options, textvariable=self.customer_name).grid(row=5, column=0, columnspan=2, sticky="ew", pady=(4, 4))

        controls = ttk.Frame(parent, style="Panel.TFrame")
        controls.pack(fill="x", pady=(18, 0))
        ttk.Button(controls, text="➕ Add to Cart", command=self.add_to_cart, style="Accent.TButton").pack(side="left")
        ttk.Button(controls, text="🔄 Reset Choices", command=self.reset_choices, style="Coffee.TButton").pack(side="left", padx=10)

    def _build_cart_panel(self, parent):
        ttk.Label(parent, text="Current Order Summary", style="PanelTitle.TLabel").pack(anchor="w", pady=(0, 10))

        columns = ("item", "qty", "total")
        self.cart_table = ttk.Treeview(parent, columns=columns, show="headings", height=9)
        self.cart_table.heading("item", text="Item Details")
        self.cart_table.heading("qty", text="Qty")
        self.cart_table.heading("total", text="Total")
        self.cart_table.column("item", width=220)
        self.cart_table.column("qty", width=50, anchor="center")
        self.cart_table.column("total", width=90, anchor="e")
        self.cart_table.pack(fill="both", expand=True)

        totals = ttk.Frame(parent, style="Panel.TFrame")
        totals.pack(fill="x", pady=(16, 0))

        self.subtotal_label = ttk.Label(totals, text="", style="PanelText.TLabel")
        self.tax_label = ttk.Label(totals, text="", style="PanelText.TLabel")
        self.total_label = ttk.Label(totals, text="", style="PanelTitle.TLabel")
        self.subtotal_label.pack(anchor="e")
        self.tax_label.pack(anchor="e")
        self.total_label.pack(anchor="e", pady=(4, 0))

        actions = ttk.Frame(parent, style="Panel.TFrame")
        actions.pack(fill="x", pady=(16, 0))
        ttk.Button(actions, text="🗑️ Remove Selected Item", command=self.remove_selected, style="Coffee.TButton").pack(fill="x", pady=(0, 8))
        ttk.Button(actions, text="💾 Save Receipt", command=self.save_receipt, style="Accent.TButton").pack(fill="x", pady=(0, 8))
        ttk.Button(actions, text="✨ Clear / New Order", command=self.clear_cart, style="Danger.TButton").pack(fill="x")

    def add_to_cart(self):
        try:
            quantity = int(self.quantity.get())
        except tk.TclError:
            quantity = 0

        if quantity < 1:
            messagebox.showerror("Invalid Quantity", "Quantity must be at least 1.")
            return

        drink = next((item for item in MENU if item["name"] == self.selected_drink.get()), MENU[0])
        unit_price = drink["price"] + SIZE_PRICES.get(self.size.get(), 0) + MILK_PRICES.get(self.milk.get(), 0)
        line_item = {
            "drink": drink["name"],
            "size": self.size.get(),
            "milk": self.milk.get(),
            "quantity": quantity,
            "unit_price": unit_price,
        }
        self.cart.append(line_item)
        self.status.set(f"Added {quantity}x {drink['name']} ({self.size.get()}) to your order.")
        self._refresh_cart()

    def remove_selected(self):
        selected = self.cart_table.selection()
        if not selected:
            self.status.set("Please select an item from the cart to remove.")
            return
        index = int(selected[0])
        removed = self.cart.pop(index)
        self.status.set(f"Removed {removed['drink']} from the order.")
        self._refresh_cart()

    def clear_cart(self):
        self.cart.clear()
        self.status.set("Started a fresh order.")
        self._refresh_cart()

    def reset_choices(self):
        self.selected_drink.set(MENU[0]["name"])
        self.size.set("Regular")
        self.milk.set("Whole milk")
        self.quantity.set(1)
        self.pickup_time.set("ASAP")
        self.status.set("Selections reset to default.")

    def save_receipt(self):
        if not self.cart:
            messagebox.showinfo("Empty Order", "Please add at least one item before saving a receipt.")
            return

        receipts_dir = Path(__file__).with_name("receipts")
        receipts_dir.mkdir(exist_ok=True)
        timestamp = dt.datetime.now().strftime("%Y%m%d-%H%M%S-%f")
        receipt_path = receipts_dir / f"receipt-{timestamp}.txt"
        counter = 1
        while receipt_path.exists():
            receipt_path = receipts_dir / f"receipt-{timestamp}-{counter}.txt"
            counter += 1
        receipt_path.write_text(self._receipt_text(), encoding="utf-8")
        self.status.set(f"Receipt saved to receipts/{receipt_path.name}.")
        messagebox.showinfo("Receipt Saved", f"Receipt saved successfully:\n{receipt_path}")

    def _refresh_cart(self):
        self.cart_table.delete(*self.cart_table.get_children())
        for index, item in enumerate(self.cart):
            self.cart_table.insert(
                "",
                "end",
                iid=str(index),
                values=(
                    f"{item['size']} {item['drink']} ({item['milk']})",
                    item["quantity"],
                    self._money(item["quantity"] * item["unit_price"]),
                ),
            )

        subtotal = self._subtotal()
        tax = round(subtotal * TAX_RATE, 2)
        total = subtotal + tax
        self.subtotal_label.config(text=f"Subtotal: {self._money(subtotal)}")
        self.tax_label.config(text=f"GST Tax (5%): {self._money(tax)}")
        self.total_label.config(text=f"Total: {self._money(total)}")

    def _receipt_text(self):
        name = self.customer_name.get().strip() or "Guest Customer"
        lines = [
            "========================================",
            "           BREW DESK COFFEE             ",
            "========================================",
            f"Customer: {name}",
            f"Pickup: {self.pickup_time.get()}",
            f"Date: {dt.datetime.now():%d %b %Y, %I:%M %p}",
            "----------------------------------------",
            "ITEM                                TOTAL",
            "----------------------------------------",
        ]
        for item in self.cart:
            line_total = item["quantity"] * item["unit_price"]
            desc = f"{item['quantity']}x {item['size']} {item['drink']}"
            lines.append(f"{desc:<28} {self._money(line_total):>10}")
            if item['milk'] != "No milk":
                lines.append(f"   └ Milk: {item['milk']}")

        subtotal = self._subtotal()
        tax = round(subtotal * TAX_RATE, 2)
        lines.extend(
            [
                "----------------------------------------",
                f"Subtotal: {self._money(subtotal):>30}",
                f"GST Tax (5%): {self._money(tax):>26}",
                "========================================",
                f"GRAND TOTAL: {self._money(subtotal + tax):>27}",
                "========================================",
                "       Thank you for your visit!        ",
                "========================================",
            ]
        )
        return "\n".join(lines)

    def _subtotal(self):
        return sum(item["quantity"] * item["unit_price"] for item in self.cart)

    @staticmethod
    def _money(amount):
        return f"Rs. {amount:,.2f}"


if __name__ == "__main__":
    app = CoffeeApp()
    app.mainloop()

