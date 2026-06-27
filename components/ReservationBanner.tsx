"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function ReservationBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-32 bg-midnight-navy relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.08)_0%,transparent_70%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-antique-gold/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-antique-gold/30 to-transparent" />

      <div className="relative mx-auto max-w-4xl px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-6"
        >
          <p
            className="font-cormorant text-sm tracking-[0.3em] uppercase text-antique-gold"
            style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
          >
            Begin Your Evening
          </p>
          <h2
            className="font-cinzel text-5xl lg:text-6xl font-bold text-ivory text-gold-glow leading-tight"
            style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
          >
            Reserve Your Table.
          </h2>
          <p
            className="font-cormorant text-xl text-muted-blue max-w-2xl leading-relaxed"
            style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
          >
            For intimate dinners, celebrations, or private corporate gatherings
            above the Kuala Lumpur skyline.
          </p>

          <div className="flex flex-wrap gap-4 justify-center pt-2">
            <a
              href="https://wa.me/601123420200"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-antique-gold text-midnight-navy font-cinzel text-sm tracking-wider uppercase px-10 py-4 rounded-sm transition-all duration-300 hover:bg-ivory hover:shadow-2xl hover:shadow-antique-gold/30 hover:-translate-y-0.5"
              style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
            >
              Book via WhatsApp
            </a>
          </div>

          <p className="font-inter text-xs text-muted-blue">
            Private glass-ceiling dining room available · Open Tue–Sun 12PM–10PM
          </p>
        </motion.div>
      </div>
    </section>
  );
}
