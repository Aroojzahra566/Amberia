"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Sparkles } from "lucide-react";
import Image from "next/image";
import { finderQuestions, products } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";

type Answers = Record<string, string>;

export function FragranceFinder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [showResults, setShowResults] = useState(false);
  const { setQuickViewProduct } = useStore();

  const currentQuestion = finderQuestions[step];
  const isLastStep = step === finderQuestions.length - 1;

  const handleAnswer = (answer: string) => {
    const newAnswers = { ...answers, [currentQuestion.id]: answer };
    setAnswers(newAnswers);

    if (isLastStep) {
      setShowResults(true);
    } else {
      setStep(step + 1);
    }
  };

  const getRecommendations = () => {
    const family = answers.family?.toLowerCase() ?? "";
    return products
      .filter((p) => {
        const notes = p.notes.join(" ").toLowerCase();
        if (family === "floral")
          return notes.includes("rose") || notes.includes("jasmine");
        if (family === "oriental" || family === "amber")
          return notes.includes("amber") || notes.includes("saffron");
        if (family === "woody")
          return notes.includes("oud") || notes.includes("sandalwood");
        if (family === "fresh") return notes.includes("bergamot");
        return true;
      })
      .slice(0, 3);
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
    setShowResults(false);
  };

  return (
    <section className="section-padding marble-texture relative overflow-hidden">
      <div className="absolute inset-0 spotlight" />
      <div className="absolute inset-0 bg-bg-primary/40" />

      <div className="relative mx-auto max-w-3xl">
        <Reveal className="text-center mb-12">
          <p className="label-luxury mb-4">Personalized Discovery</p>
          <h2 className="heading-lg text-gradient-gold mb-4">
            Find The Fragrance That Defines You.
          </h2>
          <p className="text-text-muted max-w-md mx-auto">
            Answer a few questions and let Amberia curate your perfect scent.
          </p>
        </Reveal>

        <Reveal>
          <div className="glass-card luxury-shadow-lg p-8 md:p-12 min-h-[420px] flex flex-col border border-luxury-border">
            <AnimatePresence mode="wait">
              {showResults ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.7 }}
                >
                  <div className="flex items-center gap-2 mb-8">
                    <Sparkles className="h-5 w-5 text-gold" />
                    <h3 className="heading-md text-gold-champagne">
                      Your Perfect Matches
                    </h3>
                  </div>
                  <div className="space-y-4 mb-8">
                    {getRecommendations().map((product) => (
                      <button
                        key={product.id}
                        onClick={() => setQuickViewProduct(product)}
                        className="flex w-full items-center gap-4 p-4 border border-luxury-border hover:border-gold/30 glass transition-all duration-700 hover:luxury-shadow-gold"
                        data-cursor="pointer"
                      >
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                        <div className="text-left">
                          <p className="font-serif text-lg text-text-primary">
                            {product.name}
                          </p>
                          <p className="text-xs text-text-muted">
                            {product.notes.join(" · ")}
                          </p>
                        </div>
                        <span className="ml-auto text-gold font-serif">
                          {formatPrice(product.price)}
                        </span>
                      </button>
                    ))}
                  </div>
                  <MagneticButton variant="outline" size="md" onClick={reset}>
                    Start Over
                  </MagneticButton>
                </motion.div>
              ) : (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
                  className="flex-1 flex flex-col"
                >
                  <div className="mb-8">
                    <div className="flex gap-2 mb-6">
                      {finderQuestions.map((_, i) => (
                        <div
                          key={i}
                          className={`h-px flex-1 transition-colors duration-700 ${
                            i <= step ? "bg-gold" : "bg-luxury-border"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="label-luxury mb-2 text-text-muted">
                      Question {step + 1} of {finderQuestions.length}
                    </p>
                    <h3 className="heading-md">{currentQuestion.question}</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-auto">
                    {currentQuestion.options.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleAnswer(option)}
                        className="group flex items-center justify-between border border-luxury-border p-4 text-left text-sm text-text-secondary hover:border-gold/40 hover:text-text-primary hover:bg-gold/5 transition-all duration-700"
                        data-cursor="pointer"
                      >
                        {option}
                        <ChevronRight className="h-4 w-4 text-text-muted group-hover:text-gold transition-colors duration-500" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
