"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { Button } from "./Button";

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    removeFromCart,
    updateQuantity,
  } = useStore();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[300] bg-luxury-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            className="fixed top-0 right-0 z-[301] flex h-full w-full max-w-md flex-col bg-bg-secondary luxury-shadow-lg border-l border-luxury-border"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            data-lenis-prevent
          >
            <div className="flex items-center justify-between border-b border-gold/10 p-6">
              <h2 className="heading-md text-xl">Your Cart</h2>
              <button
                onClick={() => setCartOpen(false)}
                className="text-brown hover:text-luxury-black"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <ShoppingBag
                    className="h-12 w-12 text-brown/30 mb-4"
                    strokeWidth={1}
                  />
                  <p className="text-brown/60 text-sm">Your cart is empty</p>
                </div>
              ) : (
                <ul className="space-y-6">
                  {cart.map((item) => (
                    <li key={item.id} className="flex gap-4">
                      <div className="relative h-24 w-20 shrink-0 overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between">
                          <p className="font-serif text-lg">{item.name}</p>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-brown/50 hover:text-luxury-black"
                            aria-label={`Remove ${item.name}`}
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-sm text-gold mt-1">
                          {formatPrice(item.price)}
                        </p>
                        <div className="mt-auto flex items-center gap-3">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="flex h-7 w-7 items-center justify-center border border-gold/20 hover:border-gold"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-sm w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="flex h-7 w-7 items-center justify-center border border-gold/20 hover:border-gold"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-gold/10 p-6">
                <div className="mb-4 flex justify-between">
                  <span className="label-luxury">Total</span>
                  <span className="font-serif text-xl">
                    {formatPrice(total)}
                  </span>
                </div>
                <Button variant="gold" size="lg" className="w-full">
                  Checkout
                </Button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
