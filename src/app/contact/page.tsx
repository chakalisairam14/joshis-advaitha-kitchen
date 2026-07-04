"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Phone, 
  MessageCircle, 
  Camera, 
  MapPin, 
  Clock, 
  Navigation, 
  Mail, 
  ChevronRight,
  Sparkles,
  Star
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { getBusinessStatus, BusinessStatus } from "@/lib/businessStatus";
import { cn } from "@/lib/utils";
import * as gtag from "@/lib/gtag";

export default function ContactPage() {
  const [status, setStatus] = useState<BusinessStatus | null>(null);

  useEffect(() => {
    setStatus(getBusinessStatus());
    const interval = setInterval(() => {
      setStatus(getBusinessStatus());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const contactInfo = [
    {
      icon: Phone,
      label: "Call Us",
      value: "+91 78939 52920",
      link: "tel:+917893952920",
      description: "Direct line for reservations and inquiries."
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Order Now",
      link: "https://wa.me/917893952920",
      description: "Quick chat for orders and catering support."
    },
    {
      icon: Mail,
      label: "Email",
      value: "info@advaithakitchen.com",
      link: "mailto:info@advaithakitchen.com",
      description: "For corporate events and business inquiries."
    },
    {
      icon: Camera,
      label: "Instagram",
      value: "@advaithakitchen",
      link: "https://www.instagram.com/advaithakitchen",
      description: "Follow us for daily specials and updates."
    }
  ];

  const openingHours = [
    { day: "Monday - Sunday", hours: "7:00 AM – 12:00 AM" },
    { day: "Public Holidays", hours: "Open throughout the day" }
  ];

  return (
    <div className="pt-24 md:pt-32 min-h-screen bg-brand-warmBg">
      <section className="py-12 md:py-20 lg:py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="Get In Touch"
            subtitle="Contact Us"
            description="Have a question or want to book a table? We're just a message or call away. Visit us at our Ranjole location on NH-65."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
            {/* Contact Details & Info */}
            <div className="space-y-12">
              {/* Contact Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {contactInfo.map((info, i) => (
                  <motion.a
                    key={info.label}
                    href={info.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white p-6 rounded-3xl border border-brand-gold/10 shadow-lg hover:border-brand-maroon/20 hover:shadow-xl transition-all group"
                  >
                    <div className="w-12 h-12 bg-brand-maroon/5 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-brand-maroon group-hover:text-white transition-colors">
                      <info.icon size={24} />
                    </div>
                    <h4 className="text-sm font-bold text-brand-dark/40 uppercase tracking-widest mb-1">{info.label}</h4>
                    <p className="font-bold text-brand-dark text-lg mb-2">{info.value}</p>
                    <p className="text-xs text-brand-dark/50 leading-relaxed">{info.description}</p>
                  </motion.a>
                ))}

                {/* Google Review Card */}
                <motion.a
                  href="https://www.google.com/maps/place/Joshi%E2%80%99s+Advaitha+Kitchen/@17.6866177,77.6513985,17z/data=!4m8!3m7!1s0x3bceb3dc84433d4b:0x15e54c46422e72a6!8m2!3d17.6866126!4d77.6539734!9m1!1b1!16s%2Fg%2F11xs3c6yjt"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    gtag.event({
                      action: "click_write_review",
                      category: "conversion",
                      label: "Google Review Card"
                    });
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="bg-brand-maroon text-brand-cream p-6 rounded-3xl border border-brand-gold/20 shadow-lg hover:shadow-xl transition-all group col-span-1 sm:col-span-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-1 text-brand-gold">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                      <span className="ml-2 text-white font-bold text-xs">4.8 / 5.0 Rating</span>
                    </div>
                    <h4 className="text-xl font-serif font-bold text-white">Loved our traditional food?</h4>
                    <p className="text-xs text-brand-cream/60 leading-relaxed">Share your experience on Google to help travelers find us on NH-65.</p>
                  </div>
                  <div className="bg-brand-gold text-brand-dark hover:bg-white text-center py-3 px-6 rounded-sm text-xs font-bold uppercase tracking-widest transition-all duration-300 self-start sm:self-center shrink-0">
                    Write Review
                  </div>
                </motion.a>
              </div>

              {/* Opening Hours & Location */}
              <div className="bg-brand-cream border border-brand-gold/20 rounded-[40px] p-8 md:p-12 space-y-8 shadow-sm">
                 <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-brand-gold/10 pb-4">
                    <div className="flex items-center gap-3">
                      <Clock className="text-brand-maroon" size={24} />
                      <h3 className="text-2xl font-serif font-bold text-brand-dark">Opening Hours</h3>
                    </div>
                    {status && (
                      <div className={cn(
                        "inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-bold tracking-widest uppercase self-start sm:self-auto",
                        status.isOpen 
                          ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" 
                          : "bg-red-500/10 text-red-500 border-red-500/20"
                      )}>
                        <span className={cn("w-1.5 h-1.5 rounded-full", status.isOpen ? "bg-emerald-500 animate-pulse" : "bg-red-500")} />
                        <span>{status.label} • {status.statusText}</span>
                      </div>
                    )}
                  </div>
                  <div className="space-y-4">
                    {openingHours.map((item) => (
                      <div key={item.day} className="flex justify-between items-center border-b border-brand-gold/10 pb-2">
                        <span className="text-brand-dark/70 font-semibold">{item.day}</span>
                        <span className="text-brand-maroon font-bold">{item.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <MapPin className="text-brand-maroon" size={24} />
                    <h3 className="text-2xl font-serif font-bold text-brand-dark">Our Location</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white p-6 rounded-2xl border border-brand-gold/10 relative group">
                      <p className="font-bold text-brand-dark text-lg mb-3">NH-65, Ranjole, Telangana</p>
                      <p className="text-brand-dark/60 text-sm leading-relaxed mb-4">
                        Conveniently located on the Hyderabad-Mumbai highway, near Ranjole cross roads.
                      </p>
                      <a 
                        href="https://www.google.com/maps/place/Joshi%E2%80%99s+Advaitha+Kitchen/@17.6866177,77.6513985,17z/data=!3m1!4b1!4m6!3m5!1s0x3bceb3dc84433d4b:0x15e54c46422e72a6!8m2!3d17.6866126!4d77.6539734!16s%2Fg%2F11xs3c6yjt"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          gtag.event({
                            action: "click_map_directions",
                            category: "navigation",
                            label: "Contact Location Directions"
                          });
                        }}
                        className="flex items-center gap-2 text-brand-maroon font-bold text-sm uppercase tracking-widest"
                      >
                        Get Directions <Navigation size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map & Highway Directions */}
            <div className="flex flex-col gap-6 lg:h-full justify-between">
              <div className="relative flex-1 min-h-[350px] lg:min-h-[450px] w-full rounded-[40px] overflow-hidden shadow-2xl border-4 border-white bg-brand-cream">
                <iframe 
                  src="https://maps.google.com/maps?q=17.6866126,77.6539734&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                  width="100%" 
                  height="100%" 
                  className="absolute inset-0 border-0" 
                  allowFullScreen 
                  loading="lazy"
                  title="Joshi's Advaitha Kitchen Location"
                />
                {/* Visual overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-brand-maroon p-6 md:p-8 flex items-center justify-between z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-full flex items-center justify-center text-brand-gold shrink-0">
                      <Sparkles size={20} />
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm md:text-lg">Highway Stop</p>
                      <p className="text-brand-cream/60 text-xs md:text-sm">Perfect for Mumbai travel</p>
                    </div>
                  </div>
                  <ChevronRight className="text-brand-gold shrink-0" size={24} />
                </div>
              </div>

              {/* Highway Directions Note */}
              <div className="p-6 md:p-8 bg-brand-maroon rounded-3xl text-white shadow-xl shrink-0">
                <h4 className="flex items-center gap-2 font-bold uppercase tracking-widest text-xs text-brand-gold mb-3 md:mb-4">
                  <Navigation size={14} /> Travel Suggestion
                </h4>
                <p className="text-sm md:text-base lg:text-lg font-serif leading-relaxed">
                  Traveling from Hyderabad? We are a perfect breakfast or lunch stop about 120km from the city center on NH-65.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-brand-warmBg">
        <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-dark mb-8">Ready to experience authentic vegetarian dining?</h2>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a href="https://wa.me/917893952920" className="btn-gold px-12 py-5">
                    <MessageCircle size={20} />
                    WhatsApp Us Now
                </a>
                <a href="/menu" className="btn-primary px-12 py-5">
                    Explore Our Menu
                </a>
            </div>
        </div>
      </section>
    </div>
  );
}
