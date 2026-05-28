import Link from "next/link";
import { SITE, SERVICES } from "@/lib/constants";
import { Heart } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
  PinterestIcon,
} from "@/components/icons/SocialIcons";

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-blush/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="flex flex-col leading-tight mb-4">
              <span
                className="text-2xl font-semibold tracking-wide text-text-primary"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Madymar
              </span>
              <span className="text-xs tracking-[0.3em] uppercase text-text-muted">
                Photography
              </span>
            </Link>
            <p className="text-sm text-text-muted leading-relaxed max-w-xs">
              {SITE.tagline}
            </p>
          </div>

          {/* Services */}
          <div>
            <h4
              className="text-lg font-semibold text-text-primary mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Servizi
            </h4>
            <ul className="space-y-2">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/${s.slug}`}
                    className="text-sm text-text-muted hover:text-rose transition-colors cursor-pointer"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-lg font-semibold text-text-primary mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Contatti
            </h4>
            <div className="space-y-2 text-sm text-text-muted">
              <a
                href={SITE.phoneLink}
                className="block hover:text-rose transition-colors cursor-pointer"
              >
                {SITE.phone}
              </a>
              <a
                href={SITE.emailLink}
                className="block hover:text-rose transition-colors cursor-pointer"
              >
                {SITE.email}
              </a>
              <p>{SITE.address}</p>
              <p className="text-xs mt-3">P.IVA: {SITE.piva}</p>
            </div>

            {/* Social */}
            <div className="flex gap-3 mt-4">
              <a
                href={SITE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-blush/30 text-text-muted hover:bg-blush hover:text-text-primary transition-all cursor-pointer"
                aria-label="Facebook"
              >
                <FacebookIcon size={16} />
              </a>
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-blush/30 text-text-muted hover:bg-blush hover:text-text-primary transition-all cursor-pointer"
                aria-label="Instagram"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href={SITE.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-blush/30 text-text-muted hover:bg-blush hover:text-text-primary transition-all cursor-pointer"
                aria-label="YouTube"
              >
                <YoutubeIcon size={16} />
              </a>
              <a
                href={SITE.social.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-blush/30 text-text-muted hover:bg-blush hover:text-text-primary transition-all cursor-pointer"
                aria-label="Pinterest"
              >
                <PinterestIcon size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-blush/20 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-text-muted">
          <p>
            &copy; {new Date().getFullYear()} Madymar Photography. Tutti i
            diritti riservati.
          </p>
          <p className="flex items-center gap-1">
            Made with <Heart size={12} className="text-rose" /> a Varese
          </p>
        </div>
      </div>
    </footer>
  );
}
