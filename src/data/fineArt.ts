/** Verbatim from https://petemcbride.com/. */
import type { Link } from './types';
import { photos } from './photos';

export const fineArt = {
  /** Footer column heading, reused as the section label. */
  label: 'Shop',
  heading: 'Fine Art',
  body: 'Pete’s fine art imagery draws from dozens of countries, but each piece speaks to the beauty of our natural world. Find out more and purchase a print of your own.',
  cta: { label: 'Shop Fine Art', href: 'https://petemcbride.com/fine-art/' } satisfies Link,
  /**
   * The homepage fine art print first.
   * [The other two are from collection pages — confirm they are offered as prints.]
   */
  prints: [photos.elk, photos.altiplano, photos.cabo],
};
