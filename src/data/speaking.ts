/** Verbatim from https://petemcbride.com/. [The homepage has no other speaking copy.] */
import type { Link } from './types';
import { photos } from './photos';

export const speaking = {
  label: 'Speaking',
  heading: 'See Pete in the ABC News “7 Wonders of America” Special with David Muir',
  cta: { label: 'Watch Segment', href: 'https://petemcbride.com/speaking/' } satisfies Link,
  link: { label: 'Speaking', href: 'https://petemcbride.com/speaking/' } satisfies Link,
  photo: photos.haridwar,
};
