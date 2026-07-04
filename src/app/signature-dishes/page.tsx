"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Sparkles, Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { getBestsellers } from "@/data/menu";
import { getDishImage } from "@/lib/imageMapper";
import { useCart } from "@/context/CartContext";

export default function SignatureDishesPage() {
  const signatures = getBestsellers();
  const { cartItems, addToCart, updateQuantity } = useCart();

  return (
    <div className="pt-24 md:pt-32 min-h-screen bg-brand-cream/30">
      {/* Page Header */}
      <section className="relative py-20 bg-brand-dark text-white overflow-hidden">
        <div className="absolute inset-0 pattern-bg opacity-10" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Signature Dishes</h1>
            <div className="flex items-center justify-center gap-3">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-brand-gold" />
              <Star className="text-brand-gold" size={24} />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-brand-gold" />
            </div>
            <p className="mt-6 text-brand-cream/70 max-w-2xl mx-auto font-light text-lg">
              The heart of Advaitha Kitchen. These dishes represent our journey, our heritage, and our commitment to pure vegetarian excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Signature List */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 space-y-24">
          {signatures.map((dish, index) => {
            const cartItem = cartItems.find((i) => i.id === dish.id);
            const quantity = cartItem ? cartItem.quantity : 0;
            
            return (
              <motion.div
                key={dish.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 items-center`}
            >
              {/* Product Info */}
              <div className="flex-1 space-y-6">
                <div className="flex items-center gap-4">
                  <span className="inline-block px-4 py-1 bg-brand-maroon/10 text-brand-maroon font-serif italic text-xl rounded-full">
                    No. {index + 1}
                  </span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={14} className="text-brand-gold fill-brand-gold" />
                    ))}
                  </div>
                </div>
                
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-dark leading-tight">
                  {dish.name}
                </h2>
                
                <p className="text-brand-dark/70 text-lg leading-relaxed">
                  {dish.description} Our chefs use a secret blend of 12 hand-roasted spices to ensure every bite is a celebration of authentic flavors. A must-try for anyone seeking the true essence of traditional dining.
                </p>

                <div className="flex flex-wrap gap-4 pt-4">
                  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-brand-gold/10 shadow-sm">
                    <Sparkles size={18} className="text-brand-saffron" />
                    <span className="text-sm font-semibold text-brand-dark/80">Fresh Ingredients</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-brand-gold/10 shadow-sm">
                    <Heart size={18} className="text-brand-maroon" />
                    <span className="text-sm font-semibold text-brand-dark/80">Hand-Crafted</span>
                  </div>
                </div>

                <div className="pt-8 flex flex-col sm:flex-row items-center gap-6">
                  {quantity === 0 ? (
                    <button
                      onClick={() => addToCart({ id: dish.id, name: dish.name, price: dish.price, category: dish.category })}
                      className="btn-gold shadow-lg shadow-brand-gold/20 w-full sm:w-auto flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <ShoppingBag size={18} />
                      Add to Cart
                    </button>
                  ) : (
                    <div className="flex items-center justify-between bg-brand-cream/70 border border-brand-gold/25 rounded-xl p-1.5 w-full sm:w-48 shadow-sm">
                      <button
                        onClick={() => updateQuantity(dish.id, quantity - 1)}
                        className="p-1 hover:bg-brand-gold/15 text-brand-maroon rounded-lg transition-all"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="text-sm font-bold text-brand-dark font-sans">{quantity} in Cart</span>
                      <button
                        onClick={() => updateQuantity(dish.id, quantity + 1)}
                        className="p-1 hover:bg-brand-gold/15 text-brand-maroon rounded-lg transition-all"
                        aria-label="Increase quantity"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Product Visual - Using dynamic client or fallback images */}
              <div className="flex-1 w-full relative">
                <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-white bg-brand-cream">
                   <Image 
                     src={getDishImage(dish.name)} 
                     alt={dish.name} 
                     fill 
                     className="object-cover group-hover:scale-105 transition-transform duration-700" 
                   />
                   <div className="absolute inset-0 bg-brand-maroon/10" />
                </div>
                {/* Decorative floating badge */}
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-gold rounded-full flex flex-col items-center justify-center text-brand-dark shadow-xl rotate-12 z-10 border-4 border-white">
                  <p className="text-[10px] font-bold uppercase tracking-wider">Chef&apos;s</p>
                  <p className="text-lg font-serif font-bold italic">Special</p>
                </div>
              </div>
            </motion.div>
          );
        })}
        </div>
      </section>

      {/* Philosophy Banner */}
      <section className="py-24 bg-brand-maroon relative overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] w-[40%] h-[120%] bg-white/5 blur-3xl rounded-full" />
        <div className="absolute right-[-10%] bottom-[-10%] w-[40%] h-[120%] bg-brand-dark/20 blur-3xl rounded-full" />
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <SectionHeading 
            title="Beyond Just Good Food" 
            subtitle="Our Commitment" 
            center 
            light 
          />
          <p className="text-brand-cream/80 text-lg leading-relaxed italic font-serif">
            &ldquo;We don&apos;t just serve meals; we serve memories. Our signature dishes are the result of years of perfecting the balance between health, taste, and tradition.&rdquo;
          </p>
          <div className="mt-12 flex justify-center gap-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-2 h-2 bg-brand-gold rounded-full" />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
