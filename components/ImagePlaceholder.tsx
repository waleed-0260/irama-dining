import React from "react";
import { cn } from "@/lib/utils";

interface ImagePlaceholderProps {
  label: string;
  className?: string;
  aspectRatio?: string;
  gradient?: string;
}

export default function ImagePlaceholder({
  label,
  className,
  aspectRatio = "aspect-[4/3]",
  gradient = "from-midnight-navy via-navy-card to-rose-copper/40",
}: ImagePlaceholderProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl bg-gradient-to-br",
        gradient,
        aspectRatio,
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-midnight-navy/70 via-transparent to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <span
          className="font-cormorant text-center text-base italic leading-snug text-ivory/70"
          style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
        >
          {label}
        </span>
      </div>
      {/* Decorative corner accent */}
      <div className="absolute bottom-0 left-0 h-0.5 w-1/3 bg-antique-gold/50" />
      <div className="absolute left-0 top-0 h-1/3 w-0.5 bg-antique-gold/50" />
    </div>
  );
}
