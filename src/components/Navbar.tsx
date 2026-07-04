"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { getBusinessStatus, BusinessStatus } from "@/lib/businessStatus";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "Signatures", href: "/signature-dishes" },
  { name: "About", href: "/about" },
  { name: "Gallery", href: "/gallery" },
  { name: "Catering", href: "/catering" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [status, setStatus] = useState<BusinessStatus | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    setStatus(getBusinessStatus());
    const interval = setInterval(() => {
      setStatus(getBusinessStatus());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] transition-all duration-700 h-24 md:h-28 flex items-center",
          isScrolled
            ? "bg-brand-cream/95 backdrop-blur-md shadow-2xl border-b border-brand-gold/10 h-20 md:h-24"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="relative z-[110] flex items-center gap-3 group">
            <div className="relative w-12 h-12 md:w-16 md:h-16 transition-transform duration-500 group-hover:scale-110">
              <Image
                src="/assets/LOGO1.png"
                alt="Advaitha Kitchen Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className={cn(
                "text-lg md:text-xl font-serif font-bold tracking-widest leading-none transition-colors duration-500",
                isScrolled ? "text-brand-maroon" : "text-white"
              )}>
                ADVAITHA
              </span>
              <span className={cn(
                "text-[8px] md:text-[10px] tracking-[0.3em] font-medium uppercase transition-colors duration-500",
                isScrolled ? "text-brand-gold" : "text-brand-gold/80"
              )}>
                Joshi&apos;s Pure Veg
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "relative text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 py-2",
                  isScrolled
                    ? "text-brand-dark/70 hover:text-brand-maroon"
                    : "text-white/80 hover:text-white"
                )}
              >
                {link.name}
                {pathname === link.href && (
                  <motion.div
                    layoutId="navUnderline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* CTA / Contact */}
          <div className="hidden lg:flex items-center gap-4">
             {status && (
               <div 
                 className={cn(
                   "flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-bold tracking-widest uppercase transition-all duration-500",
                   status.isOpen 
                     ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" 
                     : "bg-red-500/10 text-red-500 border-red-500/20"
                 )}
                 title={status.statusText}
               >
                 <span className={cn("w-1.5 h-1.5 rounded-full", status.isOpen ? "bg-emerald-500 animate-pulse" : "bg-red-500")} />
                 <span>{status.label}</span>
               </div>
             )}
             <a 
               href="tel:+917893952920"
               className={cn(
                 "p-3 rounded-full border transition-all duration-500",
                 isScrolled 
                   ? "border-brand-gold/20 text-brand-maroon hover:bg-brand-maroon hover:text-white hover:border-brand-maroon" 
                   : "border-white/20 text-white hover:bg-white hover:text-brand-dark hover:border-white"
               )}
             >
               <Phone size={18} />
             </a>
             <Link 
               href="/reservations" 
               className={cn(
                 "px-6 py-3 text-[10px] font-bold uppercase tracking-widest rounded-sm transition-all duration-500",
                 isScrolled
                   ? "bg-brand-maroon text-brand-cream hover:bg-brand-dark shadow-lg shadow-brand-maroon/20"
                   : "bg-brand-gold text-brand-dark hover:bg-white"
               )}
             >
               Book Table
             </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={cn(
              "lg:hidden relative z-[110] p-2 transition-colors duration-500",
              isScrolled ? "text-brand-maroon" : "text-white"
            )}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[105] bg-brand-dark lg:hidden flex flex-col pt-32 px-8"
          >
            {/* Background Texture */}
            <div className="absolute inset-0 pattern-traditional opacity-5 pointer-events-none" />
            
            <div className="flex flex-col gap-6 relative z-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "text-3xl font-serif font-bold transition-all",
                      pathname === link.href ? "text-brand-gold" : "text-brand-cream/60 hover:text-brand-gold"
                    )}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.5 }}
               className="mt-auto mb-16 space-y-8 relative z-10"
            >
               <div className="h-px w-20 bg-brand-gold/30" />
               {status && (
                 <div className={cn(
                   "inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-bold tracking-widest uppercase",
                   status.isOpen 
                     ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" 
                     : "bg-red-500/10 text-red-500 border-red-500/20"
                 )}>
                   <span className={cn("w-1.5 h-1.5 rounded-full", status.isOpen ? "bg-emerald-500 animate-pulse" : "bg-red-500")} />
                   <span>{status.label} • {status.statusText}</span>
                 </div>
               )}
               <div className="space-y-4 text-brand-cream/40">
                  <p className="flex items-center gap-3 text-sm">
                    <Phone size={16} className="text-brand-gold" /> +91 78939 52920
                  </p>
                  <p className="flex items-center gap-3 text-sm">
                    <MapPin size={16} className="text-brand-gold" /> NH-65, Ranjole, Telangana
                  </p>
               </div>
               <div className="flex gap-4">
                  <a href="https://wa.me/917893952920" className="flex-1 py-4 bg-brand-maroon text-white text-center rounded-sm text-xs font-bold uppercase tracking-widest">
                    Order Now
                  </a>
                  <a href="tel:+917893952920" className="flex-1 py-4 bg-brand-gold text-brand-dark text-center rounded-sm text-xs font-bold uppercase tracking-widest">
                    Call Us
                  </a>
               </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
