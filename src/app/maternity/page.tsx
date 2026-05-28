import ServicePage from "@/components/service/ServicePage";
import { MATERNITY_IMAGES } from "@/lib/images";

export const metadata = {
  title: "Servizio Fotografico Maternity | Madymar Photography Varese",
  description:
    "La gravidanza è un momento davvero magico. Servizio fotografico maternity tra la 26esima e la 36esima settimana.",
};

export default function MaternityPage() {
  return (
    <ServicePage
      title="Maternity"
      subtitle="Servizio Fotografico"
      description="La gravidanza è un momento davvero magico e penso che ogni madre merita di poter avere un ricordo così. Il servizio fotografico Maternity è un regalo prezioso per tenere vivo un momento così magico. Il servizio durante la gravidanza è consigliato tra la 26 e la 36 settimana di gravidanza. Gli scatti vengono eseguiti nel mio studio e se il tempo lo consente anche in esterna e prevede anche la partecipazione del futuro papà, fratellino o sorellina. Durata circa 1,30 /2 ore."
      images={MATERNITY_IMAGES}
      heroImage="https://madymar.photography/wp-content/uploads/2021/02/servizio-fotografico-Varese-madymar-1024x682.jpeg"
    />
  );
}
