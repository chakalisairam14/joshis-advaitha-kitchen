"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, ChevronRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function FloatingCart() {
  const { cartCount, setIsCartOpen, isCartOpen } = useCart();

  if (cartCount === 0 || isCartOpen) return null;

  return (
    <AnimatePresence>
      <div className="contents">
        {/* DESKTOP: Floating Bottom-Right Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          onClick={() => setIsCartOpen(true)}
          className="hidden md:flex fixed bottom-24 right-8 z-[90] items-center gap-3 bg-brand-maroon hover:bg-brand-maroon/95 text-white pl-4 pr-5 py-3.5 rounded-full border border-brand-gold/30 shadow-2xl hover:scale-105 transition-all group"
          aria-label="View shopping cart"
        >
          <div className="relative">
            <ShoppingBag size={20} className="text-brand-gold group-hover:scale-110 transition-transform" />
            <motion.span
              key={cartCount}
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              className="absolute -top-2.5 -right-2.5 bg-brand-gold text-brand-dark text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center border-2 border-brand-maroon"
            >
              {cartCount}
            </motion.span>
          </div>
          <div className="h-4 w-px bg-white/20" />
          <span className="text-sm font-bold tracking-wider uppercase">
            View Cart
          </span>
        </motion.button>

        {/* MOBILE: Sticky Bottom Bar (Above MobileActionBar bottom-14) */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 25 }}
          className="md:hidden fixed bottom-[56px] left-0 right-0 z-[80] bg-brand-maroon text-brand-cream border-t border-brand-gold/30 shadow-[0_-8px_24px_rgba(0,0,0,0.2)] px-4 py-3 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="relative bg-white/10 p-2.5 rounded-xl border border-white/10">
              <ShoppingBag size={18} className="text-brand-gold" />
              <motion.span
                key={cartCount}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 bg-brand-gold text-brand-dark text-[9px] font-extrabold w-4.5 h-4.5 rounded-full flex items-center justify-center"
              >
                {cartCount}
              </motion.span>
            </div>
            <div>
              <p className="text-[10px] text-brand-cream/60 font-bold uppercase tracking-wider">Your Order</p>
              <p className="text-sm font-extrabold text-white">
                {cartCount} {cartCount === 1 ? "item" : "items"}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-brand-gold text-brand-dark hover:bg-brand-gold/90 rounded-lg text-xs font-bold uppercase tracking-widest transition-all shadow-md active:scale-95 animate-pulse"
          >
            View Cart
            <ChevronRight size={14} />
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
