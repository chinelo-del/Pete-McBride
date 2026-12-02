/**
 * Photography collections, in the order of the live header navigation.
 * Names keep the live site's lowercase spelling; the design sets them in its own case.
 * Landscape and Grand Canyon use the homepage tile photographs; the rest use one
 * photograph from each collection page (see BRAND_NOTES.md).
 * [Quietude: no live page exists (404), so it is not included.]
 */
import type { Collection } from './types';
import { photos } from './photos';

const base = 'https://petemcbride.com/photography';

export const collections: Collection[] = [
  { slug: 'lifelines', name: 'lifelines', href: `${base}/lifelines/`, photo: photos.gila },
  { slug: 'landscape', name: 'landscape', href: `${base}/landscape/`, photo: photos.iceland },
  { slug: 'grand-canyon', name: 'grand canyon', href: `${base}/grand-canyon/`, photo: photos.ledge },
  { slug: 'water', name: 'water', href: `${base}/water/`, photo: photos.havasu },
  { slug: 'himalaya', name: 'himalaya', href: `${base}/himalaya/`, photo: photos.ganga },
  { slug: 'source-to-sea', name: 'source to sea', href: `${base}/source-to-sea/`, photo: photos.maroonBells },
  { slug: 'planet', name: 'planet', href: `${base}/planet/`, photo: photos.basalt },
  { slug: 'explore', name: 'explore', href: `${base}/explore/`, photo: photos.monument },
  { slug: 'wildlife', name: 'wildlife', href: `${base}/wildlife/`, photo: photos.southGeorgia },
];

/** Section copy for the contact sheet: footer column "Portfolio" and nav label "Photography". */
export const photographySection = {
  label: 'Portfolio',
  heading: 'Photography',
  allLink: { label: 'Photography', href: `${base}/` },
};
