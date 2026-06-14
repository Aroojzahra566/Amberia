"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { journalPosts } from "@/lib/data";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/Reveal";

export function JournalPreview() {
  return (
    <section id="journal" className="section-padding bg-bg-primary">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="label-luxury mb-4">The Journal</p>
            <h2 className="heading-lg">Stories & Insights</h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-text-muted hover:text-gold transition-colors duration-500"
            data-cursor="pointer"
          >
            View All Articles
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {journalPosts.map((post, i) => (
            <StaggerItem key={post.id}>
              <motion.a
                href="#"
                className={`group grid gap-6 ${
                  i === 0 ? "md:grid-cols-2 md:col-span-2" : "grid-cols-1"
                }`}
                whileHover={{ y: -4 }}
                data-cursor="pointer"
              >
                <div
                  className={`relative overflow-hidden luxury-shadow ${
                    i === 0 ? "aspect-[16/9] md:aspect-auto md:min-h-[300px]" : "aspect-[16/10]"
                  }`}
                >
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className={`flex flex-col justify-center ${i === 0 ? "" : "p-2"}`}>
                  <p className="label-luxury text-gold mb-2">{post.category}</p>
                  <h3
                    className={`font-serif mb-3 group-hover:text-gold transition-colors ${
                      i === 0 ? "text-3xl" : "text-xl"
                    }`}
                  >
                    {post.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <span className="text-xs text-text-muted/70">{post.date}</span>
                </div>
              </motion.a>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
