"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { NavLink } from "@/types";

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-midnight-navy/95 backdrop-blur-md border-b border-antique-gold/40 shadow-lg shadow-midnight-navy/50"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between py-4">
          {/* Logo */}
          <Link
            href="/"
            className="font-cinzel text-xl font-bold tracking-widest text-antique-gold hover:text-ivory transition-colors duration-300"
            style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
          >
            Irama Dining
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative font-inter text-sm tracking-wider uppercase transition-colors duration-300 group",
                  pathname === link.href
                    ? "text-antique-gold"
                    : "text-ivory/80 hover:text-antique-gold"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-px bg-antique-gold transition-all duration-300",
                    pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                  )}
                />
              </Link>
            ))}
          </div>

          {/* Reserve CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://wa.me/601123420200"
              target="_blank"
              rel="noopener noreferrer"
              className="font-inter text-sm tracking-wider uppercase border border-antique-gold text-antique-gold px-5 py-2 rounded-sm transition-all duration-300 hover:bg-antique-gold hover:text-midnight-navy"
            >
              Reserve a Table
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-ivory p-2 transition-transform duration-300"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? (
              <X className="h-6 w-6 text-antique-gold" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-500 ease-in-out bg-midnight-navy/98 backdrop-blur-md border-b border-antique-gold/20",
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "font-inter text-sm tracking-wider uppercase py-3 border-b border-antique-gold/10 transition-colors duration-200",
                pathname === link.href ? "text-antique-gold" : "text-ivory/80 hover:text-antique-gold"
              )}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://wa.me/601123420200"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 text-center font-inter text-sm tracking-wider uppercase border border-antique-gold text-antique-gold px-5 py-2.5 rounded-sm hover:bg-antique-gold hover:text-midnight-navy transition-all duration-300"
          >
            Reserve a Table
          </a>
        </div>
      </div>
    </nav>
  );
}
