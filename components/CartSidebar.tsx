"use client";

import React, { useState } from "react";
import { ShoppingBag, Plus, Minus, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function CartSidebar() {
  const { items, removeItem, updateQuantity, clearCart, totalItems, totalPrice } = useCart();
  const [open, setOpen] = useState(false);

  const handlePlaceOrder = () => {
    const orderText = items
      .map((i) => `${i.name} x${i.quantity} (RM${(i.price ?? 0) * i.quantity})`)
      .join("\n");
    const message = encodeURIComponent(
      `Hello Irama Dining! I would like to place an order:\n\n${orderText}\n\nTotal: RM${totalPrice.toFixed(2)}`
    );
    window.open(`https://wa.me/601123420200?text=${message}`, "_blank");
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-antique-gold shadow-xl shadow-antique-gold/30 transition-all duration-300 hover:scale-110 hover:shadow-antique-gold/50"
          aria-label="Open cart"
        >
          <ShoppingBag className="h-6 w-6 text-midnight-navy" />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-copper text-[10px] font-bold text-ivory">
              {totalItems > 9 ? "9+" : totalItems}
            </span>
          )}
        </button>
      </SheetTrigger>

      <SheetContent side="right" className="flex flex-col bg-navy-card p-0 w-80 sm:max-w-sm">
        <SheetHeader className="px-6 pt-6 pb-4 border-b border-antique-gold/20">
          <SheetTitle
            className="font-cinzel text-lg tracking-wider text-antique-gold"
            style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
          >
            Your Order
          </SheetTitle>
          {items.length > 0 && (
            <button
              onClick={clearCart}
              className="absolute right-12 top-6 text-xs text-muted-blue hover:text-rose-copper transition-colors font-inter"
            >
              Clear all
            </button>
          )}
        </SheetHeader>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 gap-3">
              <ShoppingBag className="h-12 w-12 text-muted-blue/30" />
              <p
                className="font-cormorant text-muted-blue italic text-center"
                style={{ fontFamily: "var(--font-cormorant-var, 'Cormorant Garamond', Georgia, serif)" }}
              >
                Your order is empty.<br />Explore our menu to add dishes.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-2 pb-4 border-b border-antique-gold/10 last:border-0"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p
                      className="font-cinzel text-sm text-ivory leading-snug truncate"
                      style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
                    >
                      {item.name}
                    </p>
                    <p className="font-inter text-xs text-muted-blue mt-0.5">
                      {item.price !== null ? `RM ${item.price} each` : "Market Price"}
                    </p>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-muted-blue hover:text-rose-copper transition-colors shrink-0"
                    aria-label="Remove item"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="flex h-6 w-6 items-center justify-center rounded border border-antique-gold/30 text-antique-gold hover:bg-antique-gold/10 transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="font-inter text-sm text-ivory w-4 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="flex h-6 w-6 items-center justify-center rounded border border-antique-gold/30 text-antique-gold hover:bg-antique-gold/10 transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                  <span className="font-cinzel text-sm font-bold text-antique-gold" style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}>
                    {item.price !== null ? `RM ${(item.price * item.quantity).toFixed(0)}` : "—"}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-antique-gold/20 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-inter text-sm text-muted-blue">Grand Total</span>
              <span
                className="font-cinzel text-xl font-bold text-antique-gold"
                style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
              >
                RM {totalPrice.toFixed(2)}
              </span>
            </div>
            <button
              onClick={handlePlaceOrder}
              className="w-full bg-antique-gold text-midnight-navy font-cinzel text-sm tracking-wider uppercase py-3 rounded transition-all duration-300 hover:bg-ivory hover:shadow-lg hover:shadow-antique-gold/20"
              style={{ fontFamily: "var(--font-cinzel-var, 'Cinzel', serif)" }}
            >
              Place Order via WhatsApp
            </button>
            <p className="font-inter text-xs text-muted-blue text-center">
              You will be redirected to WhatsApp to confirm your order.
            </p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
