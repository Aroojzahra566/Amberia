"use client";

import { metrics } from "@/lib/data";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/Reveal";

export function BrandTrust() {
  return (
    <section className="section-padding bg-bg-secondary border-y border-luxury-border">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center mb-16">
          <p className="label-luxury mb-4">Our Legacy</p>
          <h2 className="heading-lg text-gradient-gold">
            Trusted By Connoisseurs Worldwide
          </h2>
        </Reveal>
        <StaggerContainer className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
          {metrics.map((metric) => (
            <StaggerItem key={metric.label}>
              <div className="text-center">
                <p className="font-serif text-4xl md:text-5xl text-gold-champagne mb-2">
                  <AnimatedCounter
                    value={metric.value}
                    suffix={metric.suffix}
                  />
                </p>
                <p className="label-luxury text-text-muted">{metric.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
