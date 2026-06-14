"use client";

import { Globe, Share2, Camera } from "lucide-react";
import { footerLinks } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-bg-primary border-t border-luxury-border text-text-primary">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6 mb-16">
          <div className="col-span-2">
            <h3 className="heading-md text-2xl tracking-[0.2em] uppercase mb-4 text-gradient-gold">
              Amberia
            </h3>
            <p className="text-text-muted text-sm leading-relaxed max-w-xs mb-8">
              Luxury fragrances from every prestigious house — curated for those
              who understand that luxury is not worn, it is remembered.
            </p>
            <div className="flex gap-5">
              {[
                { Icon: Camera, label: "Instagram" },
                { Icon: Share2, label: "Facebook" },
                { Icon: Globe, label: "Twitter" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center border border-luxury-border text-text-muted hover:border-gold/40 hover:text-gold transition-all duration-500"
                  aria-label={label}
                  data-cursor="pointer"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([key, links]) => (
            <div key={key}>
              <h4 className="label-luxury mb-5 capitalize">{key}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-text-muted hover:text-gold-champagne transition-colors duration-500"
                      data-cursor="pointer"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-luxury-border pt-8 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-xs text-text-muted">
            &copy; {new Date().getFullYear()} Amberia. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-xs text-text-muted hover:text-text-secondary transition-colors duration-500"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-xs text-text-muted hover:text-text-secondary transition-colors duration-500"
            >
              Terms
            </a>
            <a
              href="mailto:hello@amberia.com"
              className="text-xs text-text-muted hover:text-gold transition-colors duration-500"
            >
              hello@amberia.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
