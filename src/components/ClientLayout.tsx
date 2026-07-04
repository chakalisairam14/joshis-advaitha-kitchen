"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
import MobileActionBar from "./MobileActionBar";
import WhatsAppButton from "./WhatsAppButton";
import SmoothScroll from "./SmoothScroll";
import LoadingScreen from "./LoadingScreen";
import CartDrawer from "./CartDrawer";
import FloatingCart from "./FloatingCart";
import * as gtag from "@/lib/gtag";
import GoogleAnalytics from "./GoogleAnalytics";
import CallButton from "./CallButton";
import { useCart } from "@/context/CartContext";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { toastMessage } = useCart();
  const { scrollYProgress } = useScroll();

  // Track page views on route/pathname changes
  useEffect(() => {
    if (pathname) {
      gtag.pageview(pathname);
    }
  }, [pathname]);

  return (
    <SmoothScroll>
      <GoogleAnalytics />
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-maroon via-brand-gold to-brand-maroon z-[200] origin-left"
        style={{ scaleX: scrollYProgress }}
      />
      <LoadingScreen />
      
      {/* Premium Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -50, x: "-50%" }}
            className="fixed top-24 left-1/2 z-[150] bg-brand-maroon text-brand-cream px-6 py-3 rounded-full border border-brand-gold/35 shadow-2xl flex items-center gap-2 min-w-[280px] justify-center"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-center">
              {toastMessage}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="min-h-screen"
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <Footer />
      <WhatsAppButton />
      <CallButton />
      <MobileActionBar />
      <CartDrawer />
      <FloatingCart />
    </SmoothScroll>
  );
}
