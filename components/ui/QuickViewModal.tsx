"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, ShoppingBag, Star, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { Button } from "./Button";
import { MagneticButton } from "./MagneticButton";
import { useToast } from "./Toast";

export function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useStore();
  const { showToast } = useToast();
  const [zoomed, setZoomed] = useState(false);

  const product = quickViewProduct;

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-[400] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-luxury-black/70 backdrop-blur-md"
            onClick={() => setQuickViewProduct(null)}
          />
          <motion.div
            className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden bg-bg-secondary luxury-shadow-lg border border-luxury-border md:grid-cols-2"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
            data-lenis-prevent
          >
            <button
              onClick={() => setQuickViewProduct(null)}
              className="absolute top-4 right-4 z-10 p-2 text-luxury-black/60 hover:text-luxury-black bg-ivory/80"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              className="relative aspect-[3/4] md:aspect-auto md:min-h-[500px] cursor-zoom-in overflow-hidden bg-bg-card"
              onClick={() => setZoomed(!zoomed)}
            >
              <motion.div
                animate={{ scale: zoomed ? 1.5 : 1 }}
                transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
                className="relative h-full w-full"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </motion.div>
              <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-luxury-black/60 px-2 py-1 text-xs text-text-light">
                <ZoomIn className="h-3 w-3" />
                {zoomed ? "Zoom out" : "Zoom in"}
              </div>
            </div>

            <div className="flex flex-col justify-center p-8 md:p-12">
              {product.badge && (
                <span className="label-luxury text-gold mb-3">
                  {product.badge}
                </span>
              )}
              <h2 className="heading-md mb-2">{product.name}</h2>
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < Math.floor(product.rating)
                        ? "fill-gold text-gold"
                        : "text-gold/30"
                    }`}
                  />
                ))}
                <span className="ml-2 text-xs text-brown">
                  {product.rating}
                </span>
              </div>
              <p className="text-brown leading-relaxed mb-6">
                {product.description}
              </p>
              <div className="mb-6">
                <p className="label-luxury mb-2">Fragrance Notes</p>
                <div className="flex flex-wrap gap-2">
                  {product.notes.map((note) => (
                    <span
                      key={note}
                      className="border border-gold/20 px-3 py-1 text-xs text-brown"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>
              <p className="font-serif text-3xl text-gold mb-8">
                {formatPrice(product.price)}
              </p>
              <div className="flex gap-3">
                <MagneticButton
                  variant="gold"
                  size="lg"
                  className="flex-1"
                  onClick={() => {
                    addToCart(product);
                    showToast(`${product.name} added to cart`);
                    setQuickViewProduct(null);
                  }}
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Cart
                </MagneticButton>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => toggleWishlist(product)}
                  aria-label={
                    isInWishlist(product.id)
                      ? "Remove from wishlist"
                      : "Add to wishlist"
                  }
                >
                  <Heart
                    className={`h-4 w-4 ${
                      isInWishlist(product.id)
                        ? "fill-gold text-gold"
                        : ""
                    }`}
                  />
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
