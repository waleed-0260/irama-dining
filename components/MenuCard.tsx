"use client";

import React from "react";
import { Plus } from "lucide-react";
import { MenuItem } from "@/types";
import { Badge } from "@/components/ui/badge";
import ImagePlaceholder from "@/components/ImagePlaceholder";

interface MenuCardProps {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
}

export default function MenuCard({ item, onAdd }: MenuCardProps) {
  return (
    <div className="group relative flex flex-col bg-navy-card rounded-xl overflow-hidden border border-antique-gold/10 hover:border-antique-gold/40 transition-all duration-500 hover:shadow-lg hover:shadow-antique-gold/10">
      {/* Gold top accent */}
      <div className="h-0.5 w-full bg-gradient-to-r from-antique-gold via-rose-copper to-transparent" />

      {/* Image */}
      <div className="relative overflow-hidden">
        <ImagePlaceholder
          label={item.imageLabel}
          aspectRatio="aspect-[4/3]"
          gradient="from-midnight-navy via-navy-card to-rose-copper/30"
          className="rounded-none transition-transform duration-700 group-hover:scale-105"
        />
        {item.isSignature && (
          <div className="absolute top-3 right-3">
            <Badge variant="default" className="text-[10px] tracking-wider uppercase">
              Signature
            </Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <div>
          <h3
            className="font-cinzel text-base font-semibold text-ivory leading-snug mb-1"
            style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
          >
            {item.name}
          </h3>
          {item.nameMalay && (
            <p
              className="font-cormorant text-sm italic text-antique-gold/70 mb-1"
              style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
            >
              {item.nameMalay}
            </p>
          )}
          <p
            className="font-cormorant text-sm text-muted-blue leading-relaxed"
            style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
          >
            {item.description}
          </p>
        </div>

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-antique-gold/10">
          <span className="font-cinzel text-lg font-bold text-antique-gold" style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}>
            {item.price !== null ? `RM ${item.price}` : "Market Price"}
          </span>
          <button
            onClick={() => onAdd(item)}
            className="group/btn inline-flex items-center gap-1.5 bg-rose-copper/20 hover:bg-rose-copper text-rose-copper hover:text-ivory border border-rose-copper/40 hover:border-rose-copper px-3 py-1.5 rounded text-xs font-inter tracking-wider uppercase transition-all duration-300"
          >
            <Plus className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:rotate-90" />
            Add to Order
          </button>
        </div>
      </div>
    </div>
  );
}
