import ServicePage from "@/components/service/ServicePage";
import { NEWBORN_IMAGES } from "@/lib/images";

export const metadata = {
  title: "Servizio Fotografico Newborn | Madymar Photography Varese",
  description:
    "Il servizio fotografico newborn è consigliato nei primi 15 giorni di vita del bambino. Ritratti che rimangono per sempre.",
};

export default function NewbornPage() {
  return (
    <ServicePage
      title="Newborn"
      subtitle="Servizio Fotografico"
      description="Il servizio fotografico newborn è consigliato nei primi 15 giorni di vita del bambino e mira a fermare nel tempo l'immenso amore che l'arrivo di una nuova vita porta con sè. Il servizio si effettua in studio ed ha una durata di 3-4 ore poichè è pensato proprio per assecondare i naturali ritmi del bambino, sonno-allattamento. Saranno scattate anche delle foto insieme ai genitori e fratellino o sorellina."
      bookingNote="Quanto tempo prima va prenotato il servizio newborn? Durante la gravidanza, preferibilmente con 1 mese di anticipo rispetto al DPP, ma se hai appena partorito contattami comunque."
      images={NEWBORN_IMAGES}
      heroImage="https://madymar.photography/wp-content/uploads/2021/09/5O0B4656madymar-683x1024.jpg"
    />
  );
}
