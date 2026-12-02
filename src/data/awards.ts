/** Verbatim from https://petemcbride.com/. */
import type { Award, Link } from './types';
import tvAcademy from '@/assets/brand/television-academy-nominated.png';

export const awards = {
  label: 'Awards',
  /** The live awards paragraph, split at its sentence break into headline and supporting line. */
  heading: 'Pete’s latest film, Into the Grand Canyon, is now streaming on Disney+.',
  supporting:
    'His book The Grand Canyon: Between River and Rim that accompanied the project won the “trifecta” of outdoor book awards.',
  nominated: { label: 'Nominated', badge: tvAcademy, badgeAlt: 'Television Academy' },
  items: [
    { year: '2025', text: 'Ansel Adams Award: Sierra Club – For excellence in conservation photography' },
    { year: '2024', text: 'National Outdoor Book Award – The Colorado River: Chasing Water' },
    { year: '2022', text: 'National Outdoor Book Award for Seeing Silence' },
    { year: '2021', text: 'Top 10 Book of the Year by Smithsonian and The Week Magazines for Seeing Silence' },
  ] satisfies Award[],
  link: { label: 'Awards & Exhibits', href: 'https://petemcbride.com/awards-exhibits/' } satisfies Link,
};
