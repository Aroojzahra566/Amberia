"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Heart, Eye, Star, ShoppingBag } from "lucide-react";
import { products } from "@/lib/data";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

export function BestSellers() {
  const { addToCart, toggleWishlist, isInWishlist, setQuickViewProduct } =
    useStore();
  const { showToast } = useToast();

  return (
    <section id="best-sellers" className="section-padding bg-bg-secondary">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center mb-16">
          <p className="label-luxury mb-4">Most Cherished</p>
          <h2 className="heading-lg text-gradient-gold">Best Sellers</h2>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <StaggerItem key={product.id}>
              <motion.article
                className="group relative glass-card luxury-shadow overflow-hidden shimmer-sweep transition-all duration-700 hover:border-gold/30 hover:luxury-shadow-gold"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
              >
                {product.badge && (
                  <span className="absolute top-4 left-4 z-10 border border-gold/40 bg-bg-primary/80 backdrop-blur-sm px-3 py-1 text-[9px] tracking-[0.2em] uppercase text-gold">
                    {product.badge}
                  </span>
                )}

                <div className="relative aspect-square overflow-hidden bg-bg-primary">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Light reflection sweep */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                  <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:bg-bg-primary/30">
                    <button
                      onClick={() => setQuickViewProduct(product)}
                      className="flex h-10 w-10 items-center justify-center glass text-text-primary hover:border-gold/50 transition-all duration-500"
                      aria-label={`Quick view ${product.name}`}
                      data-cursor="pointer"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => toggleWishlist(product)}
                      className="flex h-10 w-10 items-center justify-center glass text-text-primary hover:border-gold/50 transition-all duration-500"
                      aria-label={
                        isInWishlist(product.id)
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                      data-cursor="pointer"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          isInWishlist(product.id)
                            ? "fill-gold text-gold"
                            : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <div className="p-6 border-t border-luxury-border">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-serif text-xl text-text-primary">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-0.5">
                      <Star className="h-3 w-3 fill-gold text-gold" />
                      <span className="text-xs text-text-muted">
                        {product.rating}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-text-muted mb-4">
                    {product.notes.join(" · ")}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-xl text-gold-champagne">
                      {formatPrice(product.price)}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        addToCart(product);
                        showToast(`${product.name} added to cart`);
                      }}
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Add
                    </Button>
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
