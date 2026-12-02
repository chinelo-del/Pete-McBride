/**
 * Every photograph on the page, sorted by light and time of day.
 * Sources and sorting are documented in BRAND_NOTES.md.
 * Silence mode shows them in exactly this order.
 */
import type { Photo } from './types';

import firstLight from '@/assets/photos/first-light-aspen-mountain.jpg';
import maroonBells from '@/assets/photos/source-to-sea-maroon-bells.jpg';
import ganga from '@/assets/photos/himalaya-ganga-basecamp.jpg';
import peteCamera from '@/assets/photos/pete-with-camera.jpg';
import braided from '@/assets/photos/braided-river-aerial.jpg';
import iceland from '@/assets/photos/landscape-iceland.jpg';
import southGeorgia from '@/assets/photos/wildlife-south-georgia.jpg';
import banff from '@/assets/photos/banff-backstage.jpg';
import gila from '@/assets/photos/lifelines-gila.jpg';
import havasu from '@/assets/photos/water-havasu.jpg';
import monument from '@/assets/photos/explore-monument-valley.jpg';
import basalt from '@/assets/photos/planet-basalt-fire.jpg';
import elk from '@/assets/photos/fine-art-elk-mountains.jpg';
import ledge from '@/assets/photos/grand-canyon-ledge.jpg';
import altiplano from '@/assets/photos/landscape-altiplano.jpg';
import cabo from '@/assets/photos/water-cabo.jpg';
import haridwar from '@/assets/photos/himalaya-haridwar-evening.jpg';
import stars from '@/assets/photos/night-stars-lake.jpg';

const LIVE = 'https://petemcbride.com';

/** Keeps every entry typed as a full Photo (optional fields included). */
const define = <K extends string>(o: Record<K, Photo>): Record<K, Photo> => o;

export const photos = define({
  firstLight: {
    id: 'first-light',
    src: firstLight,
    alt: 'Layered mountain ridges fading into a golden sky above a line of dark spruce trees.',
    timeOfDay: 'first-light',
    sourcePage: `${LIVE}/photography/landscape/`,
    focus: '50% 60%',
  },
  maroonBells: {
    id: 'maroon-bells',
    src: maroonBells,
    alt: 'Snow-covered peaks glowing pink, mirrored in a still, partly frozen alpine lake.',
    timeOfDay: 'first-light',
    sourcePage: `${LIVE}/photography/source-to-sea/`,
  },
  ganga: {
    id: 'ganga-basecamp',
    src: ganga,
    alt: 'Wildflowers and a glacial pool beneath jagged snow peaks.',
    timeOfDay: 'morning',
    sourcePage: `${LIVE}/photography/himalaya/`,
  },
  peteCamera: {
    id: 'pete-camera',
    src: peteCamera,
    alt: 'Pete McBride photographing in front of a snow-covered mountain face.',
    timeOfDay: 'morning',
    sourcePage: `${LIVE}/`,
  },
  braided: {
    id: 'braided-river',
    src: braided,
    alt: 'Aerial view of a braided river spreading in blue and ochre channels.',
    timeOfDay: 'morning',
    sourcePage: `${LIVE}/`,
  },
  iceland: {
    id: 'landscape-iceland',
    src: iceland,
    alt: 'Aerial view of a green and gold river winding across black sand to the surf.',
    timeOfDay: 'morning',
    sourcePage: `${LIVE}/`,
  },
  southGeorgia: {
    id: 'south-georgia',
    src: southGeorgia,
    alt: 'A dense colony of king penguins filling the frame.',
    timeOfDay: 'morning',
    sourcePage: `${LIVE}/photography/wildlife/`,
  },
  banff: {
    id: 'banff-backstage',
    src: banff,
    alt: 'Pete McBride with Banff Mountain Festival Trophy',
    timeOfDay: 'midday',
    sourcePage: `${LIVE}/`,
    credit: 'Photo courtesy of @banffmountainfestival © @jellybeanpanic',
    focus: '50% 30%',
  },
  gila: {
    id: 'lifelines-gila',
    src: gila,
    alt: 'Aerial view of a river cutting a serpentine path through pink and white desert terrain.',
    timeOfDay: 'midday',
    sourcePage: `${LIVE}/photography/lifelines/`,
  },
  havasu: {
    id: 'water-havasu',
    src: havasu,
    alt: 'A waterfall dropping into a turquoise pool between red canyon walls.',
    timeOfDay: 'midday',
    sourcePage: `${LIVE}/photography/water/`,
  },
  monument: {
    id: 'explore-monument',
    src: monument,
    alt: 'A lone rider on horseback before red sandstone buttes under a blue sky.',
    timeOfDay: 'midday',
    sourcePage: `${LIVE}/photography/explore/`,
  },
  basalt: {
    id: 'planet-basalt',
    src: basalt,
    alt: 'An air tanker releasing red fire retardant over a forest beneath billowing smoke.',
    timeOfDay: 'midday',
    sourcePage: `${LIVE}/photography/planet/`,
  },
  elk: {
    id: 'fine-art-elk',
    src: elk,
    alt: 'Black and white photograph of jagged mountain peaks rising through cloud.',
    timeOfDay: 'golden-hour',
    sourcePage: `${LIVE}/`,
  },
  ledge: {
    id: 'grand-canyon-ledge',
    src: ledge,
    alt: 'A hiker stands on a sandstone ledge above a deep canyon as the sun breaks over the rim.',
    timeOfDay: 'golden-hour',
    sourcePage: `${LIVE}/`,
  },
  altiplano: {
    id: 'landscape-altiplano',
    src: altiplano,
    alt: 'The sun setting over a vast salt flat patterned with hexagonal ridges.',
    timeOfDay: 'golden-hour',
    sourcePage: `${LIVE}/photography/landscape/`,
  },
  cabo: {
    id: 'water-cabo',
    src: cabo,
    alt: 'A surfer on a wave as the sun sits low on an orange horizon.',
    timeOfDay: 'golden-hour',
    sourcePage: `${LIVE}/photography/water/`,
  },
  haridwar: {
    id: 'himalaya-haridwar',
    src: haridwar,
    alt: 'Crowds gather along a lit riverbank at dusk.',
    timeOfDay: 'dusk',
    sourcePage: `${LIVE}/photography/himalaya/`,
  },
  stars: {
    id: 'night-stars',
    src: stars,
    alt: 'A figure with a headlamp stands at the edge of a mountain lake beneath a starry sky.',
    timeOfDay: 'night',
    sourcePage: `${LIVE}/`,
  },
});

/** The day in photographs, first light to night. Used by Silence mode. */
export const dayOrder: { photo: Photo; section: string }[] = [
  { photo: photos.firstLight, section: 'top' },
  { photo: photos.maroonBells, section: 'photography' },
  { photo: photos.peteCamera, section: 'about' },
  { photo: photos.ganga, section: 'photography' },
  { photo: photos.iceland, section: 'photography' },
  { photo: photos.braided, section: 'about' },
  { photo: photos.southGeorgia, section: 'photography' },
  { photo: photos.banff, section: 'about' },
  { photo: photos.gila, section: 'photography' },
  { photo: photos.havasu, section: 'photography' },
  { photo: photos.monument, section: 'photography' },
  { photo: photos.basalt, section: 'photography' },
  { photo: photos.elk, section: 'fine-art' },
  { photo: photos.ledge, section: 'photography' },
  { photo: photos.altiplano, section: 'fine-art' },
  { photo: photos.cabo, section: 'fine-art' },
  { photo: photos.haridwar, section: 'speaking' },
  { photo: photos.stars, section: 'newsletter' },
];
