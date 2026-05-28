"use client";

import { useState } from "react";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Lightbox from "@/components/ui/Lightbox";
import { ImageItem } from "@/lib/images";
import { SITE } from "@/lib/constants";
import { Phone, MessageCircle, ArrowLeft } from "lucide-react";

interface ServicePageProps {
  title: string;
  subtitle: string;
  description: string;
  bookingNote?: string;
  images: ImageItem[];
  heroImage: string;
}

export default function ServicePage({
  title,
  subtitle,
  description,
  bookingNote,
  images,
  heroImage,
}: ServicePageProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative h-[80vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroImage}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/30 to-transparent" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 pb-16 w-full">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors duration-300 mb-8 cursor-pointer group"
          >
            <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
            Home
          </Link>
          <ScrollReveal>
            <p className="text-xs tracking-[0.4em] uppercase text-warm-gold mb-3 font-medium">
              {subtitle}
            </p>
            <h1
              className="text-5xl sm:text-6xl md:text-7xl font-light text-text-primary mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {title}
            </h1>
            <div className="flex items-center gap-3">
              <div className="w-12 h-px bg-warm-gold" />
              <div className="w-1.5 h-1.5 rounded-full bg-blush" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Description */}
      <section className="py-20 sm:py-24 px-4">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal>
            <p className="text-lg sm:text-xl text-text-muted leading-relaxed text-center font-light">
              {description}
            </p>
          </ScrollReveal>

          {bookingNote && (
            <ScrollReveal delay={200}>
              <div className="mt-10 p-8 glass rounded-2xl text-center relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-px bg-gradient-to-r from-transparent via-warm-gold to-transparent" />
                <p
                  className="text-xl sm:text-2xl text-warm-gold"
                  style={{ fontFamily: "var(--font-accent)" }}
                >
                  {bookingNote}
                </p>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* Gallery */}
      <section className="pb-20 sm:pb-28 px-4">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2
                className="text-3xl sm:text-4xl font-light text-text-primary"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Gallery
              </h2>
              <div className="flex items-center justify-center gap-3 mt-4">
                <div className="w-8 h-px bg-blush" />
                <div className="w-1.5 h-1.5 rounded-full bg-warm-gold" />
                <div className="w-8 h-px bg-blush" />
              </div>
            </div>
          </ScrollReveal>

          <div className="columns-2 md:columns-3 gap-3 sm:gap-4">
            {images.map((img, i) => (
              <ScrollReveal key={i} delay={Math.min(i * 40, 300)}>
                <div
                  className="break-inside-avoid mb-3 sm:mb-4 cursor-pointer group"
                  onClick={() => openLightbox(i)}
                >
                  <div className="relative overflow-hidden rounded-xl soft-shadow">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-auto object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                    {/* Corner accents on hover */}
                    <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-white/0 group-hover:border-white/50 transition-all duration-500 rounded-tr-sm" />
                    <div className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-white/0 group-hover:border-white/50 transition-all duration-500 rounded-bl-sm" />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 sm:pb-28 px-4">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-8 h-px bg-blush" />
              <div className="w-1.5 h-1.5 rounded-full bg-warm-gold" />
              <div className="w-8 h-px bg-blush" />
            </div>
            <h2
              className="text-3xl sm:text-4xl font-light text-text-primary mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Prenota il tuo servizio
            </h2>
            <p
              className="text-xl text-warm-gold mb-8"
              style={{ fontFamily: "var(--font-accent)" }}
            >
              Il ritratto che rimane per sempre
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={SITE.phoneLink}
                className="group flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-text-primary text-background text-sm font-medium hover:bg-warm-gold transition-all duration-500 hover:shadow-xl cursor-pointer"
              >
                <Phone size={16} />
                {SITE.phone}
              </a>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#25D366] text-white text-sm font-medium hover:bg-[#20BD5C] transition-all duration-300 hover:shadow-xl cursor-pointer"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <Lightbox
        images={images}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
}
