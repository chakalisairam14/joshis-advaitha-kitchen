"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Star, MessageCircle, Quote, Heart, ShieldCheck, MapPin, Smile, Award } from "lucide-react";
import { reviewsData } from "@/data/reviews";

const themes = [
  { icon: Heart, label: "Homely Atmosphere", desc: "Traditional decor and devotional music that relaxes the soul." },
  { icon: Smile, label: "Warm Hospitality", desc: "Welcoming staff serving every meal with genuine Indian warmth." },
  { icon: ShieldCheck, label: "Highest Hygiene", desc: "Spotless dining area and open-concept clean kitchen." },
  { icon: Award, label: "Premium Veg Dining", desc: "Satvik recipes made with pure ingredients and rich flavors." },
  { icon: MapPin, label: "Highway Comfort", desc: "The perfect peaceful stopover on the Hyderabad-Mumbai NH-65." }
];

export default function TestimonialsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -400, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 400, behavior: "smooth" });
    }
  };

  return (
    <section className="py-24 bg-brand-cream relative overflow-hidden" ref={containerRef}>
      {/* Traditional ornament details */}
      <div className="absolute inset-0 pattern-traditional opacity-[0.04] pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-brand-gold/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-brand-maroon/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Rating Overview & Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-8 space-y-4">
             <span className="text-brand-saffron font-bold text-xs uppercase tracking-[0.4em] block">Guest Diary</span>
             <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-dark leading-tight">
               Stories of Family <br />
               &amp; <span className="text-brand-maroon italic">Hospitality</span>
             </h2>
             <div className="h-1 w-20 bg-brand-gold mt-4" />
             <p className="text-brand-dark/60 text-base md:text-lg max-w-2xl leading-relaxed pt-2">
               Hear from the families, travelers, and food lovers who make Joshi&apos;s Advaitha Kitchen their regular stop. Discover why we are rated as the finest vegetarian experience on NH-65.
             </p>
          </div>

          {/* Google Review Box */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-4 bg-white p-8 rounded-sm shadow-xl border border-brand-gold/15 relative overflow-hidden text-center lg:text-left"
          >
             <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 blur-2xl rounded-full" />
             <div className="flex justify-center lg:justify-start items-center gap-1 text-brand-gold mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="fill-brand-gold" />
                ))}
             </div>
             <div className="text-brand-dark font-serif text-5xl font-bold tracking-tight mb-2">
                4.6 <span className="text-lg font-sans text-brand-dark/40 font-normal">/ 5.0</span>
             </div>
             <p className="text-xs font-bold text-brand-maroon uppercase tracking-widest mb-4">Google Rating • 850+ Reviews</p>
             <p className="text-xs text-brand-dark/50 leading-relaxed italic">
               &ldquo;Loved by families and travelers looking for clean, peaceful, and authentic pure veg dining on NH-65.&rdquo;
             </p>
          </motion.div>
        </div>

        {/* Horizontal Testimonials List */}
        <div className="relative mb-20">
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory cursor-grab active:cursor-grabbing"
            style={{ scrollbarWidth: "none" }}
          >
             {reviewsData.map((review) => (
               <motion.div
                 key={review.id}
                 className="w-[300px] sm:w-[380px] shrink-0 snap-start bg-white p-8 rounded-sm shadow-lg border border-brand-gold/5 flex flex-col justify-between group hover:border-brand-gold/30 hover:shadow-2xl transition-all duration-500 relative"
                 whileHover={{ y: -8 }}
               >
                 <div className="absolute top-6 right-8 text-brand-gold/10 group-hover:text-brand-gold/25 transition-colors">
                    <Quote size={40} />
                 </div>
                 
                 <div className="space-y-6">
                   <div className="flex gap-1">
                      {[...Array(5)].map((_, idx) => (
                        <Star 
                          key={idx} 
                          size={14} 
                          className={idx < review.rating ? "text-brand-saffron fill-brand-saffron" : "text-brand-gold/20"} 
                        />
                      ))}
                   </div>

                   <p className="text-brand-dark/80 text-base font-serif italic leading-relaxed min-h-[100px]">
                     &ldquo;{review.text}&rdquo;
                   </p>
                 </div>

                 <div className="pt-6 border-t border-brand-gold/10 mt-6 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-brand-dark text-base">{review.name}</h4>
                      <p className="text-[10px] text-brand-dark/40 font-semibold tracking-widest uppercase mt-0.5">{review.date}</p>
                    </div>
                    <span className="px-3 py-1 bg-brand-maroon/5 text-brand-maroon text-[9px] font-bold tracking-widest rounded-full uppercase border border-brand-maroon/10">
                      {review.highlight}
                    </span>
                 </div>
               </motion.div>
             ))}
          </div>

          {/* Left/Right Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-4 lg:absolute lg:top-[-80px] lg:right-4 lg:mt-0">
             <button 
               onClick={scrollLeft}
               className="w-12 h-12 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-maroon hover:bg-brand-maroon hover:text-white hover:border-brand-maroon transition-all"
               aria-label="Scroll Left"
             >
               &larr;
             </button>
             <button 
               onClick={scrollRight}
               className="w-12 h-12 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-maroon hover:bg-brand-maroon hover:text-white hover:border-brand-maroon transition-all"
               aria-label="Scroll Right"
             >
               &rarr;
             </button>
          </div>
        </div>

        {/* Featured Customer Experiences Cards */}
        <div className="mb-24">
           <div className="text-center mb-12">
              <h3 className="text-xl font-serif font-bold text-brand-dark tracking-widest uppercase">The Experience Pillars</h3>
              <p className="text-xs text-brand-gold font-bold uppercase tracking-[0.3em] mt-1">What our guests highlight the most</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {themes.map((theme, i) => (
                <motion.div
                   key={theme.label}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: i * 0.1 }}
                   className="bg-white/60 backdrop-blur-sm p-6 rounded-sm border border-brand-gold/10 text-center space-y-4 hover:bg-brand-cream hover:border-brand-gold/40 hover:shadow-xl transition-all duration-300"
                >
                   <div className="w-12 h-12 rounded-full bg-brand-maroon/5 flex items-center justify-center text-brand-maroon mx-auto">
                      <theme.icon size={22} />
                   </div>
                   <h4 className="font-bold font-serif text-brand-dark text-base">{theme.label}</h4>
                   <p className="text-xs text-brand-dark/50 leading-relaxed">{theme.desc}</p>
                </motion.div>
              ))}
           </div>
        </div>

        {/* Share Your Experience CTA */}
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="bg-brand-dark rounded-sm border border-brand-gold/20 p-8 md:p-16 text-center relative overflow-hidden shadow-2xl"
        >
          <div className="absolute inset-0 pattern-traditional opacity-5 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-brand-gold/5 blur-[100px] rounded-full pointer-events-none animate-glow" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
             <span className="text-brand-gold text-[10px] font-bold uppercase tracking-[0.5em]">Your Voice Matters</span>
             <h3 className="text-3xl md:text-5xl font-serif font-bold text-white">Share Your Dining Experience</h3>
             <p className="text-brand-cream/60 text-sm md:text-base leading-relaxed">
               Did you enjoy our Satvik flavors or the peaceful family ambiance? Help other highway travelers discover us by sharing your valuable feedback.
             </p>
             <div className="flex flex-col sm:flex-row justify-center gap-6 pt-4">
                <a 
                  href="https://www.google.com/maps/place/Joshi%E2%80%99s+Advaitha+Kitchen/@17.6866177,77.6513985,17z/data=!4m8!3m7!1s0x3bceb3dc84433d4b:0x15e54c46422e72a6!8m2!3d17.6866126!4d77.6539734!9m1!1b1!16s%2Fg%2F11xs3c6yjt" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-royal"
                >
                  Write Google Review
                </a>
                <a 
                  href="https://wa.me/917893952920?text=Hi,%20I%20would%20like%20to%20share%20my%20experience%20at%20Joshi's%20Advaitha%20Kitchen." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-outline-gold text-white border-white/20 hover:bg-white/5 flex items-center justify-center gap-2"
                >
                  <MessageCircle size={16} />
                  Share on WhatsApp
                </a>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
