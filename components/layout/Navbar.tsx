"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const {
    cartCount,
    wishlistCount,
    setCartOpen,
    setWishlistOpen,
    setSearchOpen,
  } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.map((l) => l.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] border-b transition-all duration-500",
          scrolled
            ? "border-gold/30 bg-black/92 py-3 shadow-[0_1px_0_0_rgba(197,160,89,0.06)_inset]"
            : "border-gold/22 bg-black/50 py-4"
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background: scrolled
              ? "linear-gradient(180deg, rgba(197,160,89,0.05) 0%, transparent 70%)"
              : "linear-gradient(180deg, rgba(197,160,89,0.07) 0%, transparent 65%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent"
          aria-hidden="true"
        />
        <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
          <a href="#home" className="group" data-cursor="pointer">
            <span className="heading-md text-lg tracking-[0.2em] uppercase text-gradient-gold transition-opacity group-hover:opacity-80">
              Amberia
            </span>
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={cn(
                    "relative text-xs tracking-[0.12em] uppercase transition-colors duration-500",
                    activeSection === link.href.replace("#", "")
                      ? "text-gold"
                      : "text-text-secondary hover:text-text-primary"
                  )}
                  data-cursor="pointer"
                >
                  {link.label}
                  {activeSection === link.href.replace("#", "") && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute -bottom-1 left-0 right-0 h-px bg-gold"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 sm:gap-4">
            {[
              { icon: Search, action: () => setSearchOpen(true), count: 0 },
              {
                icon: Heart,
                action: () => setWishlistOpen(true),
                count: wishlistCount,
              },
              {
                icon: ShoppingBag,
                action: () => setCartOpen(true),
                count: cartCount,
              },
            ].map(({ icon: Icon, action, count }, i) => (
              <button
                key={i}
                onClick={action}
                className="relative p-2 text-text-secondary transition-colors duration-500 hover:text-gold"
                aria-label={Icon.name}
                data-cursor="pointer"
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center bg-gold text-[10px] font-medium text-bg-primary">
                    {count}
                  </span>
                )}
              </button>
            ))}
            <button
              className="p-2 lg:hidden text-text-primary"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[200] glass-dark lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex items-center justify-between p-6 border-b border-luxury-border">
              <span className="heading-md text-lg text-gradient-gold tracking-[0.2em] uppercase">
                Amberia
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="text-text-secondary hover:text-gold"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <ul className="flex flex-col gap-6 px-8 pt-8">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="heading-md text-2xl text-text-primary hover:text-gold transition-colors duration-500"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
