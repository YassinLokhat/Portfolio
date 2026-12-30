import { existsSync } from 'node:fs';
import { join } from 'node:path';

export interface Slide {
  src: string;
  alt?: string;
  caption?: string;
  /** Larger copy of the picture, opened by the photo viewer instead of src when the file exists. */
  large?: string;
}

/** Numbered files such as origami-01.webp … origami-75.webp, as written in src/data. */
export interface SlideRange {
  directory?: string;
  /** Folder of the larger copies, named like the slides; the slides without one keep their own picture. */
  largeDirectory?: string;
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
    const file = `${range.prefix ?? ''}${num}${range.extension ?? ''}`;
    items.push({
      src: `${range.directory ?? ''}${file}`,
      alt: (range.alt ?? '').replace(/\{n\}/g, String(n)).replace(/\{total\}/g, String(total)),
      ...(range.largeDirectory ? { large: `${range.largeDirectory}${file}` } : {}),
    });
  }
  return items;
}

/** True when a page-relative path such as './images/a.webp' or '../images/a.webp' names a file of public/. */
export function inPublic(path: string): boolean {
  return existsSync(join(process.cwd(), 'public', path.replace(/^(\.\.?\/)+/, '')));
}
