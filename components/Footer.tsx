import React from "react";
import Link from "next/link";
import { Share2, Link2, MapPin, Phone, Clock, Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy-card border-t border-antique-gold/20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h2
              className="font-cinzel text-2xl font-bold tracking-widest text-antique-gold mb-3"
              style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
            >
              Irama Dining
            </h2>
            <p
              className="font-cormorant text-muted-blue italic text-sm leading-relaxed mb-6"
              style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
            >
              Classical Malay Dining.<br />
              Colonial Heritage.<br />
              KL Tower Views.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/iramadiningkl"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-blue hover:text-antique-gold transition-colors duration-300"
                aria-label="Instagram @iramadiningkl"
              >
                <Share2 className="h-5 w-5" />
              </a>
              <a
                href="https://www.facebook.com/iramadiningkl"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-blue hover:text-antique-gold transition-colors duration-300"
                aria-label="Facebook"
              >
                <Link2 className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3
              className="font-cinzel text-sm tracking-widest uppercase text-antique-gold mb-4"
              style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
            >
              Explore
            </h3>
            <ul className="space-y-2">
              {[
                { label: "Home", href: "/" },
                { label: "Menu", href: "/menu" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-inter text-sm text-muted-blue hover:text-ivory transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Contact */}
          <div>
            <h3
              className="font-cinzel text-sm tracking-widest uppercase text-antique-gold mb-4"
              style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
            >
              Hours & Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Clock className="h-4 w-4 text-antique-gold mt-0.5 shrink-0" />
                <div>
                  <p className="font-inter text-sm text-ivory">Tue – Sun</p>
                  <p className="font-inter text-sm text-muted-blue">12:00 PM – 10:00 PM</p>
                  <p className="font-inter text-xs text-rose-copper/80 mt-0.5">Closed Monday</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 text-antique-gold mt-0.5 shrink-0" />
                <a
                  href="tel:+601123420200"
                  className="font-inter text-sm text-muted-blue hover:text-ivory transition-colors"
                >
                  +60 11-2342 0200
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Share2 className="h-4 w-4 text-antique-gold mt-0.5 shrink-0" />
                <a
                  href="https://www.instagram.com/iramadiningkl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-inter text-sm text-muted-blue hover:text-ivory transition-colors"
                >
                  @iramadiningkl
                </a>
              </li>
            </ul>
          </div>

          {/* Location & Certifications */}
          <div>
            <h3
              className="font-cinzel text-sm tracking-widest uppercase text-antique-gold mb-4"
              style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
            >
              Location
            </h3>
            <div className="flex items-start gap-2 mb-4">
              <MapPin className="h-4 w-4 text-antique-gold mt-0.5 shrink-0" />
              <div>
                <p className="font-inter text-sm text-ivory">Old Malaya</p>
                <p className="font-inter text-sm text-muted-blue">Lot 2, Lorong Raja Chulan</p>
                <p className="font-inter text-sm text-muted-blue">Kuala Lumpur 50200</p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 bg-midnight-navy border border-antique-gold/30 rounded px-3 py-1.5">
                <Shield className="h-3.5 w-3.5 text-antique-gold" />
                <span className="font-inter text-xs text-antique-gold font-medium">Premium Halal Certified</span>
              </div>
              <div className="inline-flex items-center gap-2 bg-midnight-navy border border-rose-copper/30 rounded px-3 py-1.5">
                <span className="text-rose-copper text-xs">🏛</span>
                <span className="font-inter text-xs text-muted-blue">Private Glass-Ceiling Dining Room</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 border-t border-antique-gold/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-inter text-xs text-muted-blue">
            © {new Date().getFullYear()} Irama Dining Kuala Lumpur. All rights reserved.
          </p>
          <p
            className="font-cormorant text-sm italic text-antique-gold/60"
            style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
          >
            Est. Old Malaya, 2022
          </p>
        </div>
      </div>
    </footer>
  );
}
