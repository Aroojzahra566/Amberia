"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search as SearchIcon } from "lucide-react";
import Image from "next/image";
import { products } from "@/lib/data";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";

export function SearchModal() {
  const { searchOpen, setSearchOpen, setQuickViewProduct } = useStore();
  const [query, setQuery] = useState("");

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.notes.some((n) => n.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          className="fixed inset-0 z-[300] flex items-start justify-center pt-24 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-luxury-black/60 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
          />
          <motion.div
            className="relative w-full max-w-2xl glass luxury-shadow-lg p-6"
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
            data-lenis-prevent
          >
            <div className="flex items-center gap-3 border-b border-gold/20 pb-4">
              <SearchIcon className="h-5 w-5 text-brown" />
              <input
                type="search"
                placeholder="Search fragrances, notes..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 bg-transparent text-lg outline-none placeholder:text-brown/50"
                autoFocus
                aria-label="Search products"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="text-brown hover:text-luxury-black"
                aria-label="Close search"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 max-h-[400px] overflow-y-auto">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-brown/60 text-sm">
                  No fragrances found
                </p>
              ) : (
                filtered.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => {
                      setQuickViewProduct(product);
                      setSearchOpen(false);
                    }}
                    className="flex w-full items-center gap-4 p-3 transition-colors hover:bg-cream/50"
                    data-cursor="pointer"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                    <div className="text-left">
                      <p className="font-serif text-lg">{product.name}</p>
                      <p className="text-xs text-brown">
                        {product.notes.join(" · ")}
                      </p>
                    </div>
                    <span className="ml-auto text-sm text-gold">
                      {formatPrice(product.price)}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
