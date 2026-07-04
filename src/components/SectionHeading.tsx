"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
  light?: boolean;
  center?: boolean;
}

export default function SectionHeading({
  subtitle,
  title,
  description,
  light = false,
  center = true,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`mb-12 md:mb-16 ${center ? "text-center" : ""}`}
    >
      {subtitle && (
        <p
          className={`text-sm font-semibold tracking-[0.2em] uppercase mb-3 ${
            light ? "text-brand-lightGold" : "text-brand-saffron"
          }`}
        >
          {subtitle}
        </p>
      )}
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-serif font-bold leading-tight ${
          light ? "text-white" : "text-brand-dark"
        }`}
      >
        {title}
      </h2>

      {/* Ornamental divider */}
      <div className="flex items-center justify-center gap-3 mt-5">
        <div
          className={`h-px w-12 md:w-16 ${
            light
              ? "bg-gradient-to-r from-transparent to-brand-gold"
              : "bg-gradient-to-r from-transparent to-brand-gold"
          }`}
        />
        <div className="relative">
          <div className="w-2 h-2 bg-brand-gold rounded-full" />
          <div className="absolute -inset-1 border border-brand-gold/40 rounded-full" />
        </div>
        <div
          className={`h-px w-12 md:w-16 ${
            light
              ? "bg-gradient-to-l from-transparent to-brand-gold"
              : "bg-gradient-to-l from-transparent to-brand-gold"
          }`}
        />
      </div>

      {description && (
        <p
          className={`mt-5 text-base md:text-lg max-w-2xl mx-auto leading-relaxed ${
            light ? "text-white/80" : "text-brand-dark/60"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
