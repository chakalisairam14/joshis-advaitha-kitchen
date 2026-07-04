"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import * as gtag from "@/lib/gtag";
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  Camera, 
  ChevronRight,
  Sparkles,
  Star
} from "lucide-react";
import { getBusinessStatus, BusinessStatus } from "@/lib/businessStatus";
import { cn } from "@/lib/utils";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Our Menu", href: "/menu" },
  { name: "Signature Dishes", href: "/signature-dishes" },
  { name: "About Us", href: "/about" },
  { name: "Gallery", href: "/gallery" },
  { name: "Catering", href: "/catering" },
  { name: "Reservation", href: "/reservations" },
];

export default function Footer() {
  const [status, setStatus] = useState<BusinessStatus | null>(null);

  useEffect(() => {
    setStatus(getBusinessStatus());
    const interval = setInterval(() => {
      setStatus(getBusinessStatus());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative bg-brand-dark text-brand-cream/60 pt-20 pb-10 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 pattern-traditional opacity-5 pointer-events-none" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-maroon/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-gold/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Brand Column */}
          <div className="space-y-8">
            <Link href="/" className="inline-block">
               <div className="flex flex-col">
                  <div className="relative w-20 h-20 mb-4 bg-white/5 backdrop-blur-sm rounded-full p-2 border border-brand-gold/20">
                    <Image
                      src="/assets/LOGO1.png"
                      alt="Advaitha Kitchen Logo"
                      fill
                      className="object-contain p-2"
                    />
                  </div>
                  <h3 className="text-2xl font-serif text-white tracking-widest uppercase">
                    Advaitha
                  </h3>
                  <p className="text-[10px] tracking-[0.4em] font-medium text-brand-gold uppercase">
                    Joshi&apos;s Pure Veg
                  </p>
               </div>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              Experience the pinnacle of traditional Indian vegetarian dining. We bring heritage recipes to life with pure ingredients and soulful hospitality on NH-65.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Camera, href: "https://www.instagram.com/advaithakitchen", label: "Instagram" },
                { icon: MessageCircle, href: "https://wa.me/917893952920", label: "WhatsApp" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-cream hover:bg-brand-gold hover:text-brand-dark hover:border-brand-gold transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-[0.3em] mb-10 flex items-center gap-2">
              <div className="w-6 h-[1px] bg-brand-gold" /> Explore
            </h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-sm hover:text-brand-gold transition-colors flex items-center gap-2 group"
                  >
                    <ChevronRight size={12} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-brand-gold" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-[0.3em] mb-10 flex items-center gap-2">
              <div className="w-6 h-[1px] bg-brand-gold" /> Find Us
            </h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-sm group">
                <div className="w-8 h-8 rounded-full bg-brand-maroon/20 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-dark transition-colors shrink-0">
                  <MapPin size={16} />
                </div>
                <a 
                   href="https://www.google.com/maps/place/Joshi%E2%80%99s+Advaitha+Kitchen/@17.6866177,77.6513985,17z/data=!3m1!4b1!4m6!3m5!1s0x3bceb3dc84433d4b:0x15e54c46422e72a6!8m2!3d17.6866126!4d77.6539734!16s%2Fg%2F11xs3c6yjt"
                   target="_blank"
                   rel="noopener noreferrer"
                   onClick={() => {
                     gtag.event({
                       action: "click_map_directions_footer",
                       category: "navigation",
                       label: "Footer Address Link"
                     });
                   }}
                   className="hover:text-brand-gold transition-colors"
                >
                  NH-65, Near Ranjole Cross Roads, Ranjole, Telangana 502267
                </a>
              </li>
              <li className="flex items-center gap-4 text-sm group">
                <div className="w-8 h-8 rounded-full bg-brand-maroon/20 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-dark transition-colors shrink-0">
                  <Phone size={16} />
                </div>
                <a href="tel:+917893952920" className="hover:text-brand-gold transition-colors">
                  +91 78939 52920
                </a>
              </li>
              <li className="flex items-center gap-4 text-sm group">
                <div className="w-8 h-8 rounded-full bg-brand-maroon/20 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-dark transition-colors shrink-0">
                  <Mail size={16} />
                </div>
                <a href="mailto:info@advaithakitchen.com" className="hover:text-brand-gold transition-colors underline decoration-brand-gold/30">
                  info@advaithakitchen.com
                </a>
              </li>
            </ul>
          </div>

          {/* Timings & Review CTA Column */}
          <div className="bg-white/5 p-8 rounded-2xl border border-brand-gold/10 relative overflow-hidden group space-y-6">
            <div className="absolute -top-4 -right-4 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
               <Sparkles size={120} className="text-brand-gold" />
            </div>
            
            <div className="space-y-3">
              <h5 className="text-brand-gold font-serif text-lg tracking-wider font-bold">Timings & Status</h5>
              <div className="space-y-1 text-xs text-brand-cream/50">
                <p><span className="text-white font-medium">Mon - Sun:</span> 7:00 AM – 12:00 AM</p>
              </div>
              {status && (
                <div className={cn(
                  "inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-bold tracking-wider uppercase",
                  status.isOpen 
                    ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" 
                    : "bg-red-500/10 text-red-500 border-red-500/20"
                )}>
                  <span className={cn("w-1.5 h-1.5 rounded-full", status.isOpen ? "bg-emerald-500 animate-pulse" : "bg-red-500")} />
                  <span>{status.label} • {status.statusText}</span>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-white/5 space-y-3">
              <h6 className="text-white text-xs font-bold uppercase tracking-wider">Love our food?</h6>
              <div className="flex items-center gap-0.5 text-brand-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" className="text-brand-gold" />
                ))}
                <span className="ml-2 text-white/70 text-[10px] font-bold">4.8 Rating</span>
              </div>
              <a 
                href="https://www.google.com/maps/place/Joshi%E2%80%99s+Advaitha+Kitchen/@17.6866177,77.6513985,17z/data=!4m8!3m7!1s0x3bceb3dc84433d4b:0x15e54c46422e72a6!8m2!3d17.6866126!4d77.6539734!9m1!1b1!16s%2Fg%2F11xs3c6yjt"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  gtag.event({
                    action: "click_write_review_footer",
                    category: "conversion",
                    label: "Footer Google Review Button"
                  });
                }}
                className="inline-flex items-center justify-center w-full py-2.5 bg-brand-gold text-brand-dark hover:bg-white transition-all duration-300 text-[10px] font-bold uppercase tracking-widest rounded-sm"
              >
                Rate Us On Google
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-8 text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold/50">
               <span>Pure Vegetarian</span>
               <span className="hidden md:inline">•</span>
               <span>Traditional Ambience</span>
               <span className="hidden md:inline">•</span>
               <span>NH-65 Highway</span>
            </div>
            <p className="text-xs text-brand-cream/40 italic mt-1 text-center md:text-left font-serif tracking-wide">
              Serving Fresh Pure Vegetarian Food on NH-65, Telangana.
            </p>
          </div>
          <div className="flex flex-col items-center md:items-end gap-1.5 self-center md:self-end">
            <p className="text-[10px] text-brand-cream/20 uppercase tracking-[0.25em] font-medium text-center md:text-right">
              &copy; {new Date().getFullYear()} Joshi&apos;s Advaitha Kitchen. Traditional Heritage Excellence.
            </p>
            <p className="text-[9px] text-brand-cream/35 uppercase tracking-[0.25em] font-medium text-center md:text-right">
              Website Designed & Developed by{" "}
              <span 
                className="text-brand-cream/45"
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
      </div>
    </footer>
  );
}
