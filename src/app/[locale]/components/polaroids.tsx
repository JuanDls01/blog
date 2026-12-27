import Image from "next/image";
import type { GalleryPhoto } from "@/lib/gallery";

// Scattered layout: one slot per photo, cycled if there are more photos
const SLOTS = [
  { left: "4%", top: "7%", rotate: -7, width: 106 },
  { left: "25%", top: "3%", rotate: 5, width: 120 },
  { left: "48%", top: "9%", rotate: -3, width: 100 },
  { left: "72%", top: "5%", rotate: 8, width: 112 },
  { left: "8%", top: "54%", rotate: 4, width: 120 },
  { left: "33%", top: "53%", rotate: -6, width: 102 },
  { left: "55%", top: "56%", rotate: 3, width: 116 },
  { left: "78%", top: "53%", rotate: -9, width: 98 },
];

/**
 * Polaroid board: hovering the board blurs every photo except the one under
 * the pointer, which straightens and lifts.
 */
export function Polaroids({ photos, locale }: { photos: GalleryPhoto[]; locale: "es" | "en" }) {
  return (
    <div className="group/board relative h-[340px] overflow-hidden rounded-2xl border border-line bg-surface bg-[radial-gradient(var(--line)_1px,transparent_1px)] [background-size:16px_16px] sm:h-[380px]">
      {photos.slice(0, SLOTS.length).map((photo, i) => {
        const slot = SLOTS[i];
        return (
          <figure
            key={photo.src}
            tabIndex={0}
            style={{ left: slot.left, top: slot.top, width: slot.width, rotate: `${slot.rotate}deg` }}
            className="absolute m-0 rounded-[3px] bg-[#f4efe6] px-[7px] pt-[7px] shadow-[0_10px_28px_rgba(0,0,0,0.35)] outline-none transition-[rotate,scale,filter] duration-[450ms] ease-out-strong group-hover/board:blur-[3px] group-hover/board:brightness-[0.55] hover:z-20 hover:!rotate-0 hover:scale-[1.12] hover:!blur-none hover:!brightness-100 focus-visible:z-20 focus-visible:!rotate-0 focus-visible:scale-[1.12] focus-visible:!blur-none focus-visible:!brightness-100 motion-reduce:transition-none"
          >
            <Image
              src={photo.src}
              alt={photo.alt[locale]}
              width={240}
              height={240}
              className="aspect-square w-full object-cover"
            />
            <figcaption className="truncate py-1.5 text-center text-[11.5px] text-[#3a3833]">
              {photo.caption[locale]}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
