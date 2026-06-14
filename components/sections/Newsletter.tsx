"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useToast } from "@/components/ui/Toast";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const { showToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    showToast("Welcome to the Amberia Circle");
    setEmail("");
  };

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden bg-bg-secondary border-t border-luxury-border"
    >
      <div className="absolute inset-0 spotlight" />

      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="label-luxury mb-4">Exclusive Access</p>
          <h2 className="heading-lg mb-6 text-gradient-gold">
            Join The Amberia Circle
          </h2>
          <p className="text-text-muted mb-10 max-w-lg mx-auto">
            Be the first to discover new releases, private events, and
            members-only offers from our atelier.
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <motion.input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 border border-luxury-border bg-bg-card px-5 py-4 text-sm text-text-primary outline-none focus:border-gold/50 transition-colors duration-500 placeholder:text-text-muted"
              aria-label="Email address"
            />
            <MagneticButton variant="gold" size="lg" type="submit">
              Subscribe
            </MagneticButton>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
