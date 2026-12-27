export type GalleryPhoto = {
  /** Path under public/, e.g. /gallery/nyc-central-park.jpg */
  src: string;
  alt: Localized;
  caption: Localized;
};

type Localized = { es: string; en: string };

/**
 * Photos for the home polaroid board (up to 8). The section stays hidden
 * while this list is empty.
 */
export const gallery: GalleryPhoto[] = [];
