"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ReviewCard } from "@/types";

const reviews: ReviewCard[] = [
  {
    quote:
      "Brilliant staff, colonial building and location was immersive — the standard of food was next level.",
    author: "TripAdvisor Diner",
    source: "TripAdvisor",
    rating: 5,
  },
  {
    quote:
      "Beautiful retro restaurant. A moment in good ol' Malaya. Worth every visit.",
    author: "TripAdvisor Diner",
    source: "TripAdvisor",
    rating: 5,
  },
  {
    quote:
      "Amazing view of KL Tower. The coconut-based dishes were fragrant and perfectly balanced.",
    author: "Google Reviewer",
    source: "Google Review",
    rating: 5,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: rating }).map((_, i) => (
        <span key={i} className="text-antique-gold text-sm">★</span>
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-midnight-navy">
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
            Guest Voices
          </p>
          <h2
            className="font-cinzel text-4xl lg:text-5xl font-bold text-ivory"
            style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
          >
            Kata Mereka
          </h2>
          <div className="h-px w-16 bg-antique-gold mx-auto mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: i * 0.15 }}
              className="relative flex flex-col bg-navy-card border-l-4 border-rose-copper rounded-r-xl rounded-tl-xl p-7 shadow-lg"
            >
              {/* Large quote mark */}
              <span
                className="absolute top-4 right-6 font-cormorant text-6xl text-antique-gold/15 leading-none select-none"
                aria-hidden="true"
                style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
              >
                &ldquo;
              </span>

              <StarRating rating={review.rating} />

              <p
                className="font-cormorant text-lg italic text-ivory/90 leading-relaxed mt-4 flex-1"
                style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
              >
                &ldquo;{review.quote}&rdquo;
              </p>

              <div className="mt-5 pt-4 border-t border-antique-gold/10">
                <p className="font-inter text-sm text-ivory font-medium">{review.author}</p>
                <p className="font-inter text-xs text-muted-blue mt-0.5">{review.source}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-center font-inter text-sm text-muted-blue mt-10"
        >
          4.6★ average from 914 Google reviews
        </motion.p>
      </div>
    </section>
  );
}
