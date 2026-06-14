"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { collections } from "@/lib/data";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/Reveal";

export function FeaturedCollections() {
  return (
    <section id="collections" className="section-padding bg-bg-primary">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="label-luxury mb-4">Curated For You</p>
            <h2 className="heading-lg text-gradient-gold">
              Featured Collections
            </h2>
          </div>
          <p className="max-w-md text-text-muted leading-relaxed">
            Shop by mood, note, or maison — every collection brings together
            perfumes from the world&apos;s greatest brands.
          </p>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection) => (
            <StaggerItem key={collection.id}>
              <motion.a
                href="#best-sellers"
                className="group relative block aspect-[4/5] overflow-hidden luxury-shadow border border-luxury-border hover:border-gold/30 transition-all duration-700"
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
                data-cursor="pointer"
              >
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover transition-transform duration-[900ms] group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/30 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                  <p className="label-luxury text-gold-champagne mb-2">
                    {collection.count} Fragrances
                  </p>
                  <h3 className="heading-md text-text-primary mb-4">
                    {collection.name}
                  </h3>
                  <span className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                    Explore Collection
                    <ArrowUpRight className="h-4 w-4 text-gold" />
                  </span>
                </div>
              </motion.a>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
