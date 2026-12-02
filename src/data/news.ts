/**
 * Verbatim from https://petemcbride.com/. Maximum three items.
 * Instagram captions are cut to their first sentence (logged in BRAND_NOTES.md).
 * The Nat Geo story has no date on the homepage, so none is shown.
 */
import type { NewsItem } from './types';

export const news = {
  label: 'Latest News',
  items: [
    {
      kicker: "See Pete's Latest Nat Geo Story",
      title: 'Dispatch From a World on Fire',
      link: {
        label: 'Read the Story',
        href: 'https://www.nationalgeographic.com/environment/article/colorado-gold-mountain-fire-wildfires-west-pete-mcbride',
        external: true,
      },
    },
    {
      kicker: 'pedromcbride',
      date: 'Nov 28',
      title: 'These places don’t care about Black Fridays or Cyber Mondays.',
      link: { label: 'View Instagram post by pedromcbride', href: 'https://www.instagram.com/p/DgTB7srHxOm/', external: true },
    },
    {
      kicker: 'pedromcbride',
      date: 'Nov 22',
      title: 'Fiction inside reality. High mountain, clear ice skating is like gliding on a dream.',
      link: { label: 'View Instagram post by pedromcbride', href: 'https://www.instagram.com/p/DgD6HQ2H7lp/', external: true },
    },
  ] satisfies NewsItem[],
};
