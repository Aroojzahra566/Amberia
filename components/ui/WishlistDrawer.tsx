"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { Button } from "./Button";
import { useToast } from "./Toast";

export function WishlistDrawer() {
  const {
    wishlist,
    wishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
    setQuickViewProduct,
  } = useStore();
  const { showToast } = useToast();

  return (
    <AnimatePresence>
      {wishlistOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[300] bg-luxury-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setWishlistOpen(false)}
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
              <h2 className="heading-md text-xl">Wishlist</h2>
              <button
                onClick={() => setWishlistOpen(false)}
                className="text-brown hover:text-luxury-black"
                aria-label="Close wishlist"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {wishlist.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <Heart
                    className="h-12 w-12 text-brown/30 mb-4"
                    strokeWidth={1}
                  />
                  <p className="text-brown/60 text-sm">
                    Save your favorite fragrances
                  </p>
                </div>
              ) : (
                <ul className="space-y-6">
                  {wishlist.map((item) => (
                    <li key={item.id} className="flex gap-4">
                      <button
                        onClick={() => {
                          setQuickViewProduct(item);
                          setWishlistOpen(false);
                        }}
                        className="relative h-24 w-20 shrink-0 overflow-hidden"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </button>
                      <div className="flex flex-1 flex-col">
                        <p className="font-serif text-lg">{item.name}</p>
                        <p className="text-sm text-gold mt-1">
                          {formatPrice(item.price)}
                        </p>
                        <div className="mt-auto flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              addToCart(item);
                              showToast(`${item.name} added to cart`);
                            }}
                          >
                            Add to Cart
                          </Button>
                          <button
                            onClick={() => toggleWishlist(item)}
                            className="p-2 text-brown hover:text-luxury-black"
                            aria-label={`Remove ${item.name} from wishlist`}
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
