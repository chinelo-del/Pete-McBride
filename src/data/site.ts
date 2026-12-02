import type { Link } from './types';
import logo from '@/assets/brand/logo.png';

export const site = {
  url: 'https://petemcbride.com/',
  name: 'Pete McBride',
  /** The live site's own <title>. */
  title: 'Pete McBride | National Geographic filmmaker and photographer',
  /** The live meta description is empty; this is the homepage bio, verbatim. */
  description:
    'A self-taught photographer, filmmaker, writer & public speaker, he is a Sony Artisan of Imagery and has traveled on assignment to over 75 countries for the National Geographic Society, Smithsonian, Google, The Nature Conservancy.',
  logo,
  logoAlt: 'Pete McBride',
  locale: 'en_US',
} as const;

export const social: (Link & { network: 'facebook' | 'instagram' })[] = [
  { network: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/PeteMcBridePhoto/', external: true },
  { network: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/pedromcbride/', external: true },
];

/**
 * UI labels that do not exist on the live homepage.
 * Every one is logged in BRAND_NOTES.md in square brackets for client confirmation.
 */
export const newLabels = {
  heroCta: 'Explore the Work',
  silence: 'Silence',
  backToTop: 'Back to top',
  skipLink: 'Skip to content',
  menuOpen: 'Menu',
  menuClose: 'Close',
  previous: 'Previous',
  next: 'Next',
  play: 'Play',
  exitScreening: 'Close',
  emailRequired: 'Please enter your email address.',
  emailInvalid: 'Please enter a valid email address.',
  sending: 'Sending…',
  networkError: 'We couldn’t reach the newsletter service. You can sign up on Mailchimp instead:',
} as const;
