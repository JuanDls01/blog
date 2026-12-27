export type GalleryPhoto = {
  /** Path under public/, e.g. /gallery/nyc-central-park.jpg */
  src: string;
  alt: Localized;
  caption: Localized;
  /** When it was taken, YYYY-MM-DD */
  date: string;
  /** CSS object-position for the 4:5 crop, when the subject is off-centre */
  position?: string;
};

type Localized = { es: string; en: string };

/**
 * Photos for the home contact sheet (up to 12), newest first. The section
 * stays hidden while this list is empty.
 */
export const gallery: GalleryPhoto[] = [
  {
    src: "/gallery/nyc-manhattan-bridge.jpg",
    alt: {
      es: "El Manhattan Bridge entre los edificios de ladrillo de Washington Street, en DUMBO",
      en: "The Manhattan Bridge framed by the brick buildings of Washington Street in DUMBO",
    },
    caption: { es: "Nueva York", en: "New York" },
    date: "2026-12-12",
  },
  {
    src: "/gallery/nyc-times-square.jpg",
    alt: {
      es: "Juani parado en Times Square entre pantallas gigantes",
      en: "Juani standing in Times Square among giant billboards",
    },
    caption: { es: "Times Square", en: "Times Square" },
    date: "2026-12-09",
  },
  {
    src: "/gallery/nyc-rockefeller.jpg",
    alt: {
      es: "El árbol de Navidad del Rockefeller Center iluminado de noche",
      en: "The Rockefeller Center Christmas tree lit up at night",
    },
    caption: { es: "Rockefeller", en: "Rockefeller" },
    date: "2026-12-07",
  },
  {
    src: "/gallery/nyc-vessel.jpg",
    alt: {
      es: "El Vessel de Hudson Yards de noche, rodeado de luces navideñas",
      en: "The Vessel at Hudson Yards at night, surrounded by holiday lights",
    },
    caption: { es: "Hudson Yards", en: "Hudson Yards" },
    date: "2026-12-06",
  },
  {
    src: "/gallery/hoka.jpg",
    alt: {
      es: "Selfie corriendo con remera de Hoka, junto a una compañera, en una avenida arbolada",
      en: "Running selfie in a Hoka shirt next to a fellow runner on a tree-lined avenue",
    },
    caption: { es: "Carrera Hoka", en: "Hoka run" },
    date: "2026-11-01",
    position: "60% center",
  },
  {
    src: "/gallery/nerdearla.jpg",
    alt: {
      es: "Una laptop abierta con la landing de ShippersLab en el stand de Nerdearla",
      en: "A laptop showing the ShippersLab landing page at the Nerdearla booth",
    },
    caption: { es: "Nerdearla", en: "Nerdearla" },
    date: "2026-09-25",
  },
  {
    src: "/gallery/media-maraton.jpg",
    alt: {
      es: "Selfie después de la media maratón, con la medalla y abrazado a una compañera",
      en: "Selfie after the half marathon, holding the medal with a friend",
    },
    caption: { es: "Media maratón", en: "Half marathon" },
    date: "2026-08-23",
    position: "35% center",
  },
  {
    src: "/gallery/recibida.jpg",
    alt: {
      es: "Juani de traje sosteniendo un cartel que dice Ingeniero Industrial De los Santos",
      en: "Juani in a suit holding a sign that reads Industrial Engineer De los Santos",
    },
    caption: { es: "Me recibí", en: "Graduation" },
    date: "2026-06-12",
  },
  {
    src: "/gallery/brasil-playa.jpg",
    alt: {
      es: "Juani con los brazos abiertos en un sendero entre palmeras, con el mar detrás",
      en: "Juani with open arms on a path between palm trees, the sea behind",
    },
    caption: { es: "Brasil", en: "Brazil" },
    date: "2026-04-20",
  },
  {
    src: "/gallery/brasil-palmeras.jpg",
    alt: {
      es: "Un camino de ladrillo entre palmeras altas al atardecer",
      en: "A brick path between tall palm trees at sunset",
    },
    caption: { es: "Brasil", en: "Brazil" },
    date: "2026-04-25",
  },
  {
    src: "/gallery/brasil-atardecer.jpg",
    alt: {
      es: "Una pasarela de madera iluminada hacia un atardecer naranja",
      en: "A lit wooden boardwalk leading into an orange sunset",
    },
    caption: { es: "Brasil", en: "Brazil" },
    date: "2026-04-25",
  },
  {
    src: "/gallery/puma-hq.jpg",
    alt: {
      es: "Frente al logo de PUMA en sus oficinas centrales de Herzogenaurach, Alemania",
      en: "In front of the PUMA logo at its headquarters in Herzogenaurach, Germany",
    },
    caption: { es: "PUMA HQ", en: "PUMA HQ" },
    date: "2024-11-21",
  },
];
