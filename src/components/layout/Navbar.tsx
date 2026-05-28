"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { SITE, SERVICES } from "@/lib/constants";
import { Menu, X, Phone } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md soft-shadow py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-tight">
            <span
              className={`text-xl sm:text-2xl font-semibold tracking-wide transition-colors duration-500 ${
                scrolled ? "text-text-primary" : "text-white"
              }`}
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Madymar
            </span>
            <span
              className={`text-[10px] sm:text-xs tracking-[0.3em] uppercase transition-colors duration-500 ${
                scrolled ? "text-text-muted" : "text-white/70"
              }`}
              style={{ fontFamily: "var(--font-body)" }}
            >
              Photography
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <Link
              href="/"
              className={`text-sm transition-colors cursor-pointer ${
                scrolled ? "text-text-primary hover:text-warm-gold" : "text-white/90 hover:text-white"
              }`}
            >
              Home
            </Link>
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/${s.slug}`}
                className={`text-sm transition-colors cursor-pointer ${
                  scrolled ? "text-text-primary hover:text-warm-gold" : "text-white/90 hover:text-white"
                }`}
              >
                {s.shortTitle}
              </Link>
            ))}
          </div>

          {/* CTA + Phone */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={SITE.phoneLink}
              className={`flex items-center gap-2 text-sm transition-colors cursor-pointer ${
                scrolled ? "text-text-primary hover:text-warm-gold" : "text-white/90 hover:text-white"
              }`}
            >
              <Phone size={14} />
              <span>{SITE.phone}</span>
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 cursor-pointer transition-colors ${
              scrolled ? "text-text-primary" : "text-white"
            }`}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-white/95 backdrop-blur-lg flex flex-col items-center justify-center gap-6 animate-[fade-in_0.3s_ease-out]">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="text-2xl text-text-primary hover:text-warm-gold transition-colors cursor-pointer"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Home
          </Link>
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              href={`/${s.slug}`}
              onClick={() => setMobileOpen(false)}
              className="text-2xl text-text-primary hover:text-warm-gold transition-colors cursor-pointer"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {s.title}
            </Link>
          ))}
          <a
            href={SITE.phoneLink}
            className="mt-4 flex items-center gap-2 text-text-primary hover:text-warm-gold transition-colors cursor-pointer"
          >
            <Phone size={16} />
            <span>{SITE.phone}</span>
          </a>
        </div>
      )}
    </>
  );
}
