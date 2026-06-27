"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import MenuCard from "@/components/MenuCard";
import { useCart } from "@/context/CartContext";
import { MenuItem } from "@/types";
import {
  ToastProvider,
  ToastViewport,
  ToastRoot,
  ToastTitle,
  ToastDescription,
} from "@/components/ui/toast";

const signatureDishes: MenuItem[] = [
  {
    id: "sig-1",
    name: "Ayam Goreng Berempah",
    category: "Lauk Ayam & Daging",
    description: "Crispy aromatic fried chicken with traditional Malay spice blend. The quintessential Irama signature.",
    price: 42,
    imageLabel: "Ayam Goreng Berempah",
    isSignature: true,
  },
  {
    id: "sig-2",
    name: "Duck Salai Lemak Cili Api",
    category: "Lauk Ayam & Daging",
    description: "Smoked duck in rich, golden coconut gravy with bird's eye chilli. Bold, fragrant, unforgettable.",
    price: 65,
    imageLabel: "Duck Salai Lemak",
    isSignature: true,
  },
  {
    id: "sig-3",
    name: "Kerabu Pamelo",
    category: "Pembuka Selera",
    description: "Refreshing pomelo salad with herbs, lime, chilli — zesty Thai-Malay inspired starter.",
    price: 32,
    imageLabel: "Kerabu Pamelo",
    isSignature: true,
  },
];

interface ToastState {
  open: boolean;
  name: string;
}

export default function SignatureDishes() {
  const { addItem } = useCart();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [toast, setToast] = useState<ToastState>({ open: false, name: "" });

  const handleAdd = (item: MenuItem) => {
    addItem(item);
    setToast({ open: true, name: item.name });
    setTimeout(() => setToast({ open: false, name: "" }), 3000);
  };

  return (
    <ToastProvider swipeDirection="right">
      <section ref={ref} className="py-24 bg-navy-card">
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
              Featured
            </p>
            <h2
              className="font-cinzel text-4xl lg:text-5xl font-bold text-ivory"
              style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
            >
              Hidangan Utama
            </h2>
            <div className="h-px w-16 bg-antique-gold mx-auto mt-4" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {signatureDishes.map((dish, i) => (
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
              >
                <MenuCard item={dish} onAdd={handleAdd} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ToastRoot open={toast.open} onOpenChange={(open) => setToast((prev) => ({ ...prev, open }))}>
        <ToastTitle>Added to your order ✨</ToastTitle>
        <ToastDescription>{toast.name} has been added.</ToastDescription>
      </ToastRoot>
      <ToastViewport />
    </ToastProvider>
  );
}
