"use client";

import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import FloatingParticles from "@/components/ui/FloatingParticles";
import { SITE } from "@/lib/constants";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Ken Burns effect */}
      <div className="absolute inset-0">
        <div
          className={`w-full h-full transition-transform duration-[20s] ease-out ${
            loaded ? "scale-110" : "scale-100"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://madymar.photography/wp-content/uploads/2021/02/5O0B7125mm.jpg"
            alt="Madymar Photography hero"
            className="w-full h-full object-cover"
          />
        </div>
        {/* Dark overlays for text contrast */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />
      </div>

      {/* Floating Particles */}
      <FloatingParticles count={22} />

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-8 w-px h-32 bg-gradient-to-b from-transparent via-white/30 to-transparent opacity-40 hidden lg:block" />
      <div className="absolute top-1/3 right-8 w-px h-24 bg-gradient-to-b from-transparent via-white/20 to-transparent opacity-30 hidden lg:block" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Top accent line */}
        <div className={`w-12 h-px bg-warm-gold mx-auto mb-6 transition-all duration-1000 delay-300 ${
          loaded ? "w-16 opacity-100" : "w-0 opacity-0"
        }`} />

        {/* Eyebrow */}
        <p className="text-xs sm:text-sm tracking-[0.5em] uppercase text-white/80 mb-6 opacity-0 animate-[fade-in-up_0.8s_ease-out_0.4s_forwards]">
          Servizi Fotografici Varese
        </p>

        {/* Main title */}
        <div className="overflow-hidden mb-2">
          <h1
            className="text-6xl sm:text-7xl md:text-8xl lg:text-[10rem] font-light text-white tracking-tight opacity-0 animate-[scale-in_1s_ease-out_0.6s_forwards]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Madymar
          </h1>
        </div>

        {/* Subtitle */}
        <div className="overflow-hidden mb-8">
          <p
            className="text-xl sm:text-2xl md:text-3xl text-white/80 font-light tracking-[0.2em] uppercase opacity-0 animate-[fade-in-up_0.8s_ease-out_0.9s_forwards]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Photography
          </p>
        </div>

        {/* Divider with dot */}
        <div className="flex items-center justify-center gap-3 mb-8 opacity-0 animate-[fade-in_1s_ease-out_1.1s_forwards]">
          <div className="w-8 h-px bg-white/40" />
          <div className="w-1.5 h-1.5 rounded-full bg-warm-gold" />
          <div className="w-8 h-px bg-white/40" />
        </div>

        {/* Description */}
        <p className="text-base sm:text-lg text-white/75 max-w-xl mx-auto mb-10 leading-relaxed opacity-0 animate-[fade-in-up_0.8s_ease-out_1.2s_forwards] font-light">
          Fotografa specializzata in ritratti di gravidanza, newborn, bambini,
          famiglia, body projection e boudoir
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-[fade-in-up_0.8s_ease-out_1.4s_forwards]">
          <a
            href="#servizi"
            className="group relative px-10 py-4 rounded-full bg-white text-text-primary text-sm font-medium overflow-hidden transition-all duration-500 hover:shadow-xl cursor-pointer"
          >
            <span className="relative z-10">Scopri i Servizi</span>
            <div className="absolute inset-0 bg-warm-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </a>
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group px-10 py-4 rounded-full border border-white/40 text-white text-sm font-medium hover:bg-white/10 transition-all duration-300 cursor-pointer"
          >
            Prenota Ora
            <span className="inline-block ml-1 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-[fade-in_1s_ease-out_2s_forwards]">
        <span className="text-[10px] tracking-[0.3em] uppercase text-white/50">Scorri</span>
        <div className="w-5 h-8 rounded-full border border-white/30 flex justify-center pt-1.5">
          <div className="w-1 h-1.5 rounded-full bg-white/50 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
