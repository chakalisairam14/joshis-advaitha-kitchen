"use client";

import React, { useState, useEffect, useMemo, Suspense, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, Info, X, Minus, Plus, ShoppingBag } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { menuData, menuCategories, MenuCategory } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import { getFoodBadges } from "@/lib/badgeHelper";
import { cn } from "@/lib/utils";
import * as gtag from "@/lib/gtag";

function MenuContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { cartItems, addToCart, updateQuantity } = useCart();
  
  const initialCategory = (searchParams.get("category") as MenuCategory) || menuCategories[0];
  const [activeCategory, setActiveCategory] = useState<MenuCategory>(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const isManualScrollingRef = useRef(false);

  // Group items by category and filter by search query
  const filteredDataByCategory = useMemo(() => {
    const result = {} as Record<MenuCategory, typeof menuData>;
    
    menuCategories.forEach(category => {
      const items = menuData.filter(item => {
        const matchesCategory = item.category === category;
        const matchesSearch = searchQuery 
          ? (item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
             item.description.toLowerCase().includes(searchQuery.toLowerCase()))
          : true;
        return matchesCategory && matchesSearch;
      });
      result[category] = items;
    });
    
    return result;
  }, [searchQuery]);

  // Which categories actually have visible items
  const visibleCategories = useMemo(() => {
    return menuCategories.filter(category => filteredDataByCategory[category].length > 0);
  }, [filteredDataByCategory]);

  // Debounced search query tracker for GA4
  useEffect(() => {
    if (!searchQuery.trim()) return;
    const timer = setTimeout(() => {
      gtag.event({
        action: "menu_search",
        category: "engagement",
        label: searchQuery.trim()
      });
    }, 1500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Update active category when URL changes, but only if we are not manually scrolling
  useEffect(() => {
    const categoryFromUrl = searchParams.get("category") as MenuCategory;
    if (categoryFromUrl && menuCategories.includes(categoryFromUrl) && !isManualScrollingRef.current) {
      setActiveCategory(categoryFromUrl);
      
      // Scroll to it
      const id = `category-${categoryFromUrl.replace(/\s+/g, "-").toLowerCase()}`;
      const el = document.getElementById(id);
      if (el) {
        const yOffset = -140; 
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  }, [searchParams]);

  // Click tab handler
  const handleTabClick = (category: MenuCategory) => {
    gtag.event({
      action: "click_category_tab",
      category: "engagement",
      label: category
    });
    setActiveCategory(category);
    isManualScrollingRef.current = true;
    
    // Update URL
    const params = new URLSearchParams(searchParams);
    params.set("category", category);
    router.push(`/menu?${params.toString()}`, { scroll: false });

    // Scroll to the category element
    const id = `category-${category.replace(/\s+/g, "-").toLowerCase()}`;
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -140; 
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }

    // Release scroll block after smooth animation finishes
    setTimeout(() => {
      isManualScrollingRef.current = false;
    }, 800);
  };

  // Scroll tracking to auto-highlight horizontal active tabs
  useEffect(() => {
    const handleScroll = () => {
      if (isManualScrollingRef.current || searchQuery) return;
      
      const yOffset = 180; // Active threshold offset
      let currentActive: MenuCategory = menuCategories[0];
      
      for (const category of menuCategories) {
        const id = `category-${category.replace(/\s+/g, "-").toLowerCase()}`;
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= yOffset) {
            currentActive = category;
          }
        }
      }
      
      setActiveCategory(currentActive);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [searchQuery]);

  return (
    <div className="pt-24 md:pt-32 min-h-screen bg-brand-warmBg flex flex-col">
      <section className="py-12 md:py-16 pb-0">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="Our Menu"
            subtitle="Authentic Flavors"
            description="Explore our extensive range of pure vegetarian delicacies, from quick highway snacks to elaborate traditional meals."
          />

          {/* Search Bar */}
          <div className="max-w-xl mx-auto mb-10 relative">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/30" size={20} />
              <input
                type="text"
                placeholder="Search for dosa, paneer, meals, tea..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-12 py-4 rounded-full border border-brand-gold/25 focus:border-brand-maroon focus:ring-1 focus:ring-brand-maroon outline-none transition-all shadow-md bg-white text-brand-dark"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-dark/30 hover:text-brand-maroon p-1"
                >
                  <X size={20} />
                </button>
              )}
            </div>
            {searchQuery && (
              <p className="text-center mt-4 text-xs font-bold text-brand-maroon uppercase tracking-widest">
                Showing results matching &quot;{searchQuery}&quot;
              </p>
            )}
          </div>

          {/* Menu Availability Notice */}
          <div className="max-w-xl mx-auto mb-10 p-4 bg-brand-cream border-l-4 border-brand-gold rounded-r-2xl shadow-sm flex items-start gap-3">
            <Info className="text-brand-maroon shrink-0 mt-0.5" size={18} />
            <p className="text-xs text-brand-dark/80 leading-relaxed">
              Menu items are subject to daily availability. Please confirm at the counter availability or through WhatsApp before placing your order.
            </p>
          </div>
        </div>
      </section>

      {/* Sticky Horizontal Navigation Tabs */}
      <div className="sticky top-20 md:top-24 z-40 bg-brand-warmBg/90 backdrop-blur-md border-b border-brand-gold/10 py-4 shadow-md px-4 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto flex items-center gap-2.5 whitespace-nowrap">
          {menuCategories.map((category) => {
            const hasItems = filteredDataByCategory[category].length > 0;
            return (
              <button
                key={category}
                onClick={() => handleTabClick(category)}
                disabled={!hasItems && !!searchQuery}
                className={cn(
                  "px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-300 border flex items-center gap-1.5 cursor-pointer",
                  activeCategory === category
                    ? "bg-brand-maroon text-white border-brand-maroon shadow-lg shadow-brand-maroon/20"
                    : hasItems
                      ? "bg-white text-brand-dark/70 border-brand-gold/20 hover:border-brand-maroon hover:text-brand-maroon"
                      : "bg-white/40 text-brand-dark/30 border-brand-gold/10 cursor-not-allowed opacity-50"
                )}
              >
                <span>{category}</span>
                {hasItems && searchQuery && (
                  <span className={cn(
                    "px-1.5 py-0.5 rounded-full text-[9px] font-sans font-bold",
                    activeCategory === category ? "bg-brand-gold text-brand-dark" : "bg-brand-maroon/10 text-brand-maroon"
                  )}>
                    {filteredDataByCategory[category].length}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Single Scroll Container */}
      <section className="py-16 flex-1">
        <div className="max-w-7xl mx-auto px-4">
          <div className="space-y-20">
            {visibleCategories.map((category) => (
              <section 
                key={category}
                id={`category-${category.replace(/\s+/g, "-").toLowerCase()}`}
                className="scroll-mt-36 md:scroll-mt-40 space-y-8"
              >
                {/* Category Header */}
                <div className="flex items-center gap-4">
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-dark uppercase tracking-wider shrink-0">
                    {category}
                  </h2>
                  <div className="h-px flex-1 bg-gradient-to-r from-brand-gold/40 to-transparent" />
                </div>
                
                {/* Category Dish Cards Grid */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  {filteredDataByCategory[category].map((item) => {
                    const cartItem = cartItems.find((i) => i.id === item.id);
                    const quantity = cartItem ? cartItem.quantity : 0;
                    return (
                      <div 
                        key={item.id} 
                        className="card-warm group flex flex-col h-full bg-white border border-brand-gold/10 hover:border-brand-maroon/20 hover:shadow-2xl transition-all duration-500 rounded-3xl"
                      >
                        <div className="p-6 flex flex-col flex-1 justify-between">
                          <div>
                            <div className="flex justify-between items-start mb-2 gap-4">
                              <h3 className="text-lg md:text-xl font-serif font-bold text-brand-dark group-hover:text-brand-maroon transition-colors uppercase tracking-tight leading-tight">
                                {item.name}
                              </h3>
                            </div>

                            {/* Food Badges */}
                            <div className="flex flex-wrap gap-1.5 mb-3">
                              {getFoodBadges(item).map((badge) => (
                                <span 
                                  key={badge.type} 
                                  className={cn(
                                    "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border shadow-sm",
                                    badge.type === "veg" && "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
                                    badge.type === "spicy" && "bg-rose-500/10 text-rose-600 border-rose-500/20",
                                    badge.type === "bestseller" && "bg-amber-500/10 text-amber-600 border-amber-500/20",
                                    badge.type === "family" && "bg-blue-500/10 text-blue-600 border-blue-500/20",
                                    badge.type === "popular" && "bg-purple-500/10 text-purple-600 border-purple-500/20",
                                    badge.type === "chef" && "bg-brand-maroon/10 text-brand-maroon border-brand-gold/20"
                                  )}
                                >
                                  <span>{badge.emoji}</span>
                                  <span>{badge.label}</span>
                                </span>
                              ))}
                            </div>

                            <p className="text-xs md:text-sm text-brand-dark/60 leading-relaxed mb-6 font-light">
                              {item.description}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-brand-gold/5 flex items-center justify-between gap-4 shrink-0">
                            {quantity === 0 ? (
                              <button
                                onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, category: item.category })}
                                className="w-full py-2.5 bg-brand-maroon hover:bg-brand-maroon/90 text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all active:scale-[0.98] border border-brand-gold/10 shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                              >
                                <ShoppingBag size={14} /> Add to Cart
                              </button>
                            ) : (
                              <div className="w-full flex items-center justify-between bg-brand-cream/60 border border-brand-gold/25 rounded-xl p-1 shadow-inner">
                                <button
                                  onClick={() => updateQuantity(item.id, quantity - 1)}
                                  className="p-2 hover:bg-brand-gold/15 text-brand-maroon rounded-lg transition-all cursor-pointer"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus size={14} />
                                </button>
                                <span className="text-xs font-bold text-brand-dark font-sans">{quantity} in Cart</span>
                                <button
                                  onClick={() => updateQuantity(item.id, quantity + 1)}
                                  className="p-2 hover:bg-brand-gold/15 text-brand-maroon rounded-lg transition-all cursor-pointer"
                                  aria-label="Increase quantity"
                                >
                                  <Plus size={14} />
                                </button>
                              </div>
                            )}
                            <button className="text-brand-gold hover:text-brand-maroon transition-colors shrink-0 p-1" title="Pure Veg Indian Delicacy">
                              <Info size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}

            {visibleCategories.length === 0 && (
              <div className="py-24 text-center bg-white rounded-[40px] border border-brand-gold/10 shadow-sm max-w-lg mx-auto p-8">
                <Search className="text-brand-maroon/30 mx-auto mb-4" size={48} />
                <p className="text-brand-dark font-serif text-xl font-bold mb-2 uppercase tracking-wide">No dishes found</p>
                <p className="text-brand-dark/50 text-sm max-w-xs mx-auto mb-6 leading-relaxed">
                  We couldn&apos;t find any dishes matching &quot;{searchQuery}&quot;. Please try another keyword.
                </p>
                <button 
                  onClick={() => setSearchQuery("")}
                  className="px-8 py-3 bg-brand-maroon hover:bg-brand-dark text-white text-xs font-bold uppercase tracking-widest rounded-full transition-all shadow-md"
                >
                  Clear Search
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Meals Note Section */}
      <section className="py-20 bg-brand-maroon text-white relative overflow-hidden shrink-0">
        <div className="absolute inset-0 pattern-bg opacity-10" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <SectionHeading title="Experience The Full Thali" subtitle="Unlimited Experience" light />
          <p className="text-brand-cream/80 text-lg leading-relaxed mb-8 font-light italic">
            Our traditional vegetarian meals are served with authentic Indian warmth. Experience unlimited refills for our standard meals, ensuring you leave both satisfied and smiling.
          </p>
          <div className="flex flex-wrap justify-center gap-12">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-serif font-bold text-brand-gold">Unlimited</p>
              <p className="text-[10px] uppercase tracking-[0.25em] opacity-60 mt-1">Refills</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-serif font-bold text-brand-gold">Pure Veg</p>
              <p className="text-[10px] uppercase tracking-[0.25em] opacity-60 mt-1">Assurance</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-serif font-bold text-brand-gold">Fresh</p>
              <p className="text-[10px] uppercase tracking-[0.25em] opacity-60 mt-1">Daily Prep</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={
      <div className="pt-32 min-h-screen bg-brand-warmBg flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-brand-gold border-t-brand-maroon rounded-full animate-spin mx-auto mb-4" />
          <p className="text-brand-dark/60 font-serif italic">Loading Traditional Menu...</p>
        </div>
      </div>
    }>
      <MenuContent />
    </Suspense>
  );
}
