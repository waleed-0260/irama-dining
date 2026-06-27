"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  Share2,
  Shield,
  ExternalLink,
  Send,
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface FormState {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  occasion: string;
  specialRequests: string;
}

const initialForm: FormState = {
  name: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  guests: "",
  occasion: "",
  specialRequests: "",
};

interface InfoCardProps {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}

function InfoCard({ icon, title, children }: InfoCardProps) {
  return (
    <div className="flex gap-4 bg-navy-card border-l-4 border-antique-gold rounded-r-xl rounded-tl-xl p-5">
      <div className="text-antique-gold mt-0.5 shrink-0">{icon}</div>
      <div>
        <p
          className="font-cinzel text-xs tracking-wider uppercase text-antique-gold mb-1"
          style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
        >
          {title}
        </p>
        <div className="font-inter text-sm text-muted-blue leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `Hello Irama Dining! I would like to make a reservation.\n\n` +
        `Name: ${form.name}\n` +
        `Phone: ${form.phone}\n` +
        `Email: ${form.email}\n` +
        `Date: ${form.date}\n` +
        `Time: ${form.time}\n` +
        `Guests: ${form.guests}\n` +
        `Occasion: ${form.occasion}\n` +
        `Special Requests: ${form.specialRequests || "None"}`
    );
    window.open(`https://wa.me/601123420200?text=${message}`, "_blank");
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm(initialForm);
    }, 4000);
  };

  const inputClass =
    "w-full bg-midnight-navy border border-antique-gold/20 focus:border-antique-gold text-ivory placeholder:text-muted-blue rounded-md px-4 py-3 text-sm font-inter outline-none transition-colors duration-200";

  return (
    <div className="min-h-screen bg-midnight-navy pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <p
            className="font-cormorant text-sm tracking-[0.3em] uppercase text-antique-gold mb-3"
            style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
          >
            Find Us
          </p>
          <h1
            className="font-cinzel text-5xl lg:text-6xl font-bold text-ivory"
            style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
          >
            Hubungi Kami
          </h1>
          <div className="h-px w-16 bg-antique-gold mx-auto mt-5 mb-5" />
          <p
            className="font-cormorant text-xl text-muted-blue max-w-lg mx-auto"
            style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
          >
            Old Malaya awaits. Reserve your table above the KL skyline.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="flex flex-col gap-5"
          >
            <InfoCard icon={<MapPin className="h-5 w-5" />} title="Address">
              <p>Lot 2, Lorong Raja Chulan</p>
              <p>Old Malaya, Kuala Lumpur 50200</p>
            </InfoCard>

            <InfoCard icon={<Phone className="h-5 w-5" />} title="Phone">
              <a href="tel:+601123420200" className="hover:text-ivory transition-colors">
                +60 11-2342 0200
              </a>
            </InfoCard>

            <InfoCard icon={<Clock className="h-5 w-5" />} title="Opening Hours">
              <p>Tuesday – Sunday: 12:00 PM – 10:00 PM</p>
              <p className="text-rose-copper/80 mt-0.5">Closed Monday</p>
            </InfoCard>

            <InfoCard icon={<Share2 className="h-5 w-5" />} title="Instagram">
              <a
                href="https://www.instagram.com/iramadiningkl"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ivory transition-colors"
              >
                @iramadiningkl
              </a>
            </InfoCard>

            <InfoCard icon={<Shield className="h-5 w-5" />} title="Certification">
              <p>Premium Halal Certified</p>
            </InfoCard>

            <InfoCard icon={<span className="text-base">🏛</span>} title="Private Dining">
              <p>Glass-ceiling private dining room with KL Tower views available for reservations.</p>
              <p className="text-antique-gold/80 mt-1 italic">
                Romantic Candle-light Dinner for Two — RM199 package (limited 3 bookings/day)
              </p>
            </InfoCard>

            {/* WhatsApp button */}
            <a
              href="https://wa.me/601123420200"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-antique-gold text-midnight-navy font-cinzel text-sm tracking-wider uppercase py-4 px-6 rounded-sm transition-all duration-300 hover:bg-ivory hover:shadow-xl hover:shadow-antique-gold/20 mt-2"
              style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
            >
              Reserve via WhatsApp
            </a>

            {/* Map placeholder */}
            <div className="relative rounded-xl overflow-hidden border border-antique-gold/20 bg-navy-card aspect-video flex flex-col items-center justify-center gap-4 mt-2">
              <div className="absolute inset-0 bg-gradient-to-br from-midnight-navy via-navy-card to-antique-gold/10" />
              <div className="relative z-10 flex flex-col items-center gap-3">
                <MapPin className="h-10 w-10 text-antique-gold/60" />
                <p
                  className="font-cormorant text-base italic text-muted-blue text-center"
                  style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
                >
                  Old Malaya, Lorong Raja Chulan, KL
                </p>
                <a
                  href="https://maps.google.com/?q=Old+Malaya+Lorong+Raja+Chulan+Kuala+Lumpur"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-antique-gold text-sm hover:text-ivory transition-colors font-inter"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <div className="bg-navy-card border border-antique-gold/15 rounded-2xl p-8">
              <h2
                className="font-cinzel text-xl font-bold text-ivory mb-1"
                style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
              >
                Make an Enquiry
              </h2>
              <p
                className="font-cormorant text-muted-blue italic mb-7"
                style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
              >
                We will confirm via WhatsApp within 24 hours.
              </p>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 gap-4">
                  <div className="text-4xl">✨</div>
                  <p
                    className="font-cinzel text-antique-gold text-lg text-center"
                    style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
                  >
                    Enquiry Sent!
                  </p>
                  <p className="font-cormorant text-muted-blue italic text-center" style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}>
                    We look forward to welcoming you to Old Malaya.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-inter text-xs tracking-wider uppercase text-muted-blue">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        value={form.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-inter text-xs tracking-wider uppercase text-muted-blue">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+60 ..."
                        value={form.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-inter text-xs tracking-wider uppercase text-muted-blue">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-inter text-xs tracking-wider uppercase text-muted-blue">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={form.date}
                        onChange={(e) => handleChange("date", e.target.value)}
                        className={inputClass}
                        style={{ colorScheme: "dark" }}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-inter text-xs tracking-wider uppercase text-muted-blue">
                        Preferred Time *
                      </label>
                      <input
                        type="time"
                        required
                        value={form.time}
                        onChange={(e) => handleChange("time", e.target.value)}
                        className={inputClass}
                        style={{ colorScheme: "dark" }}
                        min="12:00"
                        max="22:00"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-inter text-xs tracking-wider uppercase text-muted-blue">
                      Number of Guests *
                    </label>
                    <Select onValueChange={(val) => handleChange("guests", val)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select group size" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-2">1 – 2 Guests</SelectItem>
                        <SelectItem value="3-4">3 – 4 Guests</SelectItem>
                        <SelectItem value="5-8">5 – 8 Guests</SelectItem>
                        <SelectItem value="9+">9+ Guests (Private Room)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-inter text-xs tracking-wider uppercase text-muted-blue">
                      Occasion
                    </label>
                    <Select onValueChange={(val) => handleChange("occasion", val)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Type of occasion" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Casual Dining">Casual Dining</SelectItem>
                        <SelectItem value="Romantic Dinner">Romantic Dinner</SelectItem>
                        <SelectItem value="Birthday">Birthday Celebration</SelectItem>
                        <SelectItem value="Corporate">Corporate Dining</SelectItem>
                        <SelectItem value="Private Event">Private Event</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-inter text-xs tracking-wider uppercase text-muted-blue">
                      Special Requests
                    </label>
                    <textarea
                      placeholder="Dietary requirements, allergies, décor preferences..."
                      value={form.specialRequests}
                      onChange={(e) => handleChange("specialRequests", e.target.value)}
                      rows={3}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 inline-flex items-center justify-center gap-2 bg-antique-gold text-midnight-navy font-cinzel text-sm tracking-wider uppercase py-4 px-6 rounded-sm transition-all duration-300 hover:bg-ivory hover:shadow-xl hover:shadow-antique-gold/20 hover:-translate-y-0.5"
                    style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
                  >
                    <Send className="h-4 w-4" />
                    Send Enquiry via WhatsApp
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
