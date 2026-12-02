/** Verbatim from https://petemcbride.com/. */
import type { Film, Link } from './types';
import intoTheCanyon from '@/assets/films/into-the-canyon.jpg';
import passportHome from '@/assets/films/passport-home.jpg';
import holyRiver from '@/assets/films/holy-unholy-river.jpg';

export const films = {
  label: 'Films',
  /** The live films intro: two sentences, used as headline and supporting line. */
  heading: 'Pete’s latest National Geographic film was nominated for an Emmy for best Nature Documentary.',
  intro: 'He loves to use adventures as a way to tell visual stories of impact about wild places.',
  allLink: { label: 'Films', href: 'https://petemcbride.com/motion/' } satisfies Link,
  items: [
    {
      id: 'into-the-canyon',
      title: 'Into the Canyon Trailer',
      description:
        'A meditation on the timeless beauty of one of America’s most sacred spaces — and a story of physical hardship that stretches the bonds of friendship — this film follows Pete McBride and Kevin Fedarko as they set out to traverse the Grand Canyon by foot, hoping the 750-mile walk will help them better understand this revered landscape and the commercial developments poised to alter it forever.',
      poster: intoTheCanyon,
      posterAlt: 'Into the Canyon — Two Friends. 750 Miles.',
      vimeoId: '539348973',
      watch: { label: 'Watch the Film', href: 'https://petemcbride.com/motion/into-the-canyon/' },
    },
    {
      id: 'passport-home',
      title: 'Passport Home',
      description:
        'In Pete’s photographic and film journey chasing rivers and other wild realms, the camera started as a key for adventure — but it evolved into a tool to protect the places where we adventure. Enjoy this short about Pete’s work, made in collaboration with PolarPro and Sony.',
      poster: passportHome,
      posterAlt: 'Passport Home',
      vimeoId: '459551366',
    },
    {
      id: 'holy-unholy-river',
      title: 'Holy (un)Holy River Trailer',
      description:
        'Pete McBride and Jake Norton took a trip down the length of the revered and reviled Ganges River in India for a Nat Geo assignment. 1500 river-miles later, they’d seen why this incredible source of sustenance is so sacred — and life-sustaining — to so many. Their film “Holy (un)Holy River” is now available to stream on Amazon Prime.',
      poster: holyRiver,
      posterAlt: 'Holy (un)Holy River — A Film by Pete McBride and Jake Norton',
      vimeoId: '185404443',
      watch: {
        label: 'Watch the Film',
        href: 'https://www.amazon.com/River-Pujya-Swami-Chidanand-Saraswatiji/dp/B08GF7CBW2',
        external: true,
      },
    },
  ] satisfies Film[],
};
