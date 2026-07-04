"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import * as gtag from "@/lib/gtag";

export default function NotFound() {
  // Track 404 hit event
  useEffect(() => {
    gtag.event({
      action: "view_404",
      category: "error",
      label: typeof window !== "undefined" ? window.location.pathname : "unknown"
    });
  }, []);

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col items-center justify-center relative px-4 overflow-hidden pt-20 pb-20">
      {/* Background Decor */}
      <div className="absolute inset-0 pattern-traditional opacity-5 pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-brand-maroon/20 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-brand-gold/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-4xl w-full text-center relative z-10 space-y-10">
        {/* Logo and Icon */}
        <div className="flex flex-col items-center">
          <Link href="/" className="relative w-28 h-28 p-4 bg-white/5 backdrop-blur-md rounded-full border border-brand-gold/30 mb-6 transition-transform hover:scale-105 duration-300">
            <Image 
              src="/assets/LOGO1.png" 
              alt="Joshi's Advaitha Kitchen Logo" 
              fill 
              className="object-contain p-2" 
              priority
            />
          </Link>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-brand-gold to-transparent mb-4" />
          <span className="text-brand-gold text-[10px] font-bold tracking-[0.5em] uppercase">
            Joshi&apos;s Pure Veg
          </span>
        </div>

        {/* Header Text */}
        <div className="space-y-4">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-wide max-w-2xl mx-auto leading-tight">
            Oops! The page you&apos;re looking for could not be found.
          </h1>
          <div className="flex items-center justify-center gap-3 text-brand-gold/30">
            <div className="h-px w-10 bg-current" />
            <Sparkles size={14} className="animate-pulse" />
            <div className="h-px w-10 bg-current" />
          </div>
          <p className="text-lg md:text-xl text-brand-cream/80 font-serif italic max-w-lg mx-auto leading-relaxed">
            Let&apos;s help you get back to great food and warm hospitality.
          </p>
        </div>

        {/* Premium Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 px-4">
          <Link href="/" className="btn-royal flex items-center justify-center gap-2 shadow-2xl">
            <span className="text-base">🏠</span> Back to Home
          </Link>
          
          <Link href="/menu" className="btn-outline-gold text-brand-cream border-brand-gold/30 hover:border-brand-gold hover:bg-brand-gold/5 flex items-center justify-center gap-2">
            <span className="text-base">🍽</span> View Menu
          </Link>
          
          <a
            href="tel:07893952920"
            onClick={() => {
              gtag.event({
                action: "click_call_404",
                category: "engagement",
                label: "404 Page Call"
              });
            }}
            className="btn-outline-gold text-brand-cream border-brand-gold/30 hover:border-brand-gold hover:bg-brand-gold/5 flex items-center justify-center gap-2"
          >
            <span className="text-base">📞</span> Call Restaurant
          </a>
          
          <a
            href="https://wa.me/917893952920"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              gtag.event({
                action: "click_whatsapp_404",
                category: "engagement",
                label: "404 Page WhatsApp"
              });
            }}
            className="px-8 py-4 bg-emerald-700/10 hover:bg-emerald-700/20 text-brand-cream border border-emerald-500/30 hover:border-emerald-500 transition-all rounded-sm flex items-center justify-center gap-2 shadow-lg uppercase tracking-[0.2em] text-xs font-bold"
          >
            <span className="text-base">💬</span> Order on WhatsApp
          </a>
        </div>
      </div>

      {/* Developer Credit Signature */}
      <div className="absolute bottom-6 left-0 right-0 text-center z-10 pointer-events-auto">
        <p className="text-[10px] text-brand-cream/25 uppercase tracking-[0.3em] font-light">
          Crafted with care by{" "}
          <span 
            className="text-brand-cream/40"
            /* Future Portfolio Link Setup:
               To attach a future portfolio website URL (e.g., https://sairam.dev),
               replace this <span> with an <a> tag like so:
               href="https://sairam.dev"
               target="_blank"
               rel="noopener noreferrer"
               className="hover:text-brand-gold transition-colors duration-300 underline decoration-brand-gold/20"
            */
          >
            Sairam
          </span>
        </p>
      </div>
    </div>
  );
}
