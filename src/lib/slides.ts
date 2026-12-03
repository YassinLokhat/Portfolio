export interface Slide {
  src: string;
  alt?: string;
  caption?: string;
}

/** Numbered files such as origami-01.jpg … origami-75.jpg, as written in src/data. */
export interface SlideRange {
  directory?: string;
  prefix?: string;
  extension?: string;
  from?: number;
  to?: number;
  pad?: number;
  /** Alternative text; {n} and {total} are replaced by the photo number and count. */
  alt?: string;
}

/** Returns the slides of a list, or of a numbered range, as a list. */
export function expandSlides(slides: readonly Slide[] | SlideRange | undefined): Slide[] {
  if (!slides) return [];
  if (Array.isArray(slides)) return [...slides];

  const range = slides as SlideRange;
  const from = Number(range.from) || 1;
  const to = Number(range.to) || from;
  const pad = Number(range.pad) || 0;
  const total = Math.max(0, to - from + 1);
  const items: Slide[] = [];

  for (let n = from; n <= to; n++) {
    const num = pad > 0 ? String(n).padStart(pad, '0') : String(n);
    items.push({
      src: `${range.directory ?? ''}${range.prefix ?? ''}${num}${range.extension ?? ''}`,
      alt: (range.alt ?? '').replace(/\{n\}/g, String(n)).replace(/\{total\}/g, String(total)),
    });
  }
  return items;
}
