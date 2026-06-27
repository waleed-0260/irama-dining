"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ImagePlaceholder from "@/components/ImagePlaceholder";

export default function OurStory() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-midnight-navy overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Stacked images */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -60 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative">
              <ImagePlaceholder
                label="Colonial Bungalow Exterior"
                aspectRatio="aspect-[3/4]"
                gradient="from-midnight-navy via-navy-card to-antique-gold/30"
                className="w-full max-w-sm"
              />
              {/* Gold border accent offset */}
              <div className="absolute -bottom-3 -right-3 w-full max-w-sm h-full border border-antique-gold/30 rounded-xl -z-10" />
            </div>
            <div className="mt-4 ml-16">
              <ImagePlaceholder
                label="Bella Mural"
                aspectRatio="aspect-square"
                gradient="from-rose-copper/30 via-navy-card to-midnight-navy"
                className="w-40 h-40 border-2 border-antique-gold/20"
              />
            </div>
          </motion.div>

          {/* Right — Story text */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 60 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="flex flex-col gap-6"
          >
            <p
              className="font-cormorant text-sm tracking-[0.3em] uppercase text-antique-gold"
              style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
            >
              Our Heritage
            </p>
            <h2
              className="font-cinzel text-4xl lg:text-5xl font-bold text-ivory leading-tight"
              style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
            >
              Where Heritage<br />Breathes
            </h2>
            <div className="h-px w-16 bg-antique-gold" />
            <p
              className="font-cormorant text-xl text-muted-blue leading-relaxed"
              style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
            >
              Housed in a 1919 British colonial bungalow at the foothills of Bukit Nanas,
              Irama Dining KL is where rare Malay heirloom recipes meet a setting of quiet grandeur.
              Every detail — the arched doors, mosaic tiles, vintage chandeliers — whispers the
              elegance of Old Malaya.
            </p>
            <p
              className="font-cormorant text-lg text-muted-blue/80 leading-relaxed"
              style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
            >
              Presiding over it all is Bella — a graceful mural spirit of timeless Malay hospitality,
              watching over every table, every memory made within these walls.
            </p>
            <div className="flex flex-wrap gap-6 pt-4 border-t border-antique-gold/20">
              <div>
                <p
                  className="font-cinzel text-2xl font-bold text-antique-gold"
                  style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
                >
                  13+
                </p>
                <p className="font-inter text-xs text-muted-blue">Malaysian States</p>
              </div>
              <div className="border-l border-antique-gold/20 pl-6">
                <p
                  className="font-cinzel text-2xl font-bold text-antique-gold"
                  style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
                >
                  RM40+
                </p>
                <p className="font-inter text-xs text-muted-blue">Starting Price</p>
              </div>
              <div className="border-l border-antique-gold/20 pl-6">
                <p
                  className="font-cinzel text-2xl font-bold text-antique-gold"
                  style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
                >
                  1919
                </p>
                <p className="font-inter text-xs text-muted-blue">Est. Heritage</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
