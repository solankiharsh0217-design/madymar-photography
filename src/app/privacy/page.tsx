import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Madymar Photography",
};

export default function PrivacyPage() {
  return (
    <section className="py-20 sm:py-28 px-4">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft size={16} />
          Home
        </Link>

        <h1
          className="text-3xl sm:text-4xl font-light text-text-primary mb-8"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Privacy Policy
        </h1>

        <div className="prose prose-lg max-w-none text-text-muted space-y-6">
          <h2
            className="text-2xl font-light text-text-primary"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            1. Titolare del trattamento
          </h2>
          <p>
            Il titolare del trattamento dei dati personali è Madymar Photography
            (P.IVA 03697480121), con sede in Varese, Italia.
          </p>

          <h2
            className="text-2xl font-light text-text-primary"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            2. Dati personali raccolti
          </h2>
          <p>
            Il sito raccoglie dati personali forniti voluntariamente dagli
            utenti, come nome, indirizzo email, numero di telefono, forniti
            tramite moduli di contatto o prenotazioni.
          </p>

          <h2
            className="text-2xl font-light text-text-primary"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            3. Finalità del trattamento
          </h2>
          <p>
            I dati personali vengono trattati per le seguenti finalità:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Gestione delle richieste di informazioni e prenotazioni</li>
            <li>Invio di comunicazioni relative ai servizi richiesti</li>
            <li>Adempimento degli obblighi legali e fiscali</li>
          </ul>

          <h2
            className="text-2xl font-light text-text-primary"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            4. Base giuridica del trattamento
          </h2>
          <p>
            Il trattamento si basa sul consenso dell&apos;interessato (art. 6,
            par. 1, lettera a, GDPR) e sull&apos;esecuzione di misure
            precontrattuali o contrattuali (art. 6, par. 1, lettera b, GDPR).
          </p>

          <h2
            className="text-2xl font-light text-text-primary"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            5. Cookie
          </h2>
          <p>
            Questo sito utilizza cookie tecnici necessari al funzionamento e,
            previo consenso, cookie di profilazione per migliorare
            l&apos;esperienza di navigazione.
          </p>

          <h2
            className="text-2xl font-light text-text-primary"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            6. Diritti dell&apos;interessato
          </h2>
          <p>
            In qualsiasi momento l&apos;utente può esercitare i diritti
            previsti dagli artt. 15-22 del GDPR, incluso il diritto di accesso,
            rettifica, cancellazione, limitazione, portabilità e opposizione
            al trattamento.
          </p>

          <h2
            className="text-2xl font-light text-text-primary"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            7. Contatti
          </h2>
          <p>
            Per esercitare i propri diritti o per qualsiasi richiesta relativa
            al trattamento dei dati personali, contattare:
            <a
              href="mailto:madymar@yahoo.com"
              className="text-rose hover:underline ml-1"
            >
              madymar@yahoo.com
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
