import React from "react";
import Link from "next/link";

export default function MenuBanner() {
  return (
    <section className="py-20 bg-gradient-to-r from-rose-copper via-rose-copper/80 to-midnight-navy overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Left */}
          <div className="max-w-xl">
            <h2
              className="font-cinzel text-4xl lg:text-5xl font-bold text-ivory leading-tight"
              style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
            >
              A Journey Through<br />Malaysian States.
            </h2>
          </div>

          {/* Right */}
          <div className="flex flex-col items-center lg:items-end gap-6 max-w-sm text-right">
            <p className="font-inter text-ivory/80 leading-relaxed text-sm lg:text-base">
              From the lemak-rich kitchens of Kelantan to the bold sambal traditions of Johor,
              our menu is a curated journey through Malaysia's most treasured culinary states.
              Every dish carries a story.
            </p>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 border border-ivory text-ivory font-cinzel text-sm tracking-wider uppercase px-7 py-3 rounded-sm transition-all duration-300 hover:bg-ivory hover:text-midnight-navy"
              style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
            >
              View Full Menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
