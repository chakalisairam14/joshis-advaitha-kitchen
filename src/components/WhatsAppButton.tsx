"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import * as gtag from "@/lib/gtag";

export default function WhatsAppButton() {
  const whatsappUrl =
    "https://wa.me/917893952920?text=Hi%20Advaitha%20Kitchen!%20I'd%20like%20to%20place%20an%20order.";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      onClick={() => {
        gtag.event({
          action: "click_whatsapp_floating",
          category: "engagement",
          label: "Floating WhatsApp Button"
        });
      }}
      className="fixed bottom-24 md:bottom-8 right-4 md:right-6 z-50 group"
    >
      <div className="relative">
        {/* Pulse ring */}
        <div className="absolute inset-0 bg-green-500 rounded-full animate-pulse-warm" />

        {/* Button */}
        <div className="relative flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
          <MessageCircle size={22} className="fill-white" />
          <span className="hidden md:inline font-semibold text-sm">WhatsApp Order</span>
        </div>
      </div>
    </a>
  );
}
