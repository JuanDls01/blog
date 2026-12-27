/** Square company mark on its brand background. Works in server and client components. */
export function CompanyLogo({
  logo,
  className,
}: {
  logo: { src: string; bg: string; inset: string };
  className: string;
}) {
  return (
    <span
      className={`relative flex shrink-0 items-center justify-center overflow-hidden after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] ${className}`}
      style={{ backgroundColor: logo.bg }}
    >
      {/* Sized against the mark itself: a % padding would resolve against the parent's width */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo.src}
        alt=""
        className="object-contain"
        style={{ width: `calc(100% - 2 * ${logo.inset})`, height: `calc(100% - 2 * ${logo.inset})` }}
        draggable={false}
      />
    </span>
  );
}
