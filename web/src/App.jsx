import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import CategoryNav from "./components/CategoryNav";
import MenuCard from "./components/MenuCard";
import CustomizeModal from "./components/CustomizeModal";
import CartSidebar from "./components/CartSidebar";
import ReceiptModal from "./components/ReceiptModal";
import OrderHistoryModal from "./components/OrderHistoryModal";
import AnalyticsModal from "./components/AnalyticsModal";
import { MENU_ITEMS, SIZES, MILK_OPTIONS } from "./data/menuData";

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("coffee_theme") || "dark");
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  
  const [cart, setCart] = useState([]);
  const [customizingItem, setCustomizingItem] = useState(null);
  const [activeOrderReceipt, setActiveOrderReceipt] = useState(null);
  
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem("coffee_orders_history");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("coffee_theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("coffee_orders_history", JSON.stringify(orders));
  }, [orders]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const getItemCount = (catId) => {
    if (catId === "all") return MENU_ITEMS.length;
    return MENU_ITEMS.filter((i) => i.category === catId).length;
  };

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleQuickAdd = (item) => {
    const defaultSize = SIZES[0];
    const defaultMilk = MILK_OPTIONS[0];
    const unitPrice = item.price;
    const existingIndex = cart.findIndex(
      (c) => c.itemId === item.id && c.size.id === defaultSize.id && c.milk.id === defaultMilk.id && (!c.addons || c.addons.length === 0)
    );

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += 1;
      updated[existingIndex].totalPrice = updated[existingIndex].quantity * updated[existingIndex].unitPrice;
      setCart(updated);
    } else {
      setCart([
        ...cart,
        {
          id: `${item.id}-${Date.now()}`,
          itemId: item.id,
          name: item.name,
          basePrice: item.price,
          customizable: item.customizable !== false,
          size: defaultSize,
          milk: defaultMilk,
          sweetness: item.customizable === false ? null : "100% (Standard)",
          addons: [],
          unitPrice,
          quantity: 1,
          totalPrice: unitPrice,
          image: item.image,
        },
      ]);
    }
  };

  const handleAddToCart = (customizedCartItem) => {
    setCart((prev) => [...prev, customizedCartItem]);
  };

  const updateQuantity = (cartId, newQty) => {
    if (newQty <= 0) {
      removeItem(cartId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === cartId) {
          return {
            ...item,
            quantity: newQty,
            totalPrice: newQty * item.unitPrice,
          };
        }
        return item;
      })
    );
  };

  const removeItem = (cartId) => {
    setCart((prev) => prev.filter((i) => i.id !== cartId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const handleCheckout = (orderData) => {
    setOrders((prev) => [orderData, ...prev]);
    setActiveOrderReceipt(orderData);
    setCart([]);
  };

  const todayRevenue = orders.reduce((sum, o) => sum + o.grandTotal, 0);
  const todayOrderCount = orders.length;

  return (
    <div className="app-layout">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenHistory={() => setShowHistoryModal(true)}
        onOpenAnalytics={() => setShowAnalyticsModal(true)}
        todayOrderCount={todayOrderCount}
        todayRevenue={todayRevenue}
      />

      <div className="app-main-content">
        <div className="menu-section">
          <CategoryNav
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            getItemCount={getItemCount}
          />

          <div className="menu-grid-container">
            {filteredItems.length === 0 ? (
              <div className="no-menu-items">
                <h3>No beverages found</h3>
                <p>Try searching for another item or clear filters.</p>
              </div>
            ) : (
              <div className="menu-grid">
                {filteredItems.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    onSelect={(item) => setCustomizingItem(item)}
                    onQuickAdd={handleQuickAdd}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        <CartSidebar
          cart={cart}
          updateQuantity={updateQuantity}
          removeItem={removeItem}
          clearCart={clearCart}
          onCheckout={handleCheckout}
        />
      </div>

      {/* Modals */}
      {customizingItem && (
        <CustomizeModal
          item={customizingItem}
          onClose={() => setCustomizingItem(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {activeOrderReceipt && (
        <ReceiptModal
          orderData={activeOrderReceipt}
          onClose={() => setActiveOrderReceipt(null)}
          onNewOrder={() => setActiveOrderReceipt(null)}
        />
      )}

      {showHistoryModal && (
        <OrderHistoryModal
          orders={orders}
          onClose={() => setShowHistoryModal(false)}
          onViewReceipt={(order) => {
            setShowHistoryModal(false);
            setActiveOrderReceipt(order);
          }}
        />
      )}

      {showAnalyticsModal && (
        <AnalyticsModal
          orders={orders}
          onClose={() => setShowAnalyticsModal(false)}
        />
      )}

      <style>{`
        .app-layout {
          display: flex;
          flex-direction: column;
          height: 100vh;
          overflow: hidden;
          background: var(--bg-primary);
        }

        .app-main-content {
          display: flex;
          flex: 1;
          overflow: hidden;
        }

        .menu-section {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .menu-grid-container {
          flex: 1;
          overflow-y: auto;
          padding: 24px;
        }

        .menu-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 20px;
        }

        .no-menu-items {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 300px;
          color: var(--text-secondary);
          text-align: center;
        }

        .no-menu-items h3 {
          font-size: 1.2rem;
          color: var(--text-primary);
          margin-bottom: 6px;
        }
      `}</style>
    </div>
  );
}
