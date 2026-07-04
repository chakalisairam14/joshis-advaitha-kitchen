"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Leaf, Award, Users, Heart, Sparkles, MapPin, CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, ease: "easeOut" as const },
};

export default function AboutPage() {
  return (
    <div className="pt-24 md:pt-32 flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-brand-maroon">
        <div className="absolute inset-0 pattern-dots opacity-10" />
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4">Our Story</h1>
            <div className="flex items-center justify-center gap-3">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-brand-gold" />
              <Leaf className="text-brand-gold" size={24} />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-brand-gold" />
            </div>
            <p className="mt-6 text-brand-cream/80 max-w-2xl mx-auto font-light text-lg">
              Inheriting generations of culinary wisdom to bring you the finest pure vegetarian flavors on NH-65.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-brand-warmBg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp} className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/assets/interior4.jpg"
                alt="Traditional cooking"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-brand-dark/10" />
            </motion.div>

            <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
              <SectionHeading
                title="Traditional Hospitality, Modern Excellence"
                subtitle="Philosophy"
                center={false}
              />
              <p className="text-brand-dark/70 text-lg leading-relaxed mb-6">
                Joshi&apos;s Advaitha Kitchen was born out of a desire to provide travelers and families on the Hyderabad-Mumbai highway with food that doesn&apos;t just satiate hunger but warms the heart. 
              </p>
              <div className="space-y-4">
                {[
                  "Pure Vegetarian Integrity in every ingredient.",
                  "Authentic Traditional Recipes passed down through generations.",
                  "High Standards of Hygiene with fully modernized sanitization.",
                  "Warm Welcoming Ambience that feels like a quiet sanctuary.",
                  "Fast Service without compromising on quality for highway travelers.",
                  "Traveler Comfort: Ample secure parking and clean premium washroom facilities on NH-65."
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <div className="mt-1 flex-shrink-0">
                      <CheckCircle2 className="text-brand-saffron" size={20} />
                    </div>
                    <p className="font-semibold text-brand-dark/80">{point}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-20 bg-brand-cream relative">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Our Core Values" subtitle="What Guides Us" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Devotional Quality",
                text: "We view food as 'Prasadam' — something to be prepared with devotion, love, and purity."
              },
              {
                icon: Award,
                title: "Premium Standards",
                text: "Every dish that leaves our kitchen must meet the highest standards of taste and presentation."
              },
              {
                icon: Users,
                title: "Family First",
                text: "We've designed our dining experience to be a safe, comfortable, and joyful space for families of all generations."
              },
              {
                icon: Sparkles,
                title: "Traditional Roots",
                text: "While we use modern equipment, our recipes and spice blends remain strictly traditional."
              },
              {
                icon: Leaf,
                title: "Farm to Table",
                text: "We source our vegetables and dairy locally, ensuring maximum freshness and supporting our community."
              },
              {
                icon: MapPin,
                title: "Strategic Comfort",
                text: "Being on NH-65, we provide much-needed rest and refreshment to the weary traveler."
              }
            ].map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-warm p-8 text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-maroon/5 rounded-full mb-6">
                  <value.icon className="text-brand-maroon" size={32} />
                </div>
                <h3 className="text-xl font-serif font-bold text-brand-dark mb-4">{value.title}</h3>
                <p className="text-brand-dark/60 leading-relaxed">{value.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Kitchen Section */}
      <section className="py-20 bg-brand-dark text-brand-cream relative overflow-hidden">
        <div className="absolute inset-0 pattern-bg opacity-10" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Our Kitchen, Our Pride</h2>
            <p className="text-brand-cream/60 max-w-3xl mx-auto text-lg leading-relaxed mb-12">
              Step into a space where hygiene meets heritage. Our kitchen is where our master chefs transform simple, fresh vegetables into extraordinary culinary experiences. We follow strict traditional methods, roasting our own spices and slow-cooking our gravies to extract deep, rich flavors.
            </p>
            <Link href="/menu" className="btn-gold">
              Explore Our Menu
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

// Minimal Link component
interface CustomLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

const Link = ({ href, children, className }: CustomLinkProps) => (
  <a href={href} className={className || ""}>
    {children}
  </a>
);
