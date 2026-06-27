"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ImagePlaceholder from "@/components/ImagePlaceholder";

interface AmbianceImage {
  label: string;
  gradient: string;
  className: string;
}

const images: AmbianceImage[] = [
  {
    label: "The Dining Hall",
    gradient: "from-midnight-navy via-antique-gold/20 to-navy-card",
    className: "row-span-2",
  },
  {
    label: "KL Tower at Dusk",
    gradient: "from-navy-card via-rose-copper/30 to-antique-gold/40",
    className: "",
  },
  {
    label: "Glass Ceiling Room",
    gradient: "from-midnight-navy to-antique-gold/30",
    className: "",
  },
  {
    label: "Bella Mural",
    gradient: "from-rose-copper/20 via-navy-card to-midnight-navy",
    className: "",
  },
  {
    label: "Candlelight Table",
    gradient: "from-antique-gold/20 via-navy-card to-midnight-navy",
    className: "",
  },
];

export default function AmbianSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-midnight-navy overflow-hidden">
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
            The Experience
          </p>
          <h2
            className="font-cinzel text-4xl lg:text-5xl font-bold text-ivory"
            style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
          >
            Suasana Irama
          </h2>
          <div className="h-px w-16 bg-antique-gold mx-auto mt-4" />
        </motion.div>

        {/* Asymmetric mosaic grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px]">
          {/* Large left image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0 }}
            className="row-span-2 group relative overflow-hidden rounded-xl cursor-pointer"
          >
            <div
              className={`h-full bg-gradient-to-br ${images[0].gradient} transition-transform duration-700 group-hover:scale-105`}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-navy/60 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-antique-gold/0 group-hover:bg-antique-gold/10 transition-colors duration-500" />
              <div className="absolute bottom-4 left-4 right-4">
                <p
                  className="font-cormorant text-base italic text-ivory/80"
                  style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
                >
                  {images[0].label}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Remaining images */}
          {images.slice(1).map((img, i) => (
            <motion.div
              key={img.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
                delay: (i + 1) * 0.1,
              }}
              className="group relative overflow-hidden rounded-xl cursor-pointer"
            >
              <div
                className={`h-full bg-gradient-to-br ${img.gradient} transition-transform duration-700 group-hover:scale-105`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-navy/60 via-transparent to-transparent" />
                <div className="absolute inset-0 bg-antique-gold/0 group-hover:bg-antique-gold/10 transition-colors duration-500" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p
                    className="font-cormorant text-sm italic text-ivory/80"
                    style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
                  >
                    {img.label}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
