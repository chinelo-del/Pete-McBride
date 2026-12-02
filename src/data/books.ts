/**
 * Books in the order of the live Books navigation, with nav purchase links.
 * Only The Grand Canyon has a blurb on the homepage; the others show none rather than invented text.
 * [The homepage Books slide pairs this blurb with a Witness to Water image and link; we pair it
 * with The Grand Canyon, the book it describes. Confirm.]
 */
import type { Book } from './types';
import wildSilence from '@/assets/books/wild-silence.jpg';
import witness from '@/assets/books/witness-to-water.jpg';
import coloradoRiver from '@/assets/books/the-colorado-river.jpg';
import seeingSilence from '@/assets/books/seeing-silence.jpg';
import grandCanyon from '@/assets/books/the-grand-canyon.jpg';

export const books: Book[] = [
  {
    id: 'wild-silence',
    title: 'Wild Silence',
    cover: wildSilence,
    coverAlt: 'Cover of Wild Silence by Pete McBride',
    link: { label: 'Learn More', href: 'https://trapublishing.com/products/wild-silence', external: true },
  },
  {
    id: 'witness-to-water',
    title: 'Witness to Water',
    cover: witness,
    coverAlt: 'Cover of Witness to Water by Pete McBride',
    link: { label: 'Learn More', href: 'https://hierophantpublishing.com/books/witness-to-water/', external: true },
  },
  {
    id: 'the-colorado-river',
    title: 'The Colorado River',
    cover: coloradoRiver,
    coverAlt: 'Cover of The Colorado River: Chasing Water by Pete McBride',
    link: {
      label: 'Learn More',
      href: 'https://bookshop.org/p/books/the-colorado-river-chasing-water-pete-mcbride/20324008',
      external: true,
    },
  },
  {
    id: 'seeing-silence',
    title: 'Seeing Silence',
    cover: seeingSilence,
    coverAlt: 'Cover of Seeing Silence by Pete McBride',
    link: { label: 'Learn More', href: 'https://petemcbride.com/seeing-silence-deluxe/' },
  },
  {
    id: 'the-grand-canyon',
    title: 'The Grand Canyon',
    cover: grandCanyon,
    coverAlt: 'Cover of The Grand Canyon: Between River and Rim by Pete McBride',
    featured: true,
    blurb:
      'Award-winning photographer Pete McBride takes us on a gripping adventure story through stunning, never-before-seen photography, along with powerful essays from best-selling authors Kevin Fedarko and Hampton Sides. Through his “walk in the park” hiking the entire 750 miles of Grand Canyon National Park — from the Colorado River to the canyon rim — McBride captures the majesty of this natural wonder as he calls on us all to protect America’s open-air cathedral.',
    link: {
      label: 'Learn More',
      href: 'https://www.amazon.com/Grand-Canyon-Between-River-Rim/dp/0847863042',
      external: true,
    },
  },
];

export const booksSection = {
  label: 'Books',
  allLink: { label: 'Books', href: 'https://petemcbride.com/books/' },
};
