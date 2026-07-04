"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag, MessageSquare, Info } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { menuData } from "@/data/menu";
import * as gtag from "@/lib/gtag";

export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartTotal,
  } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [error, setError] = useState("");
  const formRef = React.useRef<HTMLFormElement>(null);

  // Lock body scroll when cart drawer is active & Reset form details when drawer is closed
  React.useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
      gtag.event({
        action: "open_cart",
        category: "engagement",
        label: "Cart Drawer"
      });
    } else {
      document.body.style.overflow = "";
      // Reset details when cart drawer closes to ensure fresh session
      setName("");
      setPhone("");
      setSpecialInstructions("");
      setError("");
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen]);

  // Get cross-sell suggestions: Beverages/Desserts that are bestsellers and not in the cart
  const suggestions = menuData
    .filter(
      (item) =>
        (item.category === "Tea & Coffee" || item.category === "Cold Beverages" || item.category === "Sweet Desserts") &&
        (item.isBestseller || item.name.toLowerCase().includes("bellam tea") || item.name.toLowerCase().includes("coffee") || item.name.toLowerCase().includes("jamun")) &&
        !cartItems.some((cartItem) => cartItem.id === item.id)
    )
    .slice(0, 3);

  const { addToCart } = useCart();

  const handleCheckout = (e: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name");
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (!/^[a-zA-Z\s]+$/.test(name.trim())) {
      setError("Name can only contain letters and spaces");
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (!phone.trim()) {
      setError("Please enter your phone number");
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (!/^\d+$/.test(phone.trim())) {
      setError("Phone number can only contain numbers");
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (phone.trim().length < 10 || phone.trim().length > 12) {
      setError("Please enter a valid 10 to 12 digit phone number");
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setError("");

    // Generate advanced formatted WhatsApp checkout message
    const orderId = `AK${Math.floor(1000 + Math.random() * 9000)}`;

    // Track WhatsApp checkout click event
    gtag.event({
      action: "click_whatsapp_checkout",
      category: "conversion",
      label: `OrderID: ${orderId}`,
      value: cartItems.reduce((acc, item) => acc + item.quantity, 0)
    });

    const itemsList = cartItems
      .map((item, idx) => `${idx + 1}. *${item.name}* (x${item.quantity})`)
      .join("\n");

    const message = `Hi Joshi's Advaitha Kitchen,

Order ID: ${orderId}

I would like to enquire about the following items:

${itemsList}

Estimated Total: ₹${cartTotal}

Customer Name: ${name}
Phone Number: ${phone}
${specialInstructions.trim() ? `\nSpecial Instructions:\n${specialInstructions.trim()}\n` : ""}
Please confirm item availability and preparation time.

Thank you.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/917893952920?text=${encodedMessage}`;
    
    // Open WhatsApp with robust fallback
    try {
      const newWindow = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      if (!newWindow || newWindow.closed || typeof newWindow.closed === "undefined") {
        window.location.href = whatsappUrl;
      }
    } catch {
      window.location.href = whatsappUrl;
    }

    // Reset checkout form details and clear the cart items
    setName("");
    setPhone("");
    setSpecialInstructions("");
    clearCart();
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-brand-dark/60 backdrop-blur-sm z-[100]"
          />

          {/* Drawer content */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-brand-cream border-l border-brand-gold/20 shadow-2xl z-[101] flex flex-col h-full"
            data-lenis-prevent
          >
            {/* Header */}
            <div className="p-5 border-b border-brand-gold/15 bg-brand-maroon text-brand-cream flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-brand-gold" size={24} />
                <div>
                  <h2 className="font-serif text-2xl font-bold tracking-wide">Your Order Cart</h2>
                  <p className="text-xs text-brand-cream/70 font-sans">Joshi&apos;s Advaitha Kitchen</p>
                </div>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full hover:bg-white/10 text-brand-cream transition-colors"
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content area */}
            <div className="flex-1 overflow-y-auto px-5 py-6 space-y-8 scrollbar-thin" data-lenis-prevent>
              {cartItems.length === 0 ? (
                /* Empty state */
                <div className="h-[60%] flex flex-col items-center justify-center text-center px-4 space-y-6">
                  <div className="w-24 h-24 bg-brand-gold/10 rounded-full flex items-center justify-center border border-brand-gold/20 animate-float">
                    <span className="text-4xl">🍽️</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-brand-dark">
                    Your delicious order is waiting
                  </h3>
                  <p className="text-sm text-brand-dark/60 max-w-xs leading-relaxed">
                    Explore our menu and add authentic pure vegetarian delicacies to your cart.
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="btn-gold shadow-lg shadow-brand-gold/15 font-sans px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all"
                  >
                    Explore Menu
                  </button>
                </div>
              ) : (
                <>
                  {/* Items List */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-widest text-brand-maroon/65">
                        Selected Items ({cartItems.length})
                      </span>
                      <button
                        onClick={clearCart}
                        className="text-xs font-semibold text-brand-maroon hover:text-red-700 transition-colors flex items-center gap-1"
                      >
                        <Trash2 size={12} /> Clear Cart
                      </button>
                    </div>

                    <div className="space-y-3">
                      {cartItems.map((item) => (
                        <motion.div
                          key={item.id}
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          className="flex p-3.5 bg-white rounded-xl border border-brand-gold/10 shadow-sm relative overflow-hidden"
                        >
                          {/* Info */}
                          <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <div>
                              <h4 className="font-sans font-bold text-sm text-brand-dark truncate pr-6 uppercase tracking-tight">
                                {item.name}
                              </h4>
                              <p className="text-xs text-brand-dark/45 font-medium">{item.category}</p>
                            </div>
                            <div className="flex items-center justify-between mt-1">
                              <div className="text-[11px] font-bold text-brand-dark/40 uppercase tracking-wider">Quantity</div>
                              
                              {/* Quantity Adjuster */}
                              <div className="flex items-center border border-brand-gold/20 rounded-lg overflow-hidden bg-brand-cream/40">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="px-2 py-1 hover:bg-brand-gold/10 text-brand-maroon transition-colors"
                                >
                                  <Minus size={12} />
                                </button>
                                <span className="px-2.5 text-xs font-bold text-brand-dark min-w-[20px] text-center">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="px-2 py-1 hover:bg-brand-gold/10 text-brand-maroon transition-colors"
                                >
                                  <Plus size={12} />
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Delete shortcut */}
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="absolute top-2 right-2 p-1 text-brand-dark/30 hover:text-red-600 transition-colors"
                            aria-label="Remove item"
                          >
                            <X size={14} />
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Checkout Details Form */}
                  <form ref={formRef} onSubmit={handleCheckout} className="pt-4 border-t border-brand-gold/15 space-y-4" autoComplete="off">
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-maroon/65 block mb-1">
                      Customer Inquiry Details
                    </span>

                    <div className="grid grid-cols-1 gap-3">
                      <div>
                        <label htmlFor="checkout-name" className="block text-[11px] font-bold text-brand-dark/60 uppercase tracking-wider mb-1">
                          Full Name *
                        </label>
                        <input
                          id="checkout-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => {
                            const val = e.target.value;
                            setName(val.replace(/[^a-zA-Z\s]/g, ""));
                          }}
                          placeholder="Your name"
                          autoComplete="new-password"
                          className="w-full px-4 py-2.5 rounded-lg border border-brand-gold/25 focus:border-brand-maroon focus:ring-1 focus:ring-brand-maroon outline-none transition-all text-sm bg-white text-brand-dark font-medium"
                        />
                      </div>

                      <div>
                        <label htmlFor="checkout-phone" className="block text-[11px] font-bold text-brand-dark/60 uppercase tracking-wider mb-1">
                          Phone Number *
                        </label>
                        <input
                          id="checkout-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => {
                            const val = e.target.value;
                            setPhone(val.replace(/[^0-9]/g, ""));
                          }}
                          placeholder="Your active mobile number"
                          autoComplete="new-password"
                          className="w-full px-4 py-2.5 rounded-lg border border-brand-gold/25 focus:border-brand-maroon focus:ring-1 focus:ring-brand-maroon outline-none transition-all text-sm bg-white text-brand-dark font-medium"
                        />
                      </div>

                      <div>
                        <label htmlFor="checkout-notes" className="block text-[11px] font-bold text-brand-dark/60 uppercase tracking-wider mb-1">
                          Special Instructions (Optional)
                        </label>
                        <textarea
                          id="checkout-notes"
                          rows={2}
                          value={specialInstructions}
                          onChange={(e) => setSpecialInstructions(e.target.value)}
                          placeholder="e.g. Make it spicy, no onions, counter handover time..."
                          className="w-full px-4 py-2.5 rounded-lg border border-brand-gold/25 focus:border-brand-maroon focus:ring-1 focus:ring-brand-maroon outline-none transition-all text-sm bg-white text-brand-dark font-medium resize-none"
                        />
                      </div>
                    </div>
                  </form>

                  {/* Suggested Add-ons */}
                  {suggestions.length > 0 && (
                    <div className="pt-2 border-t border-brand-gold/10 space-y-3">
                      <span className="text-xs font-bold uppercase tracking-widest text-brand-maroon/65 block">
                        You May Also Like
                      </span>
                      <div className="grid grid-cols-1 gap-2">
                        {suggestions.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between p-2.5 bg-brand-cream/40 rounded-xl border border-brand-gold/5"
                          >
                            <div className="flex items-center min-w-0">
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-brand-dark truncate uppercase tracking-tight">
                                  {item.name}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, category: item.category })}
                              className="px-3 py-1 bg-white hover:bg-brand-maroon hover:text-white text-brand-maroon border border-brand-maroon/20 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
                            >
                              Add +
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-5 border-t border-brand-gold/15 bg-white shadow-[0_-8px_30px_rgb(0,0,0,0.04)] space-y-4">
                {error && (
                  <div className="p-3 bg-red-50 text-red-700 text-xs font-semibold rounded-lg border border-red-100">
                    {error}
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-brand-dark/60 uppercase tracking-wider">Total Items</span>
                  <span className="text-xl font-extrabold text-brand-maroon">{cartItems.reduce((acc, item) => acc + item.quantity, 0)}</span>
                </div>

                {/* Availability Notice inside drawer */}
                <div className="p-3 bg-brand-cream/80 border border-brand-gold/20 rounded-xl flex items-start gap-2.5">
                  <Info className="text-brand-maroon shrink-0 mt-0.5" size={14} />
                  <p className="text-[10px] text-brand-dark/80 leading-normal">
                    Menu items are subject to daily availability. Please confirm at the counter availability or through WhatsApp before placing your order.
                  </p>
                </div>
                
                <button
                  onClick={handleCheckout}
                  className="w-full py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold uppercase tracking-widest text-sm transition-all shadow-lg shadow-green-600/15 flex items-center justify-center gap-2 hover:scale-[1.01]"
                >
                  <MessageSquare size={16} className="fill-white" />
                  Order on WhatsApp
                </button>
                <p className="text-[10px] text-center text-brand-dark/45 font-medium">
                  Clicking will open WhatsApp to send your structured order to our kitchen.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
