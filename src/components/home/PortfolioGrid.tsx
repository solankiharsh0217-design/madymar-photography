"use client";

import { useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Lightbox from "@/components/ui/Lightbox";
import { PORTFOLIO_IMAGES } from "@/lib/images";

export default function PortfolioGrid() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section className="py-24 sm:py-32 px-4 bg-surface relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-32 -right-32 w-64 h-64 rounded-full bg-blush/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-64 h-64 rounded-full bg-warm-gold/10 blur-3xl" />

      <div className="max-w-7xl mx-auto relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.4em] uppercase text-warm-gold mb-4 font-medium">
              Portfolio
            </p>
            <h2
              className="text-4xl sm:text-5xl md:text-6xl font-light text-text-primary"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              I miei lavori
            </h2>
            <div className="flex items-center justify-center gap-3 mt-6">
              <div className="w-12 h-px bg-blush" />
              <div className="w-1.5 h-1.5 rounded-full bg-warm-gold" />
              <div className="w-12 h-px bg-blush" />
            </div>
          </div>
        </ScrollReveal>

        {/* Masonry-style grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 sm:gap-4">
          {PORTFOLIO_IMAGES.map((img, i) => (
            <ScrollReveal key={`${img.service}-${i}`} delay={Math.min(i * 40, 300)}>
              <div
                className="break-inside-avoid mb-3 sm:mb-4 cursor-pointer group"
                onClick={() => openLightbox(i)}
              >
                <div className="relative overflow-hidden rounded-xl soft-shadow">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-auto object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                    loading="lazy"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-4">
                    <span className="text-white/60 text-[10px] tracking-[0.3em] uppercase mb-1">
                      {img.service.replace("-", " ")}
                    </span>
                    <span className="text-white text-sm font-medium" style={{ fontFamily: "var(--font-heading)" }}>
                      Madymar Photography
                    </span>
                  </div>
                  {/* Corner accent */}
                  <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-white/0 group-hover:border-white/60 transition-all duration-500 rounded-tr-sm" />
                  <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-white/0 group-hover:border-white/60 transition-all duration-500 rounded-bl-sm" />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <Lightbox
        images={PORTFOLIO_IMAGES}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
}
