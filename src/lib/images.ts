export interface ImageItem {
  src: string;
  alt: string;
  service: string;
  width?: number;
  height?: number;
}

const BASE = "https://madymar.photography/wp-content/uploads";

export const HERO_IMAGES: ImageItem[] = [
  {
    src: `${BASE}/2021/02/5O0B7125mm.jpg`,
    alt: "Madymar Photography - ritratto bambini",
    service: "home",
  },
  {
    src: `${BASE}/2021/09/5O0B6739madymarmm-1024x682.jpg`,
    alt: "Madymar Photography - newborn",
    service: "home",
  },
  {
    src: `${BASE}/2021/02/servizio-fotografico-Varese-madymar-1024x682.jpeg`,
    alt: "Madymar Photography - maternity",
    service: "home",
  },
];

export const NEWBORN_IMAGES: ImageItem[] = [
  { src: `${BASE}/2021/09/5O0B4656madymar-683x1024.jpg`, alt: "Newborn ritratto", service: "newborn" },
  { src: `${BASE}/2021/02/97151201_2608864029215492_5731288987818000384_o-1024x1024.jpg`, alt: "Newborn fotomontaggio", service: "newborn" },
  { src: `${BASE}/2021/02/5O0B6544-copia-683x1024.jpg`, alt: "Newborn studio", service: "newborn" },
  { src: `${BASE}/2021/02/85181289_2446976532070910_5838772532970258432_o-1024x683.jpg`, alt: "Newborn dettagli", service: "newborn" },
  { src: `${BASE}/2021/02/90434044_2498096666958896_2879267855294005248_o-1024x683.jpg`, alt: "Newborn con famiglia", service: "newborn" },
  { src: `${BASE}/2021/02/97255521_2618487371586491_7035976584917942272_o-1024x702.jpg`, alt: "Newborn posa", service: "newborn" },
  { src: `${BASE}/2021/02/98350376_2627357924032769_6623457049290211328_o-1024x683.jpg`, alt: "Newborn sonno", service: "newborn" },
  { src: `${BASE}/2021/06/madymarvarese-1024x683.jpg`, alt: "Newborn studio session", service: "newborn" },
  { src: `${BASE}/2021/09/5O0B0682madymarmm-683x1024.jpg`, alt: "Newborn bimba", service: "newborn" },
  { src: `${BASE}/2021/02/5O0B6461mm.jpg`, alt: "Newborn ritratto 2", service: "newborn" },
  { src: `${BASE}/2021/02/5O0B0493cc.jpg`, alt: "Newborn dettaglio", service: "newborn" },
  { src: `${BASE}/2021/02/100386116_2629825207119374_5627772991719866368_o-1024x683.jpg`, alt: "Newborn famiglia", service: "newborn" },
];

export const MATERNITY_IMAGES: ImageItem[] = [
  { src: `${BASE}/2021/02/servizio-fotografico-Varese-madymar-1024x682.jpeg`, alt: "Maternity sesione", service: "maternity" },
  { src: `${BASE}/2021/09/5O0B6414madymarmm-683x1024.jpg`, alt: "Maternity ritratto", service: "maternity" },
  { src: `${BASE}/2021/09/madymar5O0B1496mm-683x1024.jpg`, alt: "Maternity luce naturale", service: "maternity" },
  { src: `${BASE}/2021/02/milena-4388-683x1024.jpg`, alt: "Maternity studio", service: "maternity" },
  { src: `${BASE}/2021/02/5O0B3652mm-683x1024.jpg`, alt: "Maternity esterna", service: "maternity" },
  { src: `${BASE}/2021/02/5O0B7039mm-683x1024.jpg`, alt: "Maternity con partner", service: "maternity" },
  { src: `${BASE}/2021/02/5O0B6782mm-683x1024.jpg`, alt: "Maternity bokeh", service: "maternity" },
  { src: `${BASE}/2021/02/5O0B9150_mm-683x1024.jpg`, alt: "Maternity morbidezza", service: "maternity" },
  { src: `${BASE}/2021/02/Laura5O0B1697-683x1024.jpg`, alt: "Maternity eleganza", service: "maternity" },
  { src: `${BASE}/2021/02/5O0B3226mmm-683x1024.jpg`, alt: "Maternity calore", service: "maternity" },
  { src: `${BASE}/2021/02/5O0B0948mm-683x1024.jpg`, alt: "Maternity tenerezza", service: "maternity" },
  { src: `${BASE}/2021/02/IMG_2139mm.jpg`, alt: "Maternity outdoor", service: "maternity" },
];

export const SMASH_CAKE_IMAGES: ImageItem[] = [
  { src: `${BASE}/2021/02/leosmash-1909.jpg`, alt: "Smash cake festa", service: "smash-cake" },
  { src: `${BASE}/2021/02/5O0B6284mmm-683x1024.jpg`, alt: "Smash cake torta", service: "smash-cake" },
  { src: `${BASE}/2021/02/5O0B9475mm-683x1024.jpg`, alt: "Smash cake divertimento", service: "smash-cake" },
  { src: `${BASE}/2021/02/5O0B9532mm-683x1024.jpg`, alt: "Smash cake panna", service: "smash-cake" },
  { src: `${BASE}/2021/12/smash-cake-madymar-varese-683x1024.jpg`, alt: "Smash cake primo compleanno", service: "smash-cake" },
  { src: `${BASE}/2021/12/smash-cake-madymar-varese01-682x1024.jpg`, alt: "Smash cake bagno", service: "smash-cake" },
  { src: `${BASE}/2021/12/smash-cake-madymar-varese02-683x1024.jpg`, alt: "Smash cake sorriso", service: "smash-cake" },
];

export const FINE_ART_IMAGES: ImageItem[] = [
  { src: `${BASE}/2021/09/madymar-fine-art03-683x1024.jpg`, alt: "Fine art ritratto", service: "fine-art" },
  { src: `${BASE}/2021/09/madymar-fine-art05-683x1024.jpg`, alt: "Fine art pittura", service: "fine-art" },
  { src: `${BASE}/2021/02/127764268_3146830778752145_7675985161811971499_o-683x1024.jpg`, alt: "Fine art classico", service: "fine-art" },
  { src: `${BASE}/2021/02/5O0B9480_pp-683x1024.jpg`, alt: "Fine art artistico", service: "fine-art" },
];

export const BOUDOIR_IMAGES: ImageItem[] = [
  { src: `${BASE}/2021/09/5O0B6837madymarmm-683x1024.jpg`, alt: "Boudoir eleganza", service: "boudoir" },
  { src: `${BASE}/2021/02/5O0B5669mm-683x1024.jpg`, alt: "Boudoir sensualità", service: "boudoir" },
  { src: `${BASE}/2021/02/senza-titolo-5O0B9284-2-683x1024.jpg`, alt: "Boudoir arte", service: "boudoir" },
  { src: `${BASE}/2021/02/sabry-pubblicare-683x1024.jpg`, alt: "Boudoir ritratto", service: "boudoir" },
  { src: `${BASE}/2021/02/amy-683x1024.jpg`, alt: "Boudoir bellezza", service: "boudoir" },
  { src: `${BASE}/2021/02/boudoir-mady.jpg`, alt: "Boudoir luce", service: "boudoir" },
  { src: `${BASE}/2021/02/5O0B6977_pp.jpg`, alt: "Boudoir pose", service: "boudoir" },
  { src: `${BASE}/2021/02/5O0B5449mmc.jpg`, alt: "Boudoir comfort", service: "boudoir" },
  { src: `${BASE}/2021/02/5O0B5207_ppmm.jpg`, alt: "Boudoir fiducia", service: "boudoir" },
  { src: `${BASE}/2021/02/naymapp.jpg`, alt: "Boudoir empowement", service: "boudoir" },
];

export const BODY_PROJECTION_IMAGES: ImageItem[] = [
  { src: `${BASE}/2021/02/proiezione-9338-200x300.jpg`, alt: "Body projection arte", service: "body-projection" },
  { src: `${BASE}/2021/02/pr-200x300.jpg`, alt: "Body projection colori", service: "body-projection" },
  { src: `${BASE}/2021/02/bodypx-9748-200x300.jpg`, alt: "Body projection astratto", service: "body-projection" },
];

export const PORTFOLIO_IMAGES: ImageItem[] = [
  ...NEWBORN_IMAGES.slice(0, 3),
  ...MATERNITY_IMAGES.slice(0, 3),
  ...SMASH_CAKE_IMAGES.slice(0, 2),
  ...FINE_ART_IMAGES.slice(0, 2),
  ...BOUDOIR_IMAGES.slice(0, 2),
  ...BODY_PROJECTION_IMAGES,
];

export const SERVICE_IMAGES: Record<string, ImageItem[]> = {
  newborn: NEWBORN_IMAGES,
  maternity: MATERNITY_IMAGES,
  "smash-cake": SMASH_CAKE_IMAGES,
  "fine-art": FINE_ART_IMAGES,
  boudoir: BOUDOIR_IMAGES,
  "body-projection": BODY_PROJECTION_IMAGES,
};
