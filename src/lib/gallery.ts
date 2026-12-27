export type GalleryPhoto = {
  /** Path under public/, e.g. /gallery/nyc-central-park.jpg */
  src: string;
  alt: Localized;
  caption: Localized;
  /** When it was taken, YYYY-MM-DD */
  date: string;
};

type Localized = { es: string; en: string };

/**
 * Photos for the home contact sheet (up to 8). The section stays hidden
 * while this list is empty.
 */
export const gallery: GalleryPhoto[] = [
  {
    src: "/gallery/nyc-manhattan-bridge.jpg",
    alt: {
      es: "El Manhattan Bridge entre los edificios de ladrillo de Washington Street, en DUMBO",
      en: "The Manhattan Bridge framed by the brick buildings of Washington Street in DUMBO",
    },
    caption: { es: "DUMBO", en: "DUMBO" },
    date: "2026-12-12",
  },
  {
    src: "/gallery/nyc-summit.jpg",
    alt: {
      es: "Dos personas sonriendo en el mirador SUMMIT One Vanderbilt con el Empire State detrás",
      en: "Two people smiling at the SUMMIT One Vanderbilt observatory with the Empire State Building behind",
    },
    caption: { es: "SUMMIT", en: "SUMMIT" },
    date: "2026-12-07",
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
    src: "/gallery/puma-hq.jpg",
    alt: {
      es: "Frente al logo de PUMA en sus oficinas centrales de Herzogenaurach, Alemania",
      en: "In front of the PUMA logo at its headquarters in Herzogenaurach, Germany",
    },
    caption: { es: "PUMA HQ", en: "PUMA HQ" },
    date: "2024-11-21",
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
    src: "/gallery/nyc-hamburger-america.jpg",
    alt: {
      es: "Una smash burger doble con queso de Hamburger America",
      en: "A double cheese smash burger from Hamburger America",
    },
    caption: { es: "Smash burger", en: "Smash burger" },
    date: "2026-12-10",
  },
  {
    src: "/gallery/nyc-nets.jpg",
    alt: {
      es: "El Barclays Center desde la tribuna, con los Brooklyn Nets calentando en la cancha",
      en: "Barclays Center from the stands, with the Brooklyn Nets warming up on court",
    },
    caption: { es: "Brooklyn Nets", en: "Brooklyn Nets" },
    date: "2026-12-10",
  },
];
