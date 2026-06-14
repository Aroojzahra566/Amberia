"use client";

import Image from "next/image";
import { siteImages } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export function VideoStory() {
  return (
    <section className="relative h-[70vh] min-h-[500px] overflow-hidden bg-black">
      <div className="absolute inset-0">
        <Image
          src={siteImages.smokeBottle}
          alt="Luxury perfume surrounded by fragrant smoke"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/50" />
      </div>

      <div className="relative z-10 flex h-full items-center justify-center px-6">
        <Reveal className="text-center">
          <h2 className="heading-lg text-gradient-gold">
            Every Fragrance Tells A Story
          </h2>
          <p className="mt-4 text-text-secondary max-w-lg mx-auto text-sm leading-relaxed">
            Step into Amberia — your destination for perfumes from every
            prestigious house, from iconic designer classics to rare niche
            creations.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
