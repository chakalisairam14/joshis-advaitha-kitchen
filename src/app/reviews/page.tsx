"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, MessageCircle, Camera, Quote, ThumbsUp, MapPin, Sparkles } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { reviewsData } from "@/data/reviews";

export default function ReviewsPage() {
  return (
    <div className="pt-24 md:pt-32 min-h-screen bg-brand-warmBg">
      <section className="py-12 md:py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-10" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <SectionHeading
            title="Guest Experiences"
            subtitle="Testimonials"
            description="Our guests are at the heart of everything we do. Here's what some of our regulars and travelers have to say about their time at Advaitha Kitchen."
          />

          {/* Review Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {reviewsData.map((review) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 }}
                className="bg-white p-8 rounded-3xl border border-brand-gold/10 shadow-lg relative h-full flex flex-col group hover:border-brand-gold/30 transition-all duration-400"
              >
                <div className="absolute top-6 right-8 text-brand-gold/10 group-hover:text-brand-gold/20 transition-colors">
                  <Quote size={40} />
                </div>
                
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star 
                      key={idx} 
                      size={16} 
                      className={idx < review.rating ? "text-brand-saffron fill-brand-saffron" : "text-brand-gold/20"} 
                    />
                  ))}
                </div>

                <p className="text-brand-dark/70 text-base leading-relaxed italic font-serif flex-1 mb-8">
                  &ldquo;{review.text}&rdquo;
                </p>

                <div className="pt-6 border-t border-brand-gold/5 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-brand-dark text-lg">{review.name}</h4>
                    <p className="text-xs text-brand-dark/40 font-semibold tracking-widest">{review.date}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="px-3 py-1 bg-brand-maroon/5 text-brand-maroon text-[10px] font-bold rounded-full uppercase tracking-widest border border-brand-maroon/10">
                      {review.highlight}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Social Proof Section */}
          <div className="bg-brand-dark rounded-[40px] p-8 md:p-16 text-center space-y-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full pattern-bg opacity-10" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <SectionHeading title="Join the Community" subtitle="Share Your Experience" light center />
              <p className="text-brand-cream/70 text-lg leading-relaxed">
                Had a memorable meal? We&apos;d love to hear from you! Your reviews help us serve you better and guide fellow travelers to the best vegetarian experience on NH-65.
              </p>
              
              <div className="flex flex-wrap justify-center gap-6 pt-4">
                <a 
                  href="https://www.instagram.com/advaithakitchen" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-gradient-to-tr from-pink-600 via-purple-600 to-yellow-500 text-white px-8 py-3 rounded-full hover:scale-105 transition-all shadow-xl"
                >
                  <Camera size={20} />
                  <span>Instagram</span>
                </a>
                <a 
                  href="https://wa.me/917893952920?text=Hi!%20I%20just%20had%20an%20amazing%20meal%20at%20Advaitha%20Kitchen.%20Here's%20my%20feedback..." 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-green-600 text-white px-8 py-3 rounded-full hover:scale-105 transition-all shadow-xl"
                >
                  <MessageCircle size={20} />
                  <span>WhatsApp feedback</span>
                </a>
              </div>
            </div>
          </div>

          {/* Common Feedback Themes */}
          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Sparkles, label: "Hygienic", value: "100%" },
              { icon: ThumbsUp, label: "Fresh Food", value: "Daily" },
              { icon: MapPin, label: "Highway Stop", value: "Best rated" },
              { icon: ThumbsUp, label: "Service", value: "Quick" },
            ].map((theme) => (
              <div key={theme.label} className="text-center p-6 bg-brand-cream border border-brand-gold/10 rounded-2xl">
                <theme.icon className="mx-auto text-brand-maroon mb-3" size={32} />
                <p className="text-2xl font-serif font-bold text-brand-maroon">{theme.value}</p>
                <p className="text-xs font-bold text-brand-dark/40 uppercase tracking-[0.2em]">{theme.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
