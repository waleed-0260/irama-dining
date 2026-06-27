"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import ImagePlaceholder from "@/components/ImagePlaceholder";

interface Particle {
  id: number;
  left: string;
  delay: string;
  duration: string;
  size: string;
  opacity: string;
}

const particles: Particle[] = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${Math.floor((i * 4.2 + 3) % 100)}%`,
  delay: `${((i * 1.3) % 7).toFixed(1)}s`,
  duration: `${(8 + (i * 1.7) % 8).toFixed(1)}s`,
  size: `${2 + (i % 3)}px`,
  opacity: `${(0.3 + (i % 5) * 0.1).toFixed(1)}`,
}));

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-midnight-navy">
      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {particles.map((p) => (
          <span
            key={p.id}
            className="particle"
            style={{
              left: p.left,
              bottom: "0",
              animationDelay: p.delay,
              animationDuration: p.duration,
              width: p.size,
              height: p.size,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.05)_0%,transparent_65%)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 w-full pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Editorial text */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            <motion.p
              variants={fadeUp}
              className="font-cormorant text-sm tracking-[0.3em] uppercase text-antique-gold"
              style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
            >
              Est. Old Malaya, 2022
            </motion.p>

            <motion.div variants={fadeUp}>
              <h1
                className="font-cinzel leading-none tracking-wide"
                style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
              >
                <span className="block text-5xl sm:text-6xl lg:text-7xl font-bold text-ivory">
                  Classical Malay
                </span>
                <span className="block text-5xl sm:text-6xl lg:text-7xl font-bold text-antique-gold text-gold-glow">
                  Dining
                </span>
              </h1>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="font-inter text-lg text-ivory/70 max-w-md leading-relaxed"
            >
              Heirloom recipes. Colonial heritage.<br />
              KL Tower at your table.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 bg-antique-gold text-midnight-navy font-cinzel text-sm tracking-wider uppercase px-7 py-3.5 rounded-sm transition-all duration-300 hover:bg-ivory hover:shadow-xl hover:shadow-antique-gold/30 hover:-translate-y-0.5"
                style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
              >
                Explore Menu
              </Link>
              <a
                href="https://wa.me/601123420200"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-ivory/50 text-ivory font-cinzel text-sm tracking-wider uppercase px-7 py-3.5 rounded-sm transition-all duration-300 hover:border-antique-gold hover:text-antique-gold hover:-translate-y-0.5"
                style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
              >
                Reserve via WhatsApp
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              className="flex gap-8 pt-4 border-t border-antique-gold/20"
            >
              <div>
                <p className="font-cinzel text-2xl font-bold text-antique-gold" style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}>4.6★</p>
                <p className="font-inter text-xs text-muted-blue">914 Reviews</p>
              </div>
              <div className="border-l border-antique-gold/20 pl-8">
                <p className="font-cinzel text-2xl font-bold text-antique-gold" style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}>1919</p>
                <p className="font-inter text-xs text-muted-blue">Heritage Building</p>
              </div>
              <div className="border-l border-antique-gold/20 pl-8">
                <p className="font-cinzel text-2xl font-bold text-antique-gold" style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}>Halal</p>
                <p className="font-inter text-xs text-muted-blue">Certified</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — Image placeholder */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="relative"
          >
            <div className="relative">
              <ImagePlaceholder
                label="KL Tower View Dining Room"
                aspectRatio="aspect-[3/4]"
                gradient="from-navy-card via-rose-copper/20 to-antique-gold/40"
                className="rounded-2xl w-full max-w-md mx-auto lg:ml-auto"
              />
              {/* Floating accent card */}
              <div className="absolute -bottom-6 -left-6 bg-navy-card border border-antique-gold/30 rounded-xl p-4 shadow-xl">
                <p
                  className="font-cormorant text-sm italic text-antique-gold"
                  style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
                >
                  "A moment in good ol&apos; Malaya"
                </p>
                <p className="font-inter text-xs text-muted-blue mt-1">— TripAdvisor, 2024</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
