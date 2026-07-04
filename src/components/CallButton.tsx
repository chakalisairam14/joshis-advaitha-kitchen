"use client";

import React from "react";
import { Phone } from "lucide-react";
import * as gtag from "@/lib/gtag";

export default function CallButton() {
  return (
    <a
      href="tel:07893952920"
      aria-label="Call Now"
      onClick={() => {
        gtag.event({
          action: "click_call_now",
          category: "engagement",
          label: "Mobile Floating Call Button"
        });
      }}
      className="fixed bottom-40 right-4 z-50 md:hidden group"
    >
      <div className="relative">
        {/* Pulse ring */}
        <div className="absolute inset-0 bg-brand-maroon rounded-full animate-pulse-warm opacity-75" />

        {/* Button */}
        <div className="relative flex items-center justify-center w-12 h-12 bg-brand-maroon hover:bg-brand-maroon/90 text-white rounded-full shadow-lg transition-all duration-300 hover:scale-105 border border-brand-gold/30">
          <Phone size={20} className="fill-white" />
        </div>
      </div>
    </a>
  );
}
