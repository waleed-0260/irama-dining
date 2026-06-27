"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface SetMenuOption {
  title: string;
  price: string;
  description: string;
  note?: string;
}

const setMenuOptions: SetMenuOption[] = [
  {
    title: "Set for 2",
    price: "RM128 / pax",
    description: "An intimate curated multi-course experience. Romantic candle-light arrangement available.",
    note: "RM199 with table decoration",
  },
  {
    title: "Set for 4",
    price: "From RM96 / pax",
    description: "Multi-course sharing menu drawing from all Malaysian states. Perfect for family gatherings.",
  },
  {
    title: "Corporate Dining",
    price: "Custom",
    description: "Exclusive use of the glass-ceiling private dining room with a tailored menu crafted for your event.",
  },
];

export default function SetMenuSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-navy-card">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <p
            className="font-cormorant text-sm tracking-[0.3em] uppercase text-antique-gold mb-3"
            style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
          >
            Curated Experiences
          </p>
          <h2
            className="font-cinzel text-4xl lg:text-5xl font-bold text-ivory"
            style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
          >
            Set Menu Packages
          </h2>
          <div className="h-px w-16 bg-antique-gold mx-auto mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {setMenuOptions.map((option, i) => (
            <motion.div
              key={option.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
              className="relative flex flex-col bg-midnight-navy border border-antique-gold/20 hover:border-antique-gold/50 rounded-xl p-8 transition-all duration-500 hover:shadow-xl hover:shadow-antique-gold/10"
            >
              <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-antique-gold to-transparent" />
              <h3
                className="font-cinzel text-xl font-bold text-ivory mb-2"
                style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
              >
                {option.title}
              </h3>
              <p
                className="font-cinzel text-2xl font-bold text-antique-gold mb-4"
                style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
              >
                {option.price}
              </p>
              <p
                className="font-cormorant text-base text-muted-blue leading-relaxed flex-1"
                style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
              >
                {option.description}
              </p>
              {option.note && (
                <p className="font-inter text-xs text-antique-gold/60 mt-3 italic">{option.note}</p>
              )}
              <a
                href="https://wa.me/601123420200"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center border border-antique-gold/40 text-antique-gold font-cinzel text-xs tracking-wider uppercase py-2.5 px-4 rounded-sm transition-all duration-300 hover:bg-antique-gold hover:text-midnight-navy"
                style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
              >
                Enquire via WhatsApp
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
