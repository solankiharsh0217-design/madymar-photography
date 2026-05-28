"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import ParallaxImage from "@/components/ui/ParallaxImage";

export default function AboutTeaser() {
  return (
    <section className="py-24 sm:py-32 px-4 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blush/5 to-transparent" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative">
        {/* Image */}
        <ScrollReveal direction="left">
          <div className="relative pr-8 pb-8">
            <ParallaxImage speed={0.06}>
              <div className="relative rounded-2xl overflow-hidden soft-shadow">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://madymar.photography/wp-content/uploads/2021/02/servizio-fotografico-Varese-madymar-1024x682.jpeg"
                  alt="Mady - Madymar Photography"
                  className="w-full rounded-2xl"
                />
                {/* Overlay accent */}
                <div className="absolute inset-0 bg-gradient-to-tr from-warm-gold/10 to-transparent" />
              </div>
            </ParallaxImage>
            {/* Floating badge - positioned inside the padding area */}
            <div className="absolute bottom-0 right-0 bg-white rounded-2xl p-5 soft-shadow z-10">
              <p
                className="text-3xl font-light text-warm-gold"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                15+
              </p>
              <p className="text-xs text-text-muted tracking-wider uppercase">Anni di esperienza</p>
            </div>
          </div>
        </ScrollReveal>

        {/* Text */}
        <ScrollReveal direction="right">
          <div className="space-y-6 lg:pl-4">
            <p className="text-xs tracking-[0.4em] uppercase text-warm-gold font-medium">
              Chi sono
            </p>
            <h2
              className="text-4xl sm:text-5xl font-light text-text-primary leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Sono Mady
            </h2>

            {/* Handwritten quote */}
            <div className="relative pl-6 border-l-2 border-blush">
              <p
                className="text-2xl sm:text-3xl text-warm-gold leading-relaxed"
                style={{ fontFamily: "var(--font-accent)" }}
              >
                &ldquo;Amo immortalare il sentimento più grande che esista, l&apos;amore
                per i propri figli.&rdquo;
              </p>
            </div>

            <div className="space-y-4 text-text-muted leading-relaxed">
              <p>
                Il mio non è un semplice lavoro, è amore, passione, rispetto e
                consapevolezza dell&apos;importanza di un ricordo che rimarrà con voi
                per il resto della vostra vita.
              </p>
              <p>
                Mi occupo di tutto ciò che ruota attorno ad uno dei momenti più
                straordinari di una famiglia: ritratti di gravidanza, newborn,
                bambini, famiglia.
              </p>
              <p>
                Sono anche consulente certificata <span className="text-warm-gold font-medium">babywearing</span>.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-blush/30">
              {[
                { number: "15+", label: "Anni" },
                { number: "500+", label: "Servizi" },
                { number: "100%", label: "Passione" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p
                    className="text-2xl sm:text-3xl font-light text-text-primary"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {stat.number}
                  </p>
                  <p className="text-xs text-text-muted tracking-wider uppercase mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
