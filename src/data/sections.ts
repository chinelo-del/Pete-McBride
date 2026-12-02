/**
 * The page's journey: one day, source to sea.
 * Each section's id, its existing name (shown on the sun arc) and its time of day.
 */
import type { Section } from './types';

export const sections: Section[] = [
  { id: 'top', label: 'Pete McBride', timeOfDay: 'first-light' },
  { id: 'about', label: 'About', timeOfDay: 'morning' },
  { id: 'photography', label: 'Photography', timeOfDay: 'midday' },
  { id: 'fine-art', label: 'Fine Art', timeOfDay: 'golden-hour' },
  { id: 'films', label: 'Films', timeOfDay: 'dusk' },
  { id: 'books', label: 'Books', timeOfDay: 'lamplight' },
  { id: 'awards', label: 'Awards', timeOfDay: 'evening' },
  { id: 'speaking', label: 'Speaking', timeOfDay: 'evening' },
  { id: 'news', label: 'Latest News', timeOfDay: 'late-evening' },
  { id: 'newsletter', label: 'Get the Password', timeOfDay: 'night' },
];

/** Tones that carry light ink. Everything else carries dark ink. */
export const darkTones = new Set(['dusk', 'lamplight', 'evening', 'late-evening', 'night']);

export const sectionById = (id: string): Section => {
  const s = sections.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown section ${id}`);
  return s;
};
