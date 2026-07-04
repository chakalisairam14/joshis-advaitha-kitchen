"use client";

import React from "react";
import { Phone, MessageCircle, Navigation } from "lucide-react";

export default function MobileActionBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-brand-dark/95 backdrop-blur-lg border-t border-brand-gold/20 pb-safe">
      <div className="flex items-stretch h-14">
        {/* Call */}
        <a
          href="tel:+917893952920"
          className="flex-1 flex flex-col items-center justify-center gap-0.5 text-brand-cream hover:text-brand-gold transition-colors"
          aria-label="Call us"
        >
          <Phone size={18} />
          <span className="text-[10px] font-semibold tracking-wide">Call</span>
        </a>

        {/* Divider */}
        <div className="w-px bg-brand-gold/20 my-2" />

        {/* WhatsApp Order */}
        <a
          href="https://wa.me/917893952920?text=Hi%20Advaitha%20Kitchen!%20I'd%20like%20to%20place%20an%20order."
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center gap-0.5 bg-green-600 text-white hover:bg-green-700 transition-colors"
          aria-label="Order on WhatsApp"
        >
          <MessageCircle size={18} className="fill-white" />
          <span className="text-[10px] font-bold tracking-wide">Order</span>
        </a>

        {/* Divider */}
        <div className="w-px bg-brand-gold/20 my-2" />

        {/* Directions */}
        <a
          href="https://www.google.com/maps/place/Joshi%E2%80%99s+Advaitha+Kitchen/@17.6866177,77.6513985,17z/data=!3m1!4b1!4m6!3m5!1s0x3bceb3dc84433d4b:0x15e54c46422e72a6!8m2!3d17.6866126!4d77.6539734!16s%2Fg%2F11xs3c6yjt"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center gap-0.5 text-brand-cream hover:text-brand-gold transition-colors"
          aria-label="Get directions"
        >
          <Navigation size={18} />
          <span className="text-[10px] font-semibold tracking-wide">Directions</span>
        </a>
      </div>
    </div>
  );
}
