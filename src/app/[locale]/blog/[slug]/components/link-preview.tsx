import Image from "next/image";

/**
 * External link that shows a screenshot of the site above it while hovered
 * or focused. Only on devices with a real pointer; on touch it is a plain
 * link. Everything is a span because it lives inside paragraphs.
 *
 * MDX: <LinkPreview href="https://shipperslab.tech" image="/blog/x/preview.jpg">ShippersLab</LinkPreview>
 */
export function LinkPreview({
  href,
  image,
  children,
}: {
  href: string;
  image: string;
  children: React.ReactNode;
}) {
  const host = new URL(href).host.replace(/^www\./, "");

  return (
    <span className="group/preview relative inline-block">
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 z-30 hidden w-[300px] -translate-x-1/2 translate-y-1 scale-[0.97] overflow-hidden rounded-lg border border-line bg-bg opacity-0 shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-[opacity,translate,scale] duration-200 ease-out group-hover/preview:translate-y-0 group-hover/preview:scale-100 group-hover/preview:opacity-100 group-has-[a:focus-visible]/preview:translate-y-0 group-has-[a:focus-visible]/preview:scale-100 group-has-[a:focus-visible]/preview:opacity-100 motion-reduce:transition-opacity [@media(hover:hover)_and_(pointer:fine)]:block"
      >
        <Image src={image} alt="" width={600} height={375} className="m-0 block aspect-[16/10] w-full rounded-none object-cover object-top" />
        <span className="block border-t border-line px-3 py-2 font-mono text-[11.5px] text-faint">{host}</span>
      </span>
    </span>
  );
}
