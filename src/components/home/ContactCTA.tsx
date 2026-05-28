"use client";

import { Phone, Mail, MessageCircle } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SITE } from "@/lib/constants";

export default function ContactCTA() {
  return (
    <section className="py-24 sm:py-32 px-4 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-surface via-background to-surface" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-blush/10 blur-[100px]" />

      <ScrollReveal>
        <div className="max-w-4xl mx-auto text-center relative">
          <p className="text-xs tracking-[0.4em] uppercase text-warm-gold mb-4 font-medium">
            Contattami
          </p>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-light text-text-primary mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Prenota il tuo servizio
          </h2>
          <p
            className="text-2xl sm:text-3xl text-warm-gold mb-12"
            style={{ fontFamily: "var(--font-accent)" }}
          >
            Il ritratto che rimane per sempre
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={SITE.phoneLink}
              className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-text-primary text-background text-sm font-medium hover:bg-warm-gold transition-all duration-500 hover:shadow-xl cursor-pointer"
            >
              <Phone size={16} />
              Chiama Ora
            </a>
            <a
              href={SITE.emailLink}
              className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-text-primary/20 text-text-primary text-sm font-medium hover:border-rose hover:text-rose transition-all duration-300 cursor-pointer"
            >
              <Mail size={16} />
              Invia Email
            </a>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#25D366] text-white text-sm font-medium hover:bg-[#20BD5C] transition-all duration-300 hover:shadow-xl cursor-pointer"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
