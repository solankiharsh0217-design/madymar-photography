import ServicePage from "@/components/service/ServicePage";
import { BOUDOIR_IMAGES } from "@/lib/images";

export const metadata = {
  title: "Servizio Fotografico Boudoir | Madymar Photography Varese",
  description:
    "Esalta la tua bellezza e sensualità, con classe e senza mai cadere nel volgare.",
};

export default function BoudoirPage() {
  return (
    <ServicePage
      title="Boudoir"
      subtitle="Servizio Fotografico"
      description="Il servizio fotografico boudoir esalta la tua bellezza e sensualità, con classe e senza mai cadere nel volgare. I servizi fotografici di boudoir sono diventati molto popolari perché ogni donna vuole e ha bisogno di sentirsi bella e unica a modo suo. Si tratta proprio di amarti e sentirti bene con te stessa. Le foto boudoir non sono offensive ne volgari. Non devi per forza essere nuda per sentirti sexy. Non importa quanti anni hai o che taglia porti. Sei bella a modo tuo. Il mio servizio sarà come un massaggio all'autostima, sarà un'emozione, un'esperienza, una coccola autentica che ciascuna donna si merita."
      images={BOUDOIR_IMAGES}
      heroImage="https://madymar.photography/wp-content/uploads/2021/09/5O0B6837madymarmm-683x1024.jpg"
    />
  );
}
