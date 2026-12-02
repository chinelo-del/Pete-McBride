/** Verbatim from the live footer at https://petemcbride.com/. */
import type { Link } from './types';

export const footer = {
  columns: [
    {
      heading: 'Pete McBride',
      links: [
        { label: 'About', href: 'https://petemcbride.com/about-me/' },
        { label: 'Awards & Exhibits', href: 'https://petemcbride.com/awards-exhibits/' },
        { label: 'Speaking', href: 'https://petemcbride.com/speaking/' },
        { label: 'FAQ', href: 'https://petemcbride.com/faq/' },
        { label: 'Contact', href: 'https://petemcbride.com/contact-us/' },
      ],
    },
    {
      heading: 'Portfolio',
      links: [
        { label: 'Photography', href: 'https://petemcbride.com/photography/' },
        { label: 'Books', href: 'https://petemcbride.com/books/' },
      ],
    },
    {
      heading: 'Shop',
      links: [
        {
          label: 'Between River & Rim Book',
          href: 'https://www.amazon.com/Grand-Canyon-Between-River-Rim/dp/0847863042',
          external: true,
        },
        { label: 'Fine Art', href: 'https://petemcbride.com/fine-art/' },
      ],
    },
  ] satisfies { heading: string; links: Link[] }[],
  followHeading: 'Follow me',
  copyright: 'Copyright © 2026 Pete McBride. All Rights Reserved.',
  legal: [
    { label: 'Privacy Policy', href: 'https://petemcbride.com/privacy-policy/' },
    { label: 'Terms of Service', href: 'https://petemcbride.com/terms-of-service/' },
  ] satisfies Link[],
};
