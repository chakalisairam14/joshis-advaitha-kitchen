"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Users, Clock, User, Phone, MessageSquare, Send, Sparkles } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import * as gtag from "@/lib/gtag";

export default function ReservationsPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    requests: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const { name, phone } = formData;
    if (!name.trim() || !/^[a-zA-Z\s]+$/.test(name.trim())) {
      alert("Name can only contain letters and spaces.");
      return;
    }
    
    if (!phone.trim() || !/^\d+$/.test(phone.trim())) {
      alert("Phone number can only contain numbers.");
      return;
    }
    
    if (phone.length < 10 || phone.length > 12) {
      alert("Please enter a valid 10 to 12 digit phone number.");
      return;
    }
    
    gtag.event({
      action: "submit_reservation",
      category: "conversion",
      label: `Guests: ${formData.guests}`,
      value: parseInt(formData.guests) || 1,
    });

    const message = `Hi Advaitha Kitchen! I'd like to book a table:
Name: ${formData.name}
Phone: ${formData.phone}
Date: ${formData.date}
Time: ${formData.time}
Guests: ${formData.guests}
Special Requests: ${formData.requests || "None"}`;

    const whatsappUrl = `https://wa.me/917893952920?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    if (name === "name") {
      const filtered = value.replace(/[^a-zA-Z\s]/g, "");
      setFormData(prev => ({ ...prev, name: filtered }));
      return;
    }
    
    if (name === "phone") {
      const filtered = value.replace(/[^0-9]/g, "");
      setFormData(prev => ({ ...prev, phone: filtered }));
      return;
    }
    
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="pt-24 md:pt-32 min-h-screen bg-brand-warmBg">
      <section className="py-12 md:py-20 lg:py-28 relative overflow-hidden">
        {/* Decorative bg element */}
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-brand-gold/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
          <SectionHeading
            title="Book Your Table"
            subtitle="Reservations"
            description="Reserve your preferred spot at Advaitha Kitchen. Ideal for family dinners, highway rests, or celebrations."
          />

          <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-5 gap-12 mt-8">
            {/* Info Panel */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-8"
            >
              <div className="bg-brand-maroon text-white p-8 rounded-3xl shadow-xl space-y-6">
                <h3 className="text-2xl font-serif font-bold text-brand-gold">Booking Information</h3>
                <p className="text-brand-cream/70 text-sm leading-relaxed">
                  For groups larger than 15 people or for banquet hall events, please contact us directly via call or WhatsApp.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-brand-gold">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest opacity-60">Call Us</p>
                      <p className="font-bold">+91 78939 52920</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-brand-gold">
                      <Clock size={18} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest opacity-60">Best Time to Call</p>
                      <p className="font-bold">9:00 AM – 9:00 PM</p>
                    </div>
                  </div>
                </div>
                
                <div className="pt-6 border-t border-brand-gold/20 flex items-center gap-3">
                  <Sparkles className="text-brand-gold" size={20} />
                  <p className="text-brand-gold font-serif italic text-lg">Hassle-free highway dining</p>
                </div>
              </div>

              <div className="p-8 bg-brand-cream border border-brand-gold/10 rounded-3xl">
                <h4 className="font-bold text-brand-dark mb-4 uppercase tracking-widest text-xs">Note</h4>
                <p className="text-sm text-brand-dark/60 leading-relaxed italic">
                  &ldquo;Your reservation will be confirmed via a personal message on WhatsApp after our team reviews the availability.&rdquo;
                </p>
              </div>
            </motion.div>

            {/* Form Panel */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <form onSubmit={handleSubmit} className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-brand-gold/5 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-dark/60 flex items-center gap-2">
                      <User size={14} className="text-brand-gold" /> Full Name
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Rajesh Kumar"
                      className="w-full px-4 py-3 rounded-xl border border-brand-gold/20 focus:border-brand-maroon focus:ring-1 focus:ring-brand-maroon outline-none transition-all text-brand-dark bg-brand-cream/20"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-dark/60 flex items-center gap-2">
                      <Phone size={14} className="text-brand-gold" /> Phone Number
                    </label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 9876543210"
                      className="w-full px-4 py-3 rounded-xl border border-brand-gold/20 focus:border-brand-maroon focus:ring-1 focus:ring-brand-maroon outline-none transition-all text-brand-dark bg-brand-cream/20"
                    />
                  </div>

                  {/* Date */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-dark/60 flex items-center gap-2">
                      <Calendar size={14} className="text-brand-gold" /> Date
                    </label>
                    <input
                      required
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-brand-gold/20 focus:border-brand-maroon focus:ring-1 focus:ring-brand-maroon outline-none transition-all text-brand-dark bg-brand-cream/20"
                    />
                  </div>

                  {/* Time */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-dark/60 flex items-center gap-2">
                      <Clock size={14} className="text-brand-gold" /> Preferred Time
                    </label>
                    <input
                      required
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-brand-gold/20 focus:border-brand-maroon focus:ring-1 focus:ring-brand-maroon outline-none transition-all text-brand-dark bg-brand-cream/20"
                    />
                  </div>
                </div>

                {/* Guests */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-dark/60 flex items-center gap-2">
                    <Users size={14} className="text-brand-gold" /> Number of Guests
                  </label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-brand-gold/20 focus:border-brand-maroon focus:ring-1 focus:ring-brand-maroon outline-none transition-all text-brand-dark bg-brand-cream/20 appearance-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                    ))}
                    <option value="10+">More than 10</option>
                  </select>
                </div>

                {/* Special Requests */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-dark/60 flex items-center gap-2">
                    <MessageSquare size={14} className="text-brand-gold" /> Special Requests (Optional)
                  </label>
                  <textarea
                    name="requests"
                    value={formData.requests}
                    onChange={handleChange}
                    placeholder="e.g. Birthday celebration, window seat, high-chair needed..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-brand-gold/20 focus:border-brand-maroon focus:ring-1 focus:ring-brand-maroon outline-none transition-all text-brand-dark bg-brand-cream/20 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary flex items-center justify-center gap-2 py-4 shadow-lg shadow-brand-maroon/20"
                >
                  <Send size={18} />
                  Book via WhatsApp
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
