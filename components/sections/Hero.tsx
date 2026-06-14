"use client";

import { useRef } from "react";
import Image from "next/image";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";

const HERO_BOTTLE_IMAGE = "/images/hero-bottle.png?v=6";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-black pt-[4.75rem] pb-16 lg:pt-[5.25rem]"
    >
      {/* Rose gold ambience — corners + side washes */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background: `
            radial-gradient(ellipse 65% 55% at 0% 0%, rgba(197, 160, 89, 0.24) 0%, transparent 58%),
            radial-gradient(ellipse 60% 50% at 100% 100%, rgba(166, 123, 91, 0.2) 0%, transparent 55%),
            linear-gradient(90deg, rgba(197, 160, 89, 0.08) 0%, transparent 14%),
            linear-gradient(270deg, rgba(166, 123, 91, 0.07) 0%, transparent 14%)
          `,
        }}
      />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-10 px-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-8 lg:px-12 xl:px-16 min-h-[calc(100vh-5.5rem)]">
        <div className="hero-copy z-10 flex flex-col justify-start pt-2 lg:pt-0 lg:-translate-y-3">
          <Reveal delay={0.05}>
            <div className="mb-10 flex items-center gap-5">
              <span className="h-px w-14 bg-gold/45" aria-hidden="true" />
              <p className="label-luxury !text-[0.625rem] !tracking-[0.28em]">
                Amberia
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <h1 className="hero-headline mb-8">
              Luxury Is Not Worn.
              <br />
              <span className="text-gold-champagne">It Is Remembered.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="hero-subcopy mb-12 max-w-[26rem]">
              The world&apos;s finest perfumes — from Chanel and Dior to Valentino
              and beyond — curated in one luxury destination for those who leave
              a lasting impression.
            </p>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
              <MagneticButton
                variant="gold"
                size="lg"
                onClick={() =>
                  document
                    .getElementById("collections")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Shop Collection
              </MagneticButton>
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("best-sellers")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="group inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-text-secondary transition-colors duration-500 hover:text-gold"
                data-cursor="pointer"
              >
                Explore Signature Scents
                <span className="h-px w-8 bg-text-muted/40 transition-all duration-500 group-hover:w-12 group-hover:bg-gold/60" />
              </button>
            </div>
          </Reveal>
        </div>

        <div className="relative flex items-center justify-center lg:-translate-x-16 lg:-translate-y-3 xl:-translate-x-24">
          <div className="relative animate-float-slow">
            <div className="hero-bottle-wrap relative h-[520px] w-[min(100vw-3rem,360px)] sm:h-[640px] sm:w-[440px] lg:h-[780px] lg:w-[540px] xl:h-[860px] xl:w-[600px]">
              <Image
                src={HERO_BOTTLE_IMAGE}
                alt="Amberia signature perfume bottle"
                fill
                priority
                unoptimized
                className="hero-bottle-img object-contain object-center"
                sizes="(max-width: 640px) 360px, (max-width: 1024px) 440px, 600px"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="label-luxury text-[10px] text-text-muted">Scroll</span>
        <div className="h-10 w-px bg-gold/35" />
      </div>
    </section>
  );
}
