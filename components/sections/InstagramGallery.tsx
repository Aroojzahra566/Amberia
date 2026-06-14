"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Camera } from "lucide-react";
import { instagramImages } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export function InstagramGallery() {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="label-luxury mb-4">Follow Our Journey</p>
            <h2 className="heading-lg">@amberessence</h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-text-muted hover:text-gold transition-colors duration-500"
            data-cursor="pointer"
          >
            <Camera className="h-4 w-4" />
            Follow on Instagram
          </a>
        </Reveal>

        <Reveal>
          <div className="masonry-grid">
            {instagramImages.map((src, i) => (
              <motion.div
                key={i}
                className="masonry-item group relative overflow-hidden luxury-shadow"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              >
                <div
                  className={`relative overflow-hidden ${
                    i % 3 === 0 ? "aspect-[3/4]" : "aspect-square"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`Instagram post ${i + 1}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-luxury-black/0 group-hover:bg-luxury-black/30 transition-colors duration-500 flex items-center justify-center">
                    <Camera className="h-6 w-6 text-text-light opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
