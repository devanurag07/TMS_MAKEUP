"use client";

/**
 * Phone-gallery style selection mark for compare mode: drop it inside a `relative` wrapper,
 * right after the thumbnail image. Shows an empty ring in the corner; once picked, the ring
 * fills with the photo's compare position (1 = left of the slider, 2 = right) and the photo
 * gets a white frame. Purely visual: the thumbnail's own click handler does the selecting.
 */
export default function CompareSelectOverlay({
  order,
  className = "h-[180px]",
}: {
  /** 1-based position in the compare pair; 0 / -1 when not picked. */
  order: number;
  /** Must match the thumbnail image's height. */
  className?: string;
}) {
  const selected = order > 0;
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 top-0 rounded-3xl transition-all duration-150 ${className} ${
        selected ? "bg-white/15 ring-[5px] ring-inset ring-white" : "bg-black/20"
      }`}
    >
      <div
        className={`absolute top-3 right-3 flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-white text-2xl font-semibold shadow-[0_2px_8px_rgba(0,0,0,0.5)] transition-colors duration-150 ${
          selected ? "bg-white text-black" : "bg-black/40"
        }`}
      >
        {selected ? order : null}
      </div>
    </div>
  );
}
