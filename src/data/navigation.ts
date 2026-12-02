/** Header navigation — labels, order and destinations exactly as on the live site. */
import type { Link } from './types';
import { collections } from './collections';
import { books } from './books';

export interface NavItem extends Link {
  id: string;
  children?: Link[];
  /** Photography opens a panel with photographs instead of a plain list. */
  panel?: 'collections';
}

export const primaryNav: NavItem[] = [
  {
    id: 'about',
    label: 'About',
    href: 'https://petemcbride.com/about-me/',
    children: [
      { label: 'Awards & Exhibits', href: 'https://petemcbride.com/awards-exhibits/' },
      { label: 'FAQ', href: 'https://petemcbride.com/faq/' },
      { label: 'Speaking', href: 'https://petemcbride.com/speaking/' },
    ],
  },
  {
    id: 'photography',
    label: 'Photography',
    href: 'https://petemcbride.com/photography/',
    panel: 'collections',
    children: collections.map((c) => ({ label: c.name, href: c.href })),
  },
  { id: 'films', label: 'Films', href: 'https://petemcbride.com/motion/' },
  {
    id: 'books',
    label: 'Books',
    href: 'https://petemcbride.com/books/',
    children: books.map((b) => ({ label: b.title, href: b.link.href, external: b.link.external ?? false })),
  },
  { id: 'speaking', label: 'Speaking', href: 'https://petemcbride.com/speaking/' },
  { id: 'contact', label: 'Contact', href: 'https://petemcbride.com/contact-us/' },
];

export const fineArtPrints: Link = { label: 'FINE ART PRINTS', href: 'https://petemcbride.com/fine-art/' };
