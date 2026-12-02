/** Verbatim from https://petemcbride.com/. */
import type { Link } from './types';
import { photos } from './photos';
import natGeo from '@/assets/logos/National-Geographic-Logo.png';
import sony from '@/assets/logos/Sony-logo.png';
import smithsonian from '@/assets/logos/Smithsonian.png';
import google from '@/assets/logos/Google.png';
import tnc from '@/assets/logos/tnc.png';

export const bio = {
  /** Footer column heading, reused as the section label. */
  label: 'Pete McBride',
  /**
   * The homepage bio, split into runs so small photographs can sit between the words.
   * Joined, the runs are the bio sentence exactly.
   */
  runs: [
    { text: 'A self-taught photographer,', photo: photos.peteCamera },
    {
      text: ' filmmaker, writer & public speaker, he is a Sony Artisan of Imagery and has traveled on assignment',
      photo: photos.braided,
    },
    { text: ' to over 75 countries', photo: photos.ganga },
    { text: ' for the National Geographic Society, Smithsonian, Google, The Nature Conservancy.' },
  ],
  portrait: photos.banff,
  /** Partner logos in the homepage carousel order. Alt text names each organisation. */
  partners: [
    { src: sony, alt: 'Sony' },
    { src: natGeo, alt: 'National Geographic' },
    { src: smithsonian, alt: 'Smithsonian' },
    { src: google, alt: 'Google' },
    { src: tnc, alt: 'The Nature Conservancy' },
  ],
  link: { label: 'About', href: 'https://petemcbride.com/about-me/' } satisfies Link,
};
