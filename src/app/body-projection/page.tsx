import ServicePage from "@/components/service/ServicePage";
import { BODY_PROJECTION_IMAGES } from "@/lib/images";

export const metadata = {
  title: "Servizio Fotografico Body Projection | Madymar Photography Varese",
  description:
    "Un'esperienza unica basata sulla proiezione di immagini sul corpo. Forme e colori che trasformano il nudo in arte.",
};

export default function BodyProjectionPage() {
  return (
    <ServicePage
      title="Body Projection"
      subtitle="Servizio Fotografico"
      description="Il servizio fotografico Body Projection è un servizio fotografico, un'esperienza unica basata sulla proiezione di immagini studiate ad hoc sul corpo nudo. Il risultato è incantevole: forme e colori si adagiano sulla pelle e le proiezioni seguono perfettamente le linee e le curve del corpo trasformandolo in un'opera d'arte vera e propria trasformando il nudo artistico in nudo astratto."
      images={BODY_PROJECTION_IMAGES}
      heroImage="https://madymar.photography/wp-content/uploads/2021/02/proiezione-9338-200x300.jpg"
    />
  );
}
