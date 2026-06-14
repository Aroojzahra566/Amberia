"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fragranceNotes } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

type NoteLayer = "top" | "middle" | "base";

const layers: { key: NoteLayer; label: string; width: string }[] = [
  { key: "top", label: "Top Notes", width: "w-36" },
  { key: "middle", label: "Middle Notes", width: "w-52" },
  { key: "base", label: "Base Notes", width: "w-72" },
];

export function FragranceNotes() {
  const [activeNote, setActiveNote] = useState<string | null>(null);
  const [hoveredNote, setHoveredNote] = useState<string | null>(null);

  const allNotes = [
    ...fragranceNotes.top,
    ...fragranceNotes.middle,
    ...fragranceNotes.base,
  ];

  const displayNote = hoveredNote ?? activeNote;
  const activeData = allNotes.find((n) => n.name === displayNote);

  return (
    <section className="section-padding bg-bg-primary relative overflow-hidden">
      <div className="absolute inset-0 spotlight opacity-50" />

      <div className="relative mx-auto max-w-7xl">
        <Reveal className="text-center mb-16">
          <p className="label-luxury mb-4">Olfactory Architecture</p>
          <h2 className="heading-lg text-gradient-gold">
            Fragrance Notes Experience
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-text-muted">
            Hover each ingredient to reveal its essence — a symphony of rare
            materials layered with masterful precision.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 items-center">
          <Reveal direction="left">
            <div className="flex flex-col items-center gap-3 py-8">
              {layers.map((layer, i) => {
                const notes = fragranceNotes[layer.key];
                return (
                  <motion.div
                    key={layer.key}
                    className={`relative ${layer.width} py-7 px-5 text-center glass-card transition-all duration-700`}
                    style={{
                      clipPath:
                        i === 0
                          ? "polygon(15% 0%, 85% 0%, 100% 100%, 0% 100%)"
                          : i === 1
                            ? "polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)"
                            : "polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%)",
                    }}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.6 }}
                  >
                    <p className="label-luxury mb-4">{layer.label}</p>
                    <div className="flex flex-wrap justify-center gap-3">
                      {notes.map((note) => {
                        const isActive =
                          activeNote === note.name ||
                          hoveredNote === note.name;
                        return (
                          <button
                            key={note.name}
                            onClick={() =>
                              setActiveNote(
                                activeNote === note.name ? null : note.name
                              )
                            }
                            onMouseEnter={() => setHoveredNote(note.name)}
                            onMouseLeave={() => setHoveredNote(null)}
                            className={`text-base font-serif transition-all duration-500 px-2 py-1 ${
                              isActive
                                ? "text-gold-champagne"
                                : "text-text-secondary hover:text-gold"
                            }`}
                            style={{
                              textShadow: isActive
                                ? "0 0 20px rgba(197,160,89,0.45)"
                                : "none",
                            }}
                            data-cursor="pointer"
                          >
                            {note.name}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="min-h-[240px] flex items-center">
              <AnimatePresence mode="wait">
                {activeData ? (
                  <motion.div
                    key={activeData.name}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
                    className="glass-card luxury-shadow-gold p-10 w-full border-gold/20"
                  >
                    <p className="label-luxury mb-3">Note Profile</p>
                    <h3 className="heading-md text-gradient-gold mb-5">
                      {activeData.name}
                    </h3>
                    <p className="text-text-secondary leading-relaxed">
                      {activeData.description}
                    </p>
                  </motion.div>
                ) : (
                  <motion.p
                    key="default"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-text-muted text-sm"
                  >
                    Hover over an ingredient to illuminate its character.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
