// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://petemcbride.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto' },
  image: {
    // Pete's photographs are optimised at build time into AVIF and WebP.
    responsiveStyles: false,
  },
  // Class-based scoping lets a component style the section a child component renders.
  scopedStyleStrategy: 'class',
  devToolbar: { enabled: false },
});
