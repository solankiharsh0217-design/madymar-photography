import ServicePage from "@/components/service/ServicePage";
import { SMASH_CAKE_IMAGES } from "@/lib/images";

export const metadata = {
  title: "Servizio Fotografico Smash Cake | Madymar Photography Varese",
  description:
    "Smash a cake - festeggia il primo compleanno del tuo bambino con un servizio fotografico divertente e spensierato.",
};

export default function SmashCakePage() {
  return (
    <ServicePage
      title="Smash Cake"
      subtitle="Servizio Fotografico"
      description="Lo smash a cake significa letteralmente 'distruggere una torta'. Questa particolare tradizione arriva dagli Stati Uniti e consiste nel lasciare liberi i bimbi di divertirsi spalmando, sporcandosi e anche mangiando una morbida torta creata per festeggiare il primo compleanno. Il servizio è interamente dedicato ad immortalare questo importante traguardo. Viene allestito un set appositamente dedicato dove il piccolo è libero di giocare e sporcarsi, rendendo così tutto spontaneo e divertente. E dopo essersi ben spalmati di panna si passa a un bel bagnetto caldo pieno di schiuma e bolle. Il servizio ha la durata di un'ora e mezza circa e si effettua in studio."
      images={SMASH_CAKE_IMAGES}
      heroImage="https://madymar.photography/wp-content/uploads/2021/02/leosmash-1909.jpg"
    />
  );
}
