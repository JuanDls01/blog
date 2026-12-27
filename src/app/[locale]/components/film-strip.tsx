import Image from "next/image";

export type FilmStripPhoto = {
  src: string;
  alt: string;
  caption: string;
  /** Already formatted, e.g. "dic '26" */
  date: string;
  /** object-position for the 4:5 crop */
  position?: string;
};

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const SECONDS_PER_PHOTO = 5;

function Frame({ photo, copy }: { photo: FilmStripPhoto; copy: boolean }) {
  return (
    <li className={`w-[150px] shrink-0 pr-3 sm:w-[172px] ${copy ? "film-copy" : ""}`} aria-hidden={copy || undefined}>
      <figure tabIndex={copy ? undefined : 0} className="group m-0 rounded-md outline-none">
        <div className="overflow-hidden rounded-md outline outline-1 -outline-offset-1 outline-line group-focus-visible:outline-fg/40">
          <Image
            src={photo.src}
            alt={copy ? "" : photo.alt}
            width={320}
            height={400}
            sizes="172px"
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
  );
}

/**
 * Strip of photos drifting left in a loop, a little wider than the column
 * and fading out at both edges. Photos rest in
 * grayscale so the page stays achromatic; the hovered or focused one turns
 * to colour and the strip pauses. The second copy only exists to close the
 * loop, so it is hidden from assistive tech and the tab order, and with
 * reduced motion it goes away and the strip scrolls by hand.
 */
export function FilmStrip({ photos }: { photos: FilmStripPhoto[] }) {
  return (
    <div className="film-strip relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_56px,#000_calc(100%-56px),transparent)] sm:-mx-10">
      <ul
        className="film-track flex w-max"
        style={{ "--film-duration": `${photos.length * SECONDS_PER_PHOTO}s` } as React.CSSProperties}
      >
        {photos.map((photo) => (
          <Frame key={photo.src} photo={photo} copy={false} />
        ))}
        {photos.map((photo) => (
          <Frame key={`${photo.src}-copy`} photo={photo} copy />
        ))}
      </ul>
    </div>
  );
}
