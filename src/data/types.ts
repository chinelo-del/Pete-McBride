import type { ImageMetadata } from 'astro';

/** The light of the day each section belongs to. Design direction only — never shown as text. */
export type TimeOfDay =
  | 'first-light'
  | 'morning'
  | 'midday'
  | 'golden-hour'
  | 'dusk'
  | 'lamplight'
  | 'evening'
  | 'late-evening'
  | 'night';

export interface Link {
  label: string;
  href: string;
  external?: boolean;
}

export interface Photo {
  /** Stable key used by Silence mode and the lightbox. */
  id: string;
  src: ImageMetadata;
  alt: string;
  timeOfDay: TimeOfDay;
  /** Live page the photograph was taken from (documented in BRAND_NOTES.md). */
  sourcePage: string;
  /** Credit exactly as the site gives it, when one exists. */
  credit?: string;
  /** Object position for crops, e.g. "50% 30%". */
  focus?: string;
}

export interface Section {
  id: string;
  /** Existing name shown on the sun arc marker and the mobile horizon. */
  label: string;
  timeOfDay: TimeOfDay;
}

export interface Collection {
  slug: string;
  /** Collection name as written in the live navigation. */
  name: string;
  href: string;
  photo: Photo;
}

export interface Film {
  id: string;
  title: string;
  description: string;
  poster: ImageMetadata;
  posterAlt: string;
  vimeoId: string;
  watch?: Link;
}

export interface Book {
  id: string;
  title: string;
  cover: ImageMetadata;
  coverAlt: string;
  blurb?: string;
  link: Link;
  featured?: boolean;
}

export interface Award {
  year: string;
  text: string;
}

export interface NewsItem {
  kicker: string;
  title: string;
  date?: string;
  link: Link;
}

/** A photograph prepared for script-driven viewers (lightbox, Silence mode). */
export interface ViewerItem {
  name: string;
  href: string;
  alt: string;
  src: string;
  srcset: string;
  width: number;
  height: number;
  section?: string;
}
