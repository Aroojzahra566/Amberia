"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[10002] flex flex-col items-center justify-center bg-bg-primary"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: [0.25, 0.4, 0.25, 1] }}
    >
      <div className="absolute inset-0 spotlight" />
      <div className="absolute inset-0 smoke-effect animate-pulse-gold" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center relative z-10"
      >
        <motion.p
          className="label-luxury mb-6 text-text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Est. MMXXVI
        </motion.p>
        <motion.h1
          className="heading-lg text-gradient-gold tracking-[0.15em] uppercase"
          initial={{ opacity: 0, letterSpacing: "0.4em" }}
          animate={{ opacity: 1, letterSpacing: "0.15em" }}
          transition={{ duration: 1.4, delay: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
        >
          Amberia
        </motion.h1>
        <motion.p
          className="mt-4 text-xs text-text-muted tracking-[0.3em] uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          Luxury Is Remembered
        </motion.p>
        <motion.div
          className="mx-auto mt-10 h-px overflow-hidden"
          initial={{ width: 0 }}
          animate={{ width: 140 }}
          transition={{ duration: 1.8, delay: 1, ease: [0.25, 0.4, 0.25, 1] }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-transparent via-gold to-transparent"
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{
              duration: 1.8,
              delay: 1,
              ease: [0.25, 0.4, 0.25, 1],
            }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={`skeleton rounded ${className ?? ""}`} />;
}
