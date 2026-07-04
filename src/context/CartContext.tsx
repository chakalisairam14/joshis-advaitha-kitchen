"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import * as gtag from "@/lib/gtag";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category: string;
};

type CartContextType = {
  cartItems: CartItem[];
  addToCart: (item: { id: string; name: string; price: number; category: string }) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, q: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load cart from LocalStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("advaitha_cart");
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart items", e);
      }
    }
  }, []);

  // Save cart to LocalStorage on updates
  useEffect(() => {
    localStorage.setItem("advaitha_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const addToCart = (item: { id: string; name: string; price: number; category: string }) => {
    gtag.event({
      action: "add_to_cart",
      category: "ecommerce",
      label: item.name,
      value: item.price
    });
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        showToast(`Increased quantity of ${item.name}`);
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      showToast(`${item.name} added to cart 🍽️`);
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    const item = cartItems.find((i) => i.id === id);
    if (item) {
      gtag.event({
        action: "remove_from_cart",
        category: "ecommerce",
        label: item.name,
        value: item.price
      });
      showToast(`Removed ${item.name} from cart`);
    }
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: string, q: number) => {
    if (q <= 0) {
      removeFromCart(id);
      return;
    }
    const item = cartItems.find((i) => i.id === id);
    if (item) {
      const currentQ = item.quantity;
      if (q > currentQ) {
        gtag.event({
          action: "increase_quantity",
          category: "ecommerce",
          label: item.name,
          value: item.price
        });
      } else if (q < currentQ) {
        gtag.event({
          action: "decrease_quantity",
          category: "ecommerce",
          label: item.name,
          value: item.price
        });
      }
    }
    setCartItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity: q } : i)));
  };

  const clearCart = () => {
    gtag.event({
      action: "clear_cart",
      category: "ecommerce",
      label: "All Items"
    });
    setCartItems([]);
    showToast("Cart cleared");
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        isCartOpen,
        setIsCartOpen,
        toastMessage,
        showToast
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
