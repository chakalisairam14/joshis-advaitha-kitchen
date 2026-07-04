"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  ArrowRight, 
  MapPin, 
  MessageCircle, 
  Leaf, 
  ShieldCheck,
  Music,
  Minus,
  Plus,
  Users,
  Car,
  Utensils,
  Zap,
  Sparkles
} from "lucide-react";
import { getBestsellers } from "@/data/menu";
import { getDishImage } from "@/lib/imageMapper";
import TestimonialsSection from "@/components/TestimonialsSection";
import { useCart } from "@/context/CartContext";

// Motion variants

export default function Home() {
  const bestsellers = getBestsellers().slice(0, 4);
  const { cartItems, addToCart, updateQuantity } = useCart();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <div className="flex flex-col bg-brand-cream">
      {/* 
          1. CINEMATIC HERO SECTION
          Uses Interior1.jpg as the primary background
      */}
      <section className="relative z-10 h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0 z-0">
          <Image
            src="/assets/Interior1.jpg"
            alt="Joshi's Advaitha Kitchen Entrance"
            fill
            className="object-cover scale-110"
            priority
          />
          <div className="warm-overlay" />
          <div className="glow-overlay" />
        </motion.div>

        {/* Floating Particles Simulation */}
        <div className="absolute inset-0 z-10 pointer-events-none">
           {[...Array(6)].map((_, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, y: Math.random() * 500 }}
               animate={{ 
                 opacity: [0.1, 0.4, 0.1], 
                 y: [Math.random() * 100, Math.random() * 800],
                 x: [Math.random() * 100, Math.random() * 50]
               }}
               transition={{ duration: 10 + i * 2, repeat: Infinity, ease: "linear" }}
               className="absolute w-1 h-1 bg-brand-gold rounded-full blur-[1px]"
               style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
             />
           ))}
        </div>

        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            {/* Elegant Branding Header */}
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: 0.3, duration: 1 }}
               className="flex flex-col items-center mb-8"
            >
               <div className="relative w-24 h-24 mb-6 p-4 bg-white/5 backdrop-blur-sm rounded-full border border-brand-gold/30">
                  <Image src="/assets/LOGO1.png" alt="Logo" fill className="object-contain p-2" />
               </div>
               <div className="h-px w-20 bg-gradient-to-r from-transparent via-brand-gold to-transparent mb-4" />
               <span className="text-brand-gold text-xs font-bold tracking-[0.6em] uppercase">
                 Joshi&apos;s Heritage
               </span>
            </motion.div>

            <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-8 leading-[0.9] drop-shadow-2xl">
              Pure Vegetarian <br />
              <span className="italic font-normal text-brand-gold">Spiritual Dining</span>
            </h1>

            <p className="text-base md:text-xl text-brand-cream/80 mb-12 max-w-2xl mx-auto leading-relaxed font-light tracking-wide uppercase">
              A Warm Sanctuary of Traditional Indian Flavors <br className="hidden md:block" /> On The Hyderabad-Mumbai Highway
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link href="/menu" className="btn-royal shadow-2xl">
                Explore The Menu <ArrowRight size={14} className="ml-2 inline-block" />
              </Link>
              <Link href="/reservations" className="btn-outline-gold text-white border-white/30 hover:bg-white/10">
                Book Your Experience
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll down indicator */}
        <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 2 }}
           className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] text-white/40">Scroll to Explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-brand-gold to-transparent" />
        </motion.div>
      </section>

      {/* 
          2. ASYMMETRICAL STORYTELLING SECTION
          Uses Interior2.jpg and interior5.jpg
      */}
      <section className="py-24 md:py-40 relative overflow-hidden bg-brand-cream">
        <div className="absolute inset-0 pattern-traditional opacity-10" />
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Layered Composition */}
            <div className="lg:col-span-6 relative order-2 lg:order-1">
               <motion.div 
                 initial={{ opacity: 0, x: -50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="relative z-10 rounded-sm overflow-hidden shadow-2xl aspect-[4/5] md:aspect-square w-4/5"
               >
                 <Image src="/assets/Interior2.jpg" alt="Ambiance" fill className="object-cover" />
               </motion.div>
               <motion.div 
                 initial={{ opacity: 0, y: 50 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 className="absolute -bottom-10 -right-4 md:right-10 z-20 rounded-sm overflow-hidden shadow-2xl w-3/5 aspect-square border-8 border-brand-cream"
               >
                 <Image src="/assets/interior5.jpg" alt="Premium Seating" fill className="object-cover" />
               </motion.div>
               {/* Decorative motif */}
               <div className="absolute top-1/2 left-[-20%] w-64 h-64 border border-brand-gold/10 rounded-full flex items-center justify-center -z-10 animate-float">
                  <div className="w-48 h-48 border border-brand-gold/5 rounded-full" />
               </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6 space-y-8 order-1 lg:order-2"
            >
              <div className="space-y-4">
                <span className="text-brand-saffron font-bold text-[10px] uppercase tracking-[0.4em] block">Legacy of Taste</span>
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-dark leading-tight">
                  Where Tradition <br /> Meets <span className="text-brand-maroon italic">Peace</span>
                </h2>
                <div className="w-16 h-1 bg-brand-gold" />
              </div>
              
              <div className="space-y-6 text-brand-dark/70 text-lg leading-relaxed">
                <p>
                  At Joshi&apos;s Advaitha Kitchen, we offer more than just a meal; we offer a pilgrimage of flavors. Our recipes are rooted in ancient Satvik traditions, emphasizing purity, health, and soulful satisfaction.
                </p>
                <p>
                  Nestled on NH-65, our restaurant is a serene oasis for weary travelers and families alike. Every corner reflects our commitment to traditional Indian hospitality—warm, welcoming, and refined.
                </p>
              </div>

              {/* NH-65 Traveler Highlight */}
              <div className="bg-brand-maroon/5 border border-brand-gold/20 rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-brand-maroon">
                  <MapPin size={18} className="text-brand-gold" />
                  <span className="font-bold text-xs uppercase tracking-widest">NH-65 Family Haven</span>
                </div>
                <h4 className="text-sm font-bold text-brand-dark">Perfect Stop on the Hyderabad-Mumbai Highway</h4>
                <p className="text-xs text-brand-dark/60 leading-relaxed font-light">
                  Located in Ranjole (near Zaheerabad), we are a premium, pure vegetarian oasis featuring secure parking, neat restrooms, and rapid preparation times for travelers.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 pt-2">
                 <div className="space-y-2">
                    <div className="flex items-center gap-2 text-brand-maroon mb-2">
                       <Leaf size={18} />
                       <span className="font-bold text-xs uppercase tracking-widest">100% Pure Veg</span>
                    </div>
                    <p className="text-xs text-brand-dark/50">Ethically sourced, Satvik preparation methods.</p>
                 </div>
                 <div className="space-y-2">
                    <div className="flex items-center gap-2 text-brand-maroon mb-2">
                       <ShieldCheck size={18} />
                       <span className="font-bold text-xs uppercase tracking-widest">Highest Hygiene</span>
                    </div>
                    <p className="text-xs text-brand-dark/50">Impeccable standards in our open-concept kitchen.</p>
                 </div>
              </div>

              <Link href="/about" className="inline-flex items-center gap-4 text-brand-maroon font-bold text-xs uppercase tracking-[0.3em] group pt-4">
                 Our Complete Story <span className="group-hover:translate-x-2 transition-transform duration-300"> <ArrowRight size={16} /> </span>
              </Link>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 
          3. CINEMATIC SIGNATURES 
          Immersive large images, layered cards
      */}
      <section className="py-24 bg-brand-dark text-white relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-1/2 bg-brand-maroon group" />
         <div className="absolute inset-0 pattern-traditional opacity-10 pointer-events-none" />
         
         <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="text-center mb-20">
               <span className="text-brand-gold text-[10px] font-bold uppercase tracking-[0.5em] block mb-4">Chef&apos;s Specials</span>
               <h2 className="text-4xl md:text-7xl font-serif font-bold text-brand-cream">
                 The Art of <span className="text-brand-gold italic">Pure Flavors</span>
               </h2>
               <div className="divider-temple max-w-sm mx-auto" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
                {bestsellers.map((item, i) => {
                  const cartItem = cartItems.find((ci) => ci.id === item.id);
                  const quantity = cartItem ? cartItem.quantity : 0;
                  
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="group relative"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden rounded-sm shadow-2xl">
                         <Image 
                           src={getDishImage(item.name)} 
                           alt={item.name} 
                           fill 
                           className="object-cover group-hover:scale-110 transition-transform duration-1000 grayscale-[0.2] group-hover:grayscale-0"
                         />
                         <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-80" />
                         <div className="absolute inset-0 border border-white/5 m-4" />
                      </div>
                      
                      <div className="absolute -bottom-10 left-6 right-6 bg-brand-cream p-8 shadow-2xl rounded-sm border-l-4 border-brand-maroon">
                          <div className="flex justify-between items-center mb-4">
                             <h3 className="text-brand-dark text-2xl font-serif font-bold group-hover:text-brand-maroon transition-colors">{item.name}</h3>
                          </div>
                          <p className="text-brand-dark/50 text-sm mb-6 leading-relaxed line-clamp-2">
                             {item.description}
                          </p>
                           {quantity === 0 ? (
                             <button 
                               onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, category: item.category })}
                               className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-maroon flex items-center gap-2 hover:text-brand-gold transition-colors"
                             >
                               Add to Cart <ArrowRight size={14} />
                             </button>
                           ) : (
                             <div className="flex items-center justify-between bg-brand-cream/60 border border-brand-gold/25 rounded-xl p-1 w-full max-w-[160px] shadow-sm">
                               <button
                                 onClick={() => updateQuantity(item.id, quantity - 1)}
                                 className="p-1 hover:bg-brand-gold/15 text-brand-maroon rounded-lg transition-all"
                                 aria-label="Decrease quantity"
                               >
                                 <Minus size={14} />
                               </button>
                               <span className="text-xs font-bold text-brand-dark font-sans">{quantity} in Cart</span>
                               <button
                                 onClick={() => updateQuantity(item.id, quantity + 1)}
                                 className="p-1 hover:bg-brand-gold/15 text-brand-maroon rounded-lg transition-all"
                                 aria-label="Increase quantity"
                               >
                                 <Plus size={14} />
                               </button>
                             </div>
                           )}
                      </div>
                    </motion.div>
                    );
                })}
            </div>

            <div className="mt-40 text-center">
               <Link href="/menu" className="btn-royal">
                  View Our Master Menu
               </Link>
            </div>
         </div>
      </section>

      {/* 
          4. AMBIENCE SHOWCASE - PARALLAX
          Uses Interior3.jpg as background
      */}
      <section className="relative z-10 py-32 md:py-60 overflow-hidden">
        <motion.div 
           initial={{ scale: 1.2 }}
           whileInView={{ scale: 1 }}
           transition={{ duration: 10, ease: "easeOut" }}
           className="absolute inset-0 z-0"
        >
          <Image src="/assets/Interior3.jpg" alt="Interior" fill className="object-cover" />
          <div className="warm-overlay opacity-90" />
        </motion.div>

        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
            <motion.div
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="space-y-8"
            >
               <Music className="text-brand-gold mx-auto animate-float" size={40} />
               <h2 className="text-3xl md:text-6xl font-serif font-bold text-white leading-tight">
                  A Quiet Sanctuary for <br /> <span className="italic text-brand-gold">Your Spirit</span>
               </h2>
               <p className="text-brand-cream/60 text-lg leading-relaxed font-light italic">
                 &ldquo;Step away from the highway&apos;s bustle and into a temple of taste. Our peaceful ambiance, devotional melodies, and satvik flavors create an experience of pure indulgence for all the senses.&rdquo;
               </p>
               <div className="flex justify-center gap-4 pt-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-1 h-1 bg-brand-gold rounded-full" />
                  ))}
               </div>
            </motion.div>
        </div>
      </section>

      {/* 
          5. MASONRY GALLERY PREVIEW
      */}
      <section className="py-24 bg-brand-cream">
         <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-16">
               <div className="space-y-4">
                  <span className="text-brand-saffron font-bold text-[10px] uppercase tracking-[0.4em] block">Snapshots</span>
                  <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-dark">Visual <span className="italic text-brand-maroon">Journey</span></h2>
               </div>
               <Link href="/gallery" className="hidden md:flex items-center gap-4 text-brand-maroon font-bold text-[10px] uppercase tracking-widest hover:translate-x-2 transition-all">
                  Show All <ArrowRight size={14} />
               </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[600px] md:h-[800px]">
               {/* Custom Masonry Layout */}
               <div className="col-span-1 row-span-1 md:row-span-2 relative overflow-hidden rounded-sm group shadow-lg">
                  <Image src="/assets/interior4.jpg" alt="Gallery" fill className="object-cover group-hover:scale-110 transition-all duration-1000" />
               </div>
               <div className="col-span-1 row-span-1 relative overflow-hidden rounded-sm group shadow-lg">
                  <Image src="/assets/interior6.jpg" alt="Gallery" fill className="object-cover group-hover:scale-110 transition-all duration-1000" />
               </div>
               <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="col-span-2 row-span-2 relative overflow-hidden rounded-sm group shadow-lg"
               >
                  <Image src="/assets/Interior1.jpg" alt="Gallery" fill className="object-cover group-hover:scale-110 transition-all duration-1000" />
                  <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-brand-dark/0 transition-all duration-500" />
                  <div className="absolute bottom-6 left-6 text-white z-10 pointer-events-none">
                     <p className="text-[10px] uppercase tracking-[0.4em] mb-2 text-brand-gold">Ranjole, NH-65</p>
                     <h3 className="text-3xl font-serif font-bold italic">The Perfect Family Stop</h3>
                  </div>
               </motion.div>
                <div className="col-span-1 row-span-1 relative overflow-hidden rounded-sm group shadow-lg">
                   <Image src="/assets/Interior2.jpg" alt="Gallery" fill className="object-cover group-hover:scale-110 transition-all duration-1000" />
                </div>
               <div className="col-span-1 row-span-1 relative overflow-hidden rounded-sm group shadow-lg">
                  <Image src="/assets/Interior3.jpg" alt="Gallery" fill className="object-cover group-hover:scale-110 transition-all duration-1000" />
               </div>
             </div>
          </div>
       </section>

      {/* 
          5.25 PARKING & FACILITIES SECTION
          "Why Families Choose Advaitha Kitchen"
      */}
      <section className="py-24 bg-brand-warmBg border-t border-brand-gold/15">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-brand-saffron font-bold text-[10px] uppercase tracking-[0.4em] block">Amenities</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark">Why Families Choose <span className="italic text-brand-maroon">Advaitha Kitchen</span></h2>
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-brand-gold to-transparent mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Leaf,
                title: "100% Pure Vegetarian",
                desc: "Strictly Satvik preparation matching traditional purity standards."
              },
              {
                icon: Users,
                title: "Family Friendly Dining",
                desc: "Warm, respectful space curated for delightful family meals."
              },
              {
                icon: Sparkles,
                title: "Spacious Seating",
                desc: "Uncluttered dining hall layout designed for private comfort."
              },
              {
                icon: ShieldCheck,
                title: "Clean & Hygienic Washrooms",
                desc: "Sparkling clean sanitization systems for traveler relief."
              },
              {
                icon: Car,
                title: "Parking Available",
                desc: "Secure, wide highway parking spaces for automobiles of all sizes."
              },
              {
                icon: Utensils,
                title: "Breakfast, Lunch & Dinner",
                desc: "Complete daily menu options serving travelers day and night."
              },
              {
                icon: Zap,
                title: "Quick Service",
                desc: "Fast kitchen turnaround to keep you refreshed and on schedule."
              },
              {
                icon: MapPin,
                title: "Highway Convenient",
                desc: "Direct bypass access situated right along the main NH-65 corridor."
              }
            ].map((facility, idx) => (
              <motion.div
                key={facility.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.6 }}
                className="bg-white p-8 rounded-2xl border border-brand-gold/10 hover:border-brand-maroon/20 hover:shadow-2xl transition-all duration-300 group text-center flex flex-col items-center justify-between"
              >
                <div className="w-14 h-14 bg-brand-maroon/5 rounded-2xl flex items-center justify-center mb-6 text-brand-maroon group-hover:bg-brand-maroon group-hover:text-white transition-colors duration-300 border border-brand-gold/10">
                  <facility.icon size={26} />
                </div>
                <div className="space-y-2 flex-1">
                  <h3 className="font-serif font-bold text-lg text-brand-dark group-hover:text-brand-maroon transition-colors duration-300 uppercase tracking-tight">
                    {facility.title}
                  </h3>
                  <p className="text-xs text-brand-dark/50 leading-relaxed font-light">
                    {facility.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

       {/* 
           5.5 TESTIMONIALS & REVIEWS SECTION
       */}
       <TestimonialsSection />

       {/* 
           6. CONTACT & SIGNAGE SECTION
       */}
      <section className="py-24 bg-brand-warmBg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 flex flex-col justify-center select-none pointer-events-none">
            <span className="text-[200px] font-serif font-bold text-brand-maroon leading-none">ADVAITHA</span>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="bg-brand-cream rounded-sm shadow-2xl overflow-hidden border border-brand-gold/10 grid grid-cols-1 md:grid-cols-2">
             <div className="p-12 md:p-20 space-y-12 bg-white">
                <div className="space-y-4">
                  <h3 className="text-brand-dark text-4xl font-serif font-bold">Plan Your Visit</h3>
                  <p className="text-brand-dark/50 text-sm">Experience our hospitality. We&apos;re open early and stay open late for your journey.</p>
                </div>

                <div className="space-y-8">
                   <div className="flex gap-6 items-start">
                      <MapPin className="text-brand-maroon shrink-0" size={24} />
                      <div>
                         <p className="font-bold text-brand-dark text-lg mb-1">Our Location</p>
                         <p className="text-brand-dark/50 text-sm leading-relaxed">NH-65, Ranjole Cross Roads, <br /> Telangana 502267</p>
                      </div>
                   </div>
                   <div className="flex gap-6 items-start">
                      <MessageCircle className="text-brand-maroon shrink-0" size={24} />
                      <div>
                         <p className="font-bold text-brand-dark text-lg mb-1">WhatsApp Reservation</p>
                         <p className="text-brand-dark/50 text-sm mb-4">Quick confirmation for small & large groups.</p>
                         <a href="https://wa.me/917893952920" className="text-brand-gold font-bold text-xs uppercase tracking-widest border-b border-brand-gold/30 pb-1">Chat With Us</a>
                      </div>
                   </div>
                </div>

                <div className="pt-8">
                   <Link href="/contact" className="btn-royal w-full flex items-center justify-center gap-3">
                      View Full Details <ArrowRight size={16} />
                   </Link>
                </div>
             </div>
             
             <div className="relative min-h-[400px]">
                <Image src="/assets/Interior1.jpg" alt="Advaitha Kitchen Exterior" fill className="object-cover" />
                <div className="absolute inset-0 bg-brand-maroon/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-32 h-32 md:w-48 md:h-48 relative animate-float">
                      <Image src="/assets/LOGO1.png" alt="Logo" fill className="object-contain drop-shadow-2xl" />
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
