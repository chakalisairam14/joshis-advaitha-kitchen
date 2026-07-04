"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X, Filter } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { galleryData, GalleryImage } from "@/data/gallery";

export default function GalleryPage() {
  const [filter, setFilter] = useState<string>("all");
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const categories = ["all", "food", "interior", "ambience", "events"];

  const filteredImages = galleryData.filter(
    (img) => filter === "all" || img.category === filter
  );

  return (
    <div className="pt-24 md:pt-32 min-h-screen bg-brand-warmBg">
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="Our Gallery"
            subtitle="Visual Journey"
            description="Take a visual tour of Advaitha Kitchen — our signature dishes, serene interiors, and the warm welcome that awaits you."
          />

          {/* Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-12">
            <Filter size={20} className="text-brand-maroon/40 mr-2 hidden md:block" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                  filter === cat
                    ? "bg-brand-maroon text-white shadow-lg"
                    : "bg-white text-brand-dark/60 hover:bg-brand-maroon/5 border border-brand-gold/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <motion.div 
            layout
            className="masonry-grid"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((img) => (
                <motion.div
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-md card-warm"
                  onClick={() => setSelectedImage(img)}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-brand-dark/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center">
                    <Maximize2 className="text-brand-gold mb-3" size={32} />
                    <p className="text-white font-serif font-bold text-lg mb-1">{img.alt}</p>
                    <p className="text-brand-gold/80 text-xs uppercase tracking-widest font-bold">{img.category}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brand-dark/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-4 right-4 md:top-8 md:right-8 text-white hover:text-brand-gold transition-colors z-[110]"
              onClick={() => setSelectedImage(null)}
            >
              <X size={40} />
            </motion.button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl max-h-[90vh] w-full h-full flex items-center justify-center p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-full">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              
              <div className="absolute bottom-[-60px] left-0 right-0 text-center">
                <h3 className="text-white font-serif text-2xl font-bold mb-1">{selectedImage.alt}</h3>
                <p className="text-brand-gold/80 uppercase tracking-widest text-sm font-bold">{selectedImage.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Decorative text */}
      <div className="py-12 flex justify-center opacity-20">
        <p className="text-7xl md:text-9xl font-serif font-bold text-brand-dark pointer-events-none select-none">ADVAITHA</p>
      </div>
    </div>
  );
}
