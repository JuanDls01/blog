import Image from "next/image";

export type ContactSheetPhoto = {
  src: string;
  alt: string;
  caption: string;
  /** Already formatted, e.g. "dic '26" */
  date: string;
  /** object-position for the 4:5 crop */
  position?: string;
};

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Even grid of photos, grayscale and dimmed at rest so the page stays
 * achromatic; the hovered or focused one turns to colour. Place and date
 * sit underneath in mono, like the writing tree's rows.
 */
export function ContactSheet({ photos }: { photos: ContactSheetPhoto[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4">
      {photos.map((photo) => (
        <li key={photo.src}>
          <figure tabIndex={0} className="group m-0 rounded-md outline-none">
            <div className="overflow-hidden rounded-md outline outline-1 -outline-offset-1 outline-line group-focus-visible:outline-fg/40">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={320}
                height={400}
                sizes="(min-width: 640px) 160px, 50vw"
                className="aspect-[4/5] w-full object-cover brightness-[0.8] grayscale transition-[filter,scale] duration-500 group-hover:scale-[1.03] group-hover:brightness-100 group-hover:grayscale-0 group-focus-visible:brightness-100 group-focus-visible:grayscale-0 motion-reduce:transition-none"
                style={{ transitionTimingFunction: EASE, objectPosition: photo.position }}
              />
            </div>
            <figcaption className="mt-2 flex items-baseline justify-between gap-2 font-mono text-[11.5px]">
              <span className="truncate text-muted transition-colors duration-150 group-hover:text-fg group-focus-visible:text-fg">
                {photo.caption}
              </span>
              <span className="shrink-0 text-faint tabular-nums">{photo.date}</span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
