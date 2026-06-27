"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import MenuCard from "@/components/MenuCard";
import { useCart } from "@/context/CartContext";
import { menuData, menuCategories, MenuCategory } from "@/data/menuData";
import { MenuItem } from "@/types";
import {
  ToastProvider,
  ToastViewport,
  ToastRoot,
  ToastTitle,
  ToastDescription,
} from "@/components/ui/toast";

const categoryTabLabels: Record<MenuCategory, string> = {
  "Pembuka Selera": "Pembuka Selera",
  Nasi: "Nasi",
  Kerabu: "Kerabu",
  "Lauk Ikan": "Lauk Ikan",
  "Lauk Ayam & Daging": "Lauk Ayam & Daging",
  "Ulam & Sayur": "Ulam & Sayur",
  "Pencuci Mulut": "Pencuci Mulut",
  Minuman: "Minuman",
};

interface ToastState {
  open: boolean;
  name: string;
}

export default function MenuPage() {
  const { addItem } = useCart();
  const [toast, setToast] = useState<ToastState>({ open: false, name: "" });

  const handleAdd = (item: MenuItem) => {
    addItem(item);
    setToast({ open: true, name: item.name });
    setTimeout(() => setToast({ open: false, name: "" }), 3000);
  };

  return (
    <ToastProvider swipeDirection="right">
      <div className="min-h-screen bg-midnight-navy pt-28 pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-14"
          >
            <p
              className="font-cormorant text-sm tracking-[0.3em] uppercase text-antique-gold mb-3"
              style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
            >
              Our Offerings
            </p>
            <h1
              className="font-cinzel text-5xl lg:text-6xl font-bold text-ivory"
              style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
            >
              Menu Kami
            </h1>
            <div className="h-px w-16 bg-antique-gold mx-auto mt-5 mb-5" />
            <p
              className="font-cormorant text-xl text-muted-blue max-w-lg mx-auto"
              style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
            >
              Heirloom Malay cuisine, reimagined for the modern table.
            </p>
          </motion.div>

          {/* Tabs */}
          <Tabs defaultValue={menuCategories[0]}>
            {/* Sticky tabs */}
            <div className="sticky top-16 z-30 bg-midnight-navy/95 backdrop-blur-md py-4 -mx-6 px-6 mb-8 border-b border-antique-gold/10">
              <div className="overflow-x-auto scrollbar-none">
                <TabsList className="inline-flex min-w-max gap-1 bg-navy-card rounded-lg p-1">
                  {menuCategories.map((cat) => (
                    <TabsTrigger key={cat} value={cat} className="whitespace-nowrap text-xs sm:text-sm">
                      {categoryTabLabels[cat]}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>
            </div>

            {/* Tab content */}
            {menuCategories.map((cat) => {
              const catItems = menuData.filter((item) => item.category === cat);
              return (
                <TabsContent key={cat} value={cat}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
                  >
                    {catItems.map((item) => (
                      <MenuCard key={item.id} item={item} onAdd={handleAdd} />
                    ))}
                  </motion.div>
                </TabsContent>
              );
            })}
          </Tabs>

          {/* Bottom CTA */}
          <div className="mt-20 text-center">
            <p
              className="font-cormorant text-lg text-muted-blue italic mb-6"
              style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
            >
              For set menus, private dining or corporate bookings —
            </p>
            <a
              href="https://wa.me/601123420200"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-antique-gold text-midnight-navy font-cinzel text-sm tracking-wider uppercase px-8 py-3.5 rounded-sm transition-all duration-300 hover:bg-ivory hover:shadow-xl hover:shadow-antique-gold/20 hover:-translate-y-0.5"
              style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
            >
              Enquire via WhatsApp
            </a>
          </div>
        </div>
      </div>

      <ToastRoot open={toast.open} onOpenChange={(open) => setToast((prev) => ({ ...prev, open }))}>
        <ToastTitle>Added to your order ✨</ToastTitle>
        <ToastDescription>{toast.name} has been added.</ToastDescription>
      </ToastRoot>
      <ToastViewport />
    </ToastProvider>
  );
}
