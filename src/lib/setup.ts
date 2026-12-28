export type SetupKey =
  | "desk"
  | "arm"
  | "monitor"
  | "camera"
  | "computer"
  | "pad"
  | "keyboard"
  | "mouse"
  | "earbuds";

export type SetupItem = {
  /** Brand and model */
  name: string;
  /** One short line, e.g. a size or a resolution */
  spec?: { es: string; en: string };
  /** Where to buy it. The card hides the link without it */
  url?: string;
};

export const setup: Record<SetupKey, SetupItem> = {
  desk: {
    name: "INPRO Standing Desk Standard",
    spec: { es: "Tapa maple de 120 × 60 cm", en: "Maple top, 120 × 60 cm" },
    url: "https://inpro.ar/productos/standing-desk-standard-solo-estructura",
  },
  arm: {
    name: "Gadnic Dual",
    spec: { es: "Resorte mecánico, VESA", en: "Mechanical spring, VESA" },
    url: "https://articulo.mercadolibre.com.ar/MLA-1976288926-soporte-brazo-de-monitor-dual-gadnic-resorte-mecanico-2-monitores-vesa-ajuste-altura-inclinacion-negro-_JM",
  },
  monitor: {
    name: "Acer Nitro KG271U",
    spec: { es: "27″ QHD IPS, 180 Hz", en: "27″ QHD IPS, 180 Hz" },
    url: "https://www.amazon.com/dp/B0D8LH2VSP",
  },
  camera: {
    name: "HyperX Vision S",
    spec: { es: "Webcam 4K", en: "4K webcam" },
    url: "https://fullh4rd.com.ar/prod/27455/webcam-hyperx-vision-s-4k-75x30aa",
  },
  computer: {
    name: "Apple Mac mini",
    spec: { es: "M4, 16 GB", en: "M4, 16 GB" },
    url: "https://www.apple.com/mac-mini/",
  },
  pad: {
    name: "Primoffice Pmat",
    spec: { es: "80 × 40 cm", en: "80 × 40 cm" },
    url: "https://articulo.mercadolibre.com.ar/MLA-1117443546-mouse-pad-grande-xl-80cm-x-40cm-home-office-pmat-primoffice-_JM",
  },
  keyboard: {
    name: "Logitech MX Keys Mini",
    spec: { es: "Grafito, en español", en: "Graphite, Spanish layout" },
    url: "https://articulo.mercadolibre.com.ar/MLA-1552222604-teclado-logitech-mx-keys-mini-master-series-qwerty-espanol-color-grafito-con-luz-blanca-_JM",
  },
  mouse: {
    name: "Logitech M720 Triathlon",
    spec: { es: "Inalámbrico, multidispositivo", en: "Wireless, multi-device" },
    url: "https://articulo.mercadolibre.com.ar/MLA-2141754264-mouse-triathlon-m720-inalambrico-multidispositivo-logitech-color-negro-_JM",
  },
  earbuds: { name: "Apple AirPods" },
};
