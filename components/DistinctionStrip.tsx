"use client";

import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface DistinctionItem {
  icon: string;
  title: string;
  subtitle: string;
}

const items: DistinctionItem[] = [
  { icon: "🏛", title: "1919 Colonial Heritage", subtitle: "British Bungalow, Old Malaya" },
  { icon: "⭐", title: "4.6★ — 914 Reviews", subtitle: "Google Verified Rating" },
  { icon: "🕌", title: "Premium Halal Certified", subtitle: "Every dish, every visit" },
  { icon: "🍽", title: "Private Dining Room", subtitle: "Glass-ceiling with KL Tower views" },
];

export default function DistinctionStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="bg-antique-gold py-12 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-midnight-navy/20">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              className="flex flex-col items-center text-center px-6 py-2"
            >
              <span className="text-3xl mb-3">{item.icon}</span>
              <h3
                className="font-cinzel text-sm font-bold text-midnight-navy tracking-wide leading-snug"
                style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
              >
                {item.title}
              </h3>
              <p className="font-inter text-xs text-midnight-navy/70 mt-1">{item.subtitle}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
