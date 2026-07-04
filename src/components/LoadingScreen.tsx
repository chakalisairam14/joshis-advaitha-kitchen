"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200); // 2.2 seconds for cinematic feel
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
           initial={{ opacity: 1 }}
           exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
           className="fixed inset-0 z-[9999] bg-gradient-to-br from-brand-dark via-[#3d0a0f] to-brand-dark flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Subtle Traditional Pattern Overlay */}
          <div className="absolute inset-0 pattern-traditional opacity-5 pointer-events-none" />

          {/* Spiritual Glow Background & Light Dust Particles */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-gold/10 blur-[130px] rounded-full animate-glow" />
            <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-brand-maroon/20 blur-[110px] rounded-full animate-float" />
            
            {/* Light Dust Particles */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: Math.random() * 400 + 200 }}
                animate={{ 
                  opacity: [0.1, 0.4, 0.1], 
                  y: [Math.random() * 200 + 400, Math.random() * 100],
                  x: [Math.random() * 50 - 25, Math.random() * 50 - 25]
                }}
                transition={{ duration: 8 + i * 2, repeat: Infinity, ease: "linear" }}
                className="absolute w-1.5 h-1.5 bg-brand-gold/40 rounded-full blur-[0.5px]"
                style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
              />
            ))}
          </div>

          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 1.2, ease: "easeOut" }}
             className="relative z-10 flex flex-col items-center"
          >
            {/* Pulsing Logo Circle */}
            <div className="relative w-36 h-36 md:w-40 md:h-40 mb-8 p-4 bg-white/5 backdrop-blur-md rounded-full border border-brand-gold/30 shadow-[0_0_50px_rgba(196,154,48,0.2)] flex items-center justify-center">
               <Image
                 src="/assets/LOGO1.png"
                 alt="Advaitha Kitchen Logo"
                 width={160}
                 height={160}
                 className="object-contain animate-pulse-gold p-2"
                 priority
               />
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-center"
            >
              <h2 className="text-brand-gold text-2xl md:text-3xl font-serif tracking-[0.25em] uppercase mb-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                Joshi&apos;s Advaitha Kitchen
              </h2>
              <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent mx-auto my-3" />
              <p className="text-brand-cream/60 text-[10px] tracking-[0.4em] uppercase">
                Pure Vegetarian Dining Experience
              </p>
            </motion.div>

            {/* Subtle Progress Bar */}
            <div className="mt-12 w-48 h-[1px] bg-white/10 relative overflow-hidden rounded-full">
               <motion.div 
                 initial={{ left: "-100%" }}
                 animate={{ left: "100%" }}
                 transition={{ duration: 2.2, ease: "easeInOut", repeat: 0 }}
                 className="absolute top-0 bottom-0 w-full bg-brand-gold shadow-[0_0_8px_#c49a30]"
               />
            </div>
          </motion.div>

          <footer className="absolute bottom-10 text-brand-cream/30 text-[9px] tracking-[0.3em] uppercase">
            Pure Vegetarian • Premium Dining • NH-65
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
