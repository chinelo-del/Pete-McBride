# Pete McBride: One Day, Source to Sea

A redesign and rebuild of the **header, homepage and footer** of [petemcbride.com](https://petemcbride.com/) as a static Astro site. Every link and CTA points to the existing live pages.

Scrolling the page travels downstream through a single day. It starts at first light in the high country and ends at night under the stars. Each section belongs to a time of day, and a sun arc at the edge of the screen tracks the journey. All copy, photographs, films, covers, fonts, colours and the logo are Pete's own. Sources are documented in [`BRAND_NOTES.md`](./BRAND_NOTES.md).

## Run it

Requires Node 22.12 or later.

```bash
npm install
```

```bash
npm run dev
```

Opens a dev server at http://localhost:4321.

```bash
npm run build
```

Type-checks (`astro check`) and builds the static site into `dist/`. The first build optimises every photograph into AVIF and WebP at several widths, which takes about a minute and a half. Later builds reuse the cache.

```bash
npm run preview
```

Serves the production build locally.

Deploy the `dist/` folder to any static host.

## Editing content

All copy lives in typed data files in `src/data/`. Components only map over them, so no copy is hard-coded in a component.

| File | Content |
| --- | --- |
| `site.ts` | Title, description, logo, social links, and every new UI label (flagged for client confirmation) |
| `navigation.ts` | Header navigation and FINE ART PRINTS |
| `sections.ts` | Section order, sun-arc labels and the **time of day** assigned to each section |
| `photos.ts` | Every photograph, with alt text, source page, time of day, and the order Silence mode shows them in |
| `hero.ts`, `bio.ts`, `collections.ts`, `fineArt.ts`, `films.ts`, `books.ts`, `awards.ts`, `speaking.ts`, `news.ts`, `newsletter.ts`, `footer.ts` | Each section's copy, verbatim from the live homepage |

To swap a photograph, drop the file into `src/assets/photos/` and point the entry in `photos.ts` at it. Astro handles resizing and formats.

## Structure

```
src/
  layouts/BaseLayout.astro    SEO, Open Graph, Person JSON-LD, font preloads
  pages/index.astro           The page
  components/
    Header.astro              Nav, Photography preview panel, mobile menu, Silence toggle
    SunArc.astro              Scroll progress + section navigation (horizon line on mobile)
    Hero.astro                First light, art-directed desktop and mobile crops
    Introduction.astro        Portrait, bio with inline photographs, partner logos
    ContactSheet.astro        The light table: drag to pan, grease-pencil notes
    Loupe.astro               Cursor loupe (press and hold on touch)
    Lightbox.astro            Native <dialog>: arrows, swipe, Escape, focus return
    FineArt.astro             The gallery wall
    FilmsScreening.astro      Poster first, house lights down, real Vimeo player on play
    BooksShelf.astro          Covers on a shelf at true proportions
    Awards.astro              Field-journal list
    Speaking.astro            The stage
    LatestNews.astro          Compact list, three items maximum
    NightFooter.astro         Newsletter (Mailchimp) under the stars, and the footer
    SilenceMode.astro         Photographs only, in the order of the day
    DaySection.astro          Shared section wrapper: tone, ink, background transition
  scripts/day.ts              Section tracking, reveals, focus trap, scroll lock
  styles/tokens.css           Brand tokens, time-of-day tones, type scale, motion
  styles/global.css           Reset, day sections, labels, buttons, reveals
  lib/images.ts               Build-time srcsets for script-driven viewers
public/fonts/                 Elgoc (display) and Arimo (body), self-hosted woff2
```

## Technical notes

- Astro 7 static output, TypeScript strict (`astro/tsconfigs/strictest`).
- Vanilla TypeScript only: no UI framework and no animation library. Client JavaScript totals about 7 KB gzipped, excluding the Vimeo player, which loads only when a film is played.
- Images go through `astro:assets` (AVIF + WebP, responsive widths). The hero loads eagerly with `fetchpriority="high"`; everything else is lazy. The loupe fetches the larger image only on first interaction.
- Motion responds to the visitor only, and each element reveals once. Durations are 300–800 ms on one easing curve. Native scrolling is never overridden. With `prefers-reduced-motion`, transitions are instant, tones change in steps, and the sun arc stays as a static indicator.
- Accessibility: one `h1`, landmarks, a skip link, visible focus, and keyboard operation of the menu, sun arc, contact sheet, lightbox, screening, shelf and Silence mode. Every tone pair is WCAG AA (table in `BRAND_NOTES.md`).

## Quality checks (2 December 2026)

- `npm run build`: 0 errors, 0 warnings.
- No horizontal overflow and no console errors at 375, 768, 1280 and 1920 px.
- Mobile Lighthouse against the local production build: Performance 99, Accessibility 100, Best Practices 100, SEO 100.
- Interactions tested in Chromium (desktop and iPhone 13 emulation): Photography panel, keyboard submenus, loupe, drag-to-pan, lightbox (arrows, Escape, focus return), film reel and screening, book shelf, Silence mode (enter, arrows, exit to the same point), mobile menu (focus, Escape, scroll lock) and newsletter validation.
- Vimeo playback and a live newsletter submission could not be completed from the build sandbox. Both need a check on the production domain (see `BRAND_NOTES.md`, section 10).
