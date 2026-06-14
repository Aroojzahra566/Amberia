"use client";

import Image from "next/image";
import { siteImages } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export function LuxuryExperience() {
  const features = [
    "Authentic fragrances from the world's most prestigious maisons",
    "Designer, niche, and couture brands curated under one roof",
    "From Chanel and Dior to Valentino, Armaf, and beyond",
    "Expert guidance to find your signature from any house",
  ];

  return (
    <section id="about" className="section-padding bg-bg-card relative overflow-hidden">
      <div className="absolute inset-0 spotlight opacity-40" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          <Reveal direction="left">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={siteImages.chanelRed}
                alt="The art of fine perfumery"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-bg-primary/40" />
            </div>
          </Reveal>

          <Reveal direction="right">
            <p className="label-luxury text-gold mb-4">Who We Are</p>
            <h2 className="heading-lg text-gradient-gold mb-8">
              Curators Of Fine Perfumery
            </h2>
            <p className="text-text-secondary leading-relaxed mb-8">
              Amberia is a luxury fragrance destination — not a single house,
              but a curated world of perfumes from every renowned brand. We bring
              together the icons, the exclusives, and the discoveries in one
              refined experience.
            </p>
            <ul className="space-y-4">
              {features.map((feature, i) => (
                <li
                  key={i}
                  className="flex items-start gap-4 text-text-secondary"
                >
                  <span className="mt-2 h-px w-8 bg-gold shrink-0" />
                  <span className="text-sm leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
