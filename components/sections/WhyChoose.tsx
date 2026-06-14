"use client";

import { motion } from "framer-motion";
import {
  Clock,
  Gem,
  Heart,
  Leaf,
  Globe,
  Award,
  type LucideIcon,
} from "lucide-react";
import { whyChoose } from "@/lib/data";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/Reveal";

const iconMap: Record<string, LucideIcon> = {
  Clock,
  Gem,
  Heart,
  Leaf,
  Globe,
  Award,
};

export function WhyChoose() {
  return (
    <section className="section-padding bg-bg-primary">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center mb-16">
          <p className="label-luxury mb-4">The Amberia Difference</p>
          <h2 className="heading-lg text-gradient-gold">
            Why Choose Amberia
          </h2>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((item) => {
            const Icon = iconMap[item.icon] ?? Gem;
            return (
              <StaggerItem key={item.title}>
                <motion.div
                  className="group glass-card luxury-shadow p-8 h-full hover:border-gold/25 transition-all duration-700"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.7 }}
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center border border-luxury-border group-hover:border-gold/50 group-hover:bg-gold/5 transition-all duration-700">
                    <Icon className="h-5 w-5 text-gold" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-xl mb-3 text-text-primary">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
