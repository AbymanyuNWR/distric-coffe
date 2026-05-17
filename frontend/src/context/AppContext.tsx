"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface CartItem {
  product_id: number;
  product_name: string;
  image: string;
  variant_id: number | null;
  variant_name: string | null;
  sugar_level: string;
  ice_level: string;
  quantity: number;
  price: number;
  subtotal: number;
  note: string;
  addon_ids: number[];
  addons: Array<{ id: number; name: string; price: number }>;
}

export type ViewType = "home" | "menu" | "quiz" | "checkout" | "success";

interface AppContextType {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "subtotal">) => void;
  removeFromCart: (index: number) => void;
  updateQuantity: (index: number, quantity: number) => void;
  clearCart: () => void;
  promoCode: string;
  promoDiscount: number;
  promoError: string;
  promoSuccess: string;
  applyPromo: (code: string) => Promise<boolean>;
  removePromo: () => void;
  latestOrder: any | null;
  setLatestOrder: (order: any) => void;
  whatsappUrl: string;
  setWhatsappUrl: (url: string) => void;
  apiBaseUrl: string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentView, setViewState] = useState<ViewType>("home");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [promoCode, setPromoCode] = useState<string>("");
  const [promoDiscount, setPromoDiscount] = useState<number>(0);
  const [promoError, setPromoError] = useState<string>("");
  const [promoSuccess, setPromoSuccess] = useState<string>("");
  const [latestOrder, setLatestOrder] = useState<any | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string>("");

  const apiBaseUrl = "http://127.0.0.1:3030/api"; // Laravel local server URL

  // Smooth scroll to top on view changes
  const setView = (view: ViewType) => {
    setViewState(view);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Load cart from LocalStorage on mount
  useEffect(() => {
    const cached = localStorage.getItem("dc_cart");
    if (cached) {
      try {
        setCart(JSON.parse(cached));
      } catch (e) {
        console.error("Failed to parse cached cart", e);
      }
    }
  }, []);

  // Save cart to LocalStorage
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem("dc_cart", JSON.stringify(newCart));
  };

  const addToCart = (item: Omit<CartItem, "subtotal">) => {
    const subtotal = (item.price + item.addons.reduce((acc, a) => acc + a.price, 0)) * item.quantity;
    const newItem: CartItem = { ...item, subtotal };

    // Check duplicate with EXACT same options (product, variant, sugar, ice, addons)
    const duplicateIndex = cart.findIndex((c) => {
      return (
        c.product_id === newItem.product_id &&
        c.variant_id === newItem.variant_id &&
        c.sugar_level === newItem.sugar_level &&
        c.ice_level === newItem.ice_level &&
        c.note === newItem.note &&
        JSON.stringify(c.addon_ids.sort()) === JSON.stringify(newItem.addon_ids.sort())
      );
    });

    if (duplicateIndex > -1) {
      const updated = [...cart];
      updated[duplicateIndex].quantity += newItem.quantity;
      updated[duplicateIndex].subtotal = 
        (updated[duplicateIndex].price + updated[duplicateIndex].addons.reduce((acc, a) => acc + a.price, 0)) * 
        updated[duplicateIndex].quantity;
      saveCart(updated);
    } else {
      saveCart([...cart, newItem]);
    }
  };

  const removeFromCart = (index: number) => {
    const updated = cart.filter((_, i) => i !== index);
    saveCart(updated);
  };

  const updateQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(index);
      return;
    }
    const updated = [...cart];
    updated[index].quantity = quantity;
    updated[index].subtotal = 
      (updated[index].price + updated[index].addons.reduce((acc, a) => acc + a.price, 0)) * quantity;
    saveCart(updated);
  };

  const clearCart = () => {
    saveCart([]);
    removePromo();
  };

  const applyPromo = async (code: string): Promise<boolean> => {
    if (!code) return false;
    setPromoError("");
    setPromoSuccess("");

    const cartSubtotal = cart.reduce((acc, c) => acc + c.subtotal, 0);

    try {
      const res = await fetch(`${apiBaseUrl}/promos/validate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, subtotal: cartSubtotal }),
      });

      const data = await res.json();

      if (data.success && data.is_valid) {
        setPromoCode(code.toUpperCase());
        setPromoDiscount(parseFloat(data.discount));
        setPromoSuccess(data.message || "Kode promo terpasang!");
        return true;
      } else {
        setPromoError(data.message || "Kode promo tidak valid.");
        return false;
      }
    } catch (e) {
      setPromoError("Gagal memvalidasi promo. Periksa koneksi internet.");
      return false;
    }
  };

  const removePromo = () => {
    setPromoCode("");
    setPromoDiscount(0);
    setPromoError("");
    setPromoSuccess("");
  };

  return (
    <AppContext.Provider
      value={{
        currentView,
        setView,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        promoCode,
        promoDiscount,
        promoError,
        promoSuccess,
        applyPromo,
        removePromo,
        latestOrder,
        setLatestOrder,
        whatsappUrl,
        setWhatsappUrl,
        apiBaseUrl,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
