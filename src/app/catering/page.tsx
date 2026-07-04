"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, CheckCircle2, Star, Users, Music, UtensilsCrossed, CalendarDays, Heart, Sparkles } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

export default function CateringPage() {
  const services = [
    {
      title: "Weddings & Receptions",
      icon: Heart,
      description: "A grand traditional vegetarian spread for your special day. We handle everything from menu planning to live counters.",
    },
    {
      title: "Corporate Events",
      icon: Users,
      description: "Professional catering for meetings, seminars, and office celebrations with a focus on quick service and refined taste.",
    },
    {
      title: "Birthday & Private Parties",
      icon: Music,
      description: "Make your personal celebrations memorable with our customized menus that cater to all age groups.",
    },
    {
      title: "Religious Functions",
      icon: Sparkles,
      description: "Dedicated pure vegetarian catering for poojas, housewarmings, and other traditional ceremonies.",
    },
  ];

  return (
    <div className="pt-24 md:pt-32 min-h-screen bg-brand-warmBg">
      <section className="py-12 md:py-20 lg:py-28 relative">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="Catering & Events"
            subtitle="Premium Services"
            description="Bring the authentic flavors and warm hospitality of Advaitha Kitchen to your special occasions. We cater to groups of all sizes with a promise of purity and taste."
          />

          {/* Hero Banner for Catering */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[300px] md:h-[500px] rounded-[40px] overflow-hidden mb-20 shadow-2xl"
          >
            <Image
              src="/assets/interior5.jpg"
              alt="Catering event setup"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/80 via-brand-dark/40 to-transparent flex flex-col justify-center p-8 md:p-16">
              <div className="max-w-xl space-y-4">
                <span className="inline-block px-4 py-1 bg-brand-gold text-brand-dark font-bold text-xs uppercase tracking-widest rounded-full">Bespoke Catering</span>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-white leading-tight">Elevate Your Celebrations</h2>
                <p className="text-brand-cream/80 text-lg">From intimate family dinners to grand highway events, we bring the best of veg cuisine to you.</p>
              </div>
            </div>
          </motion.div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-brand-gold/10 shadow-lg flex flex-col md:flex-row gap-6 items-start"
              >
                <div className="w-16 h-16 bg-brand-maroon/5 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <service.icon className="text-brand-maroon" size={28} />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-serif font-bold text-brand-dark">{service.title}</h3>
                  <p className="text-brand-dark/60 leading-relaxed text-sm">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Why Advaitha Catering */}
          <div className="bg-brand-cream rounded-3xl p-8 md:p-16 border-2 border-brand-gold/5 flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1 space-y-8">
              <SectionHeading 
                title="The Advaitha Advantage" 
                subtitle="Why Choose Us" 
                center={false} 
              />
              <div className="space-y-4">
                {[
                  "Customized menus tailored to your cultural preferences.",
                  "Professional uniformed staff with warm hospitality.",
                  "Strict adherence to hygiene and cleanliness standards.",
                  "Eco-friendly serving options available on request.",
                  "Competitive pricing with no compromise on raw material quality."
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="text-brand-saffron" size={20} />
                    <span className="font-semibold text-brand-dark/80">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex-1 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-white p-6 rounded-2xl text-center space-y-2 shadow-sm border border-brand-gold/5">
                  <UtensilsCrossed className="text-brand-maroon mx-auto" size={32} />
                  <p className="font-bold text-brand-dark text-lg">Fresh Food</p>
                  <p className="text-xs text-brand-dark/40 uppercase tracking-widest font-bold">On-Site Cooking</p>
                </div>
                <div className="bg-white p-6 rounded-2xl text-center space-y-2 shadow-sm border border-brand-gold/5">
                  <Star className="text-brand-gold mx-auto" size={32} />
                  <p className="font-bold text-brand-dark text-lg">Certified</p>
                  <p className="text-xs text-brand-dark/40 uppercase tracking-widest font-bold">Quality Assured</p>
                </div>
              </div>
              <div className="space-y-4 translate-y-8">
                <div className="bg-white p-6 rounded-2xl text-center space-y-2 shadow-sm border border-brand-gold/5">
                  <Users className="text-brand-saffron mx-auto" size={32} />
                  <p className="font-bold text-brand-dark text-lg">1000+</p>
                  <p className="text-xs text-brand-dark/40 uppercase tracking-widest font-bold">Capacity</p>
                </div>
                <div className="bg-white p-6 rounded-2xl text-center space-y-2 shadow-sm border border-brand-gold/5">
                  <CalendarDays className="text-brand-maroon mx-auto" size={32} />
                  <p className="font-bold text-brand-dark text-lg">15+</p>
                  <p className="text-xs text-brand-dark/40 uppercase tracking-widest font-bold">Menus Available</p>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry CTA */}
          <div className="mt-20 text-center space-y-8">
            <h3 className="text-2xl md:text-4xl font-serif font-bold text-brand-dark">Planning an event? Let&apos;s talk!</h3>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a 
                href="https://wa.me/917893952920?text=Hi!%20I'm%20interested%20in%20catering%20services%20for%20an%20event."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold px-12 py-5"
              >
                <MessageCircle size={20} />
                Send Catering Inquiry
              </a>
              <a href="tel:+917893952920" className="btn-outline px-12 py-5">
                Call for Consultation
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
