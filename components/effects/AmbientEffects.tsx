"use client";

import { motion } from "framer-motion";

const smokeBlobs = Array.from({ length: 5 }, (_, i) => ({
  id: i,
  left: 10 + i * 18,
  top: 20 + (i % 3) * 25,
  size: 120 + i * 40,
  delay: i * 2,
}));

const goldParticles = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 1,
  duration: 8 + Math.random() * 8,
  delay: Math.random() * 5,
}));

export function AmbientEffects() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[2] overflow-hidden" aria-hidden="true">
      <div className="vignette" />

      {smokeBlobs.map((blob) => (
        <motion.div
          key={blob.id}
          className="absolute rounded-full animate-smoke"
          style={{
            left: `${blob.left}%`,
            top: `${blob.top}%`,
            width: blob.size,
            height: blob.size,
            background:
              "radial-gradient(circle, rgba(197,160,89,0.04) 0%, transparent 70%)",
            filter: "blur(40px)",
            animationDelay: `${blob.delay}s`,
          }}
        />
      ))}

      {goldParticles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-gold/20"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.1, 0.5, 0.1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
