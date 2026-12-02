/** Verbatim from https://petemcbride.com/. Shortenings and new labels are logged in BRAND_NOTES.md. */
import type { Link } from './types';
import { photos } from './photos';
import { newLabels } from './site';

export const hero = {
  /** The homepage heading, with the live site's own line breaks. */
  headingLines: ['Coloradan Pete McBride', 'Has Spent Two Decades', 'Studying The World With A Camera.'],
  photo: photos.firstLight,
  /** [New label — client confirmation needed.] */
  cta: { label: newLabels.heroCta, href: '#photography' } satisfies Link,
};
