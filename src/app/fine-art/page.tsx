import ServicePage from "@/components/service/ServicePage";
import { FINE_ART_IMAGES } from "@/lib/images";

export const metadata = {
  title: "Servizio Fotografico Fine Art | Madymar Photography Varese",
  description:
    "Quando la fotografia incontra l'arte. Ritratti unici che evocano i dipinti d'epoca.",
};

export default function FineArtPage() {
  return (
    <ServicePage
      title="Fine Art"
      subtitle="Servizio Fotografico"
      description="Quando la fotografia incontra l'arte, il servizio fotografico fine art è un servizio pensato per produrre dei ritratti che evocano i dipinti d'epoca. Ritratti unici che sono pensati per essere appesi alle pareti di casa. Si parla di stampa 'fine art' quando questa è eseguita da un laboratorio dotato di apparecchiature e materiali di un certo livello con operatori qualificati che seguono il processo di stampa."
      images={FINE_ART_IMAGES}
      heroImage="https://madymar.photography/wp-content/uploads/2021/09/madymar-fine-art03-683x1024.jpg"
    />
  );
}
