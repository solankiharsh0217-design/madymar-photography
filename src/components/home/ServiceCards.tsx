"use client";

import Link from "next/link";
import { Baby, Heart, Cake, Palette, Sparkles, Stars, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SERVICES } from "@/lib/constants";

const iconMap: Record<string, React.ReactNode> = {
  Baby: <Baby size={32} strokeWidth={1.5} />,
  Heart: <Heart size={32} strokeWidth={1.5} />,
  Cake: <Cake size={32} strokeWidth={1.5} />,
  Palette: <Palette size={32} strokeWidth={1.5} />,
  Sparkles: <Sparkles size={32} strokeWidth={1.5} />,
  Stars: <Stars size={32} strokeWidth={1.5} />,
};

const serviceImages: Record<string, string> = {
  newborn: "https://madymar.photography/wp-content/uploads/2021/09/5O0B4656madymar-683x1024.jpg",
  maternity: "https://madymar.photography/wp-content/uploads/2021/02/5O0B3652mm-683x1024.jpg",
  "smash-cake": "https://madymar.photography/wp-content/uploads/2021/02/leosmash-1909.jpg",
  "fine-art": "https://madymar.photography/wp-content/uploads/2021/09/madymar-fine-art03-683x1024.jpg",
  boudoir: "https://madymar.photography/wp-content/uploads/2021/09/5O0B6837madymarmm-683x1024.jpg",
  "body-projection": "https://madymar.photography/wp-content/uploads/2021/02/proiezione-9338-200x300.jpg",
};

export default function ServiceCards() {
  return (
    <section id="servizi" className="py-24 sm:py-32 px-4 relative">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%233D3229' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="max-w-6xl mx-auto relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.4em] uppercase text-warm-gold mb-4 font-medium">
              I miei servizi
            </p>
            <h2
              className="text-4xl sm:text-5xl md:text-6xl font-light text-text-primary"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Servizi Fotografici
            </h2>
            <div className="flex items-center justify-center gap-3 mt-6">
              <div className="w-12 h-px bg-blush" />
              <div className="w-1.5 h-1.5 rounded-full bg-warm-gold" />
              <div className="w-12 h-px bg-blush" />
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service, i) => (
            <ScrollReveal key={service.slug} delay={i * 100} direction="up">
              <Link href={`/${service.slug}`} className="block group h-full">
                <div className="relative h-full rounded-2xl overflow-hidden soft-shadow transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 bg-white">
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={serviceImages[service.slug]}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    {/* Icon on image */}
                    <div
                      className="absolute bottom-4 left-4 w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md bg-white/20 border border-white/30 text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-white/30"
                    >
                      {iconMap[service.icon]}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3
                      className="text-xl font-semibold text-text-primary mb-2 transition-colors duration-300 group-hover:text-warm-gold"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {service.title}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <div className="flex items-center gap-2 text-sm font-medium text-warm-gold opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-10px] group-hover:translate-x-0">
                      Scopri di più
                      <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
