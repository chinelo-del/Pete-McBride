# Brand notes — Pete McBride homepage rebuild

Research for the header, homepage and footer rebuild of <https://petemcbride.com/>.
All copy comes from the live homepage, header and footer (captured 2 December 2026).
The About page was read for background only; nothing from it appears on the page.

Items in **[square brackets]** need client confirmation. They are collected at the end.

---

## 1. Method

| Step | How |
| --- | --- |
| Copy | Live homepage HTML parsed for text, links and lazy-loaded image sources (`data-lazy-src`). Exact characters kept (’ “ ” — –). |
| Computed styles | Live page rendered in Chromium (Playwright); computed `font-family`, size, weight, colour read for headings, body, navigation and buttons. |
| Elementor kit | `/wp-content/uploads/elementor/css/post-159.css` (kit ID 159). |
| Theme | `/wp-content/themes/Petermcbride/bootstrap/css/style.css` and `/style.css`. |
| Assets | Downloaded from `/wp-content/uploads/…` at full size; Astro optimises them into AVIF and WebP. |

---

## 2. Typography

The Elementor kit's `--e-global-typography-*` values are Elementor's **unused defaults**. The theme overrides them, and the computed styles confirm what actually renders.

| Variable (kit post-159.css) | Value | Rendered on the live page? |
| --- | --- | --- |
| `--e-global-typography-primary-font-family` | "Roboto", 600 | No (only on Elementor buttons) |
| `--e-global-typography-secondary-font-family` | "Roboto Slab", 400 | No |
| `--e-global-typography-text-font-family` | "Roboto", 400 | No |
| `--e-global-typography-accent-font-family` | "Roboto", 500 | Elementor buttons only ("WATCH SEGMENT", "READ THE STORY") |

**Brand fonts as rendered** (theme `:root { --primary-font-family: "Arimo", sans-serif; --secondary-font-family: 'Elgoc'; }`):

| Role | Family | Live source | Weights loaded on live page | Used here |
| --- | --- | --- | --- | --- |
| Display (all headings h1–h4) | **Elgoc** (files named *ElgocAlt*) | Self-hosted: `/wp-content/themes/Petermcbride/bootstrap/fonts/ElgocAlt-*.woff2` (Thin, Light, Regular, Medium, SemiBold, Bold, ExtraBold, Black declared) | 400, 700 | 300 (Light), 400, 700. Self-hosted woff2, Light preloaded |
| Body, navigation, labels | **Arimo** | Google Fonts `Arimo:ital,wght@0,400;0,700;1,400;1,700` | 400, 700, 700 italic | 400–700 variable + italic, self-hosted woff2, preloaded |

Also requested by the page but **not rendered**: Domine 400/500 (Google Fonts) and Roboto / Roboto Slab (Elementor). Neither is used here.

Live computed samples: section headings Elgoc 55px/400; "Latest News" Elgoc 40px/500; navigation Arimo 17px uppercase; body copy Arimo 16px.

**[Elgoc Alt is a commercial typeface. Its files are reused from Pete's live theme. Please confirm the web licence covers this build and domain.]**

---

## 3. Colours

| Token | Hex | Source | Where it is used on the live site | Use in the rebuild |
| --- | --- | --- | --- | --- |
| `--e-global-color-primary` | `#000000` | Kit | Headings, text | Ink on light tones |
| `--e-global-color-secondary` | `#FFFFFF` | Kit | Button text, backgrounds | Button text, contact-sheet print borders |
| `--e-global-color-accent` / `05ac92a` | `#A43B2B` | Kit + theme (`a{color:#a43b2b}`) | Links, FINE ART PRINTS pill, buttons, ABC banner, underline hover | Accent, labels, CTA buttons, sun arc on light tones, grease-pencil loop |
| `--e-global-color-b67ea3d` | `#E2D8CF` | Kit | Sand | Sun arc / labels on dark tones; header on dark sections |
| `--e-global-color-55c2e7b` | `#5C544E` | Kit | Umber | Muted text on light tones |
| theme cream | `#F7F0EB` | Theme | Section background (intro, films, awards) | Ink on dark tones; light buttons; logo disc |
| theme taupe | `#CDBFB3` | Theme | Hairlines | Muted text on dark tones |
| theme clay | `#99877A` | Theme | Muted text | Documented only |
| theme rust deep | `#7F3527` | Theme | Hover | Button hover |

### Time-of-day tones (derived lighter / deeper variations of the palette)

| Time of day | Tone | Derived from |
| --- | --- | --- |
| First light | `#ECEAE6` | Cream cooled toward the umber's grey |
| Morning | `#F3EEE9` | Between first light and brand cream |
| Midday | `#FBF8F4` | Brand cream at full exposure |
| Golden hour | `#EAD8C6` | Brand sand warmed by the rust |
| Dusk | `#30241F` | Umber deepened toward rust |
| Lamplight | `#221A16` | Deeper umber |
| Evening | `#1A1513` | — |
| Late evening | `#141110` | — |
| Night | `#0C0D10` | Near-black, slightly cool |

### Contrast (WCAG 2.2, computed)

| Light tone | Ink `#000` | Muted `#5C544E` | Accent `#A43B2B` |
| --- | --- | --- | --- |
| First light `#ECEAE6` | 17.5 | 6.2 | 5.4 |
| Morning `#F3EEE9` | 18.2 | 6.4 | 5.6 |
| Midday `#FBF8F4` | 19.8 | 7.0 | 6.1 |
| Golden hour `#EAD8C6` | 15.1 | 5.3 | 4.7 |
| Sand header `#E2D8CF` | 15.0 | 5.3 | 4.6 |

| Dark tone | Ink `#F7F0EB` | Muted `#CDBFB3` | Accent `#E2D8CF` |
| --- | --- | --- | --- |
| Dusk `#30241F` | 13.3 | 8.4 | 10.7 |
| Lamplight `#221A16` | 15.2 | 9.5 | 12.2 |
| Evening `#1A1513` | 16.0 | 10.1 | 12.9 |
| Late evening `#141110` | 16.7 | 10.5 | 13.4 |
| Night `#0C0D10` | 17.2 | 10.8 | 13.8 |

Buttons: white on rust 6.5:1; black on cream 18.6:1. Form error `#F2A594` on night 9.8:1.
Text over photographs (measured on renders, brightest 5% of background pixels behind the text): hero heading 5.1:1 desktop, 5.4:1 mobile; newsletter text over the night sky 8.7:1.

---

## 4. Logo

- File: `https://petemcbride.com/wp-content/uploads/2021/02/logo.png`. **150 × 99 px is the highest resolution found.** It is used unaltered (not redrawn, traced or recoloured).
- **No SVG exists:** `logo.svg` at the same path returns 404.
- The logo is dark grey and rust, so it is never placed directly on a dark tone. On dark sections the header turns the brand sand; in the footer it rests on a cream disc (the page's moon).
- **[Please supply a higher-resolution or vector logo. At 150 px it is slightly soft on high-density screens.]**
- **[Confirm whether a reversed (light) version of the logo exists.]**

---

## 5. Page sequence and time of day

| # | Section | Time of day | Tone | Sun arc label (existing name) |
| --- | --- | --- | --- | --- |
| 01 | Hero | First light | Photograph | Pete McBride |
| 02 | Introduction | Morning | `#F3EEE9` | About |
| 03 | Photography (contact sheet) | Midday | `#FBF8F4` | Photography |
| 04 | Fine Art (gallery) | Golden hour | `#EAD8C6` | Fine Art |
| 05 | Films (screening) | Dusk | `#30241F` | Films |
| 06 | Books (shelf) | Lamplight | `#221A16` | Books |
| 07 | Awards (field journal) | Evening | `#1A1513` | Awards |
| 08 | Speaking (stage) | Evening | `#1A1513` | Speaking |
| 09 | Latest News | Late evening | `#141110` | Latest News |
| 10 | Newsletter + footer | Night | `#0C0D10` + stars | Get the Password |

---

## 6. Images — source, use and time of day

Silence mode shows the photographs in this order (first light to night).

| # | Local file (`src/assets/…`) | Original URL (petemcbride.com/wp-content/uploads/…) | Found on | Time of day | Used in |
| --- | --- | --- | --- | --- | --- |
| 1 | `photos/first-light-aspen-mountain.jpg` (+ `-portrait` mobile crop) | `…/McBride_AspenMtn_170705_021-copy.jpg` | /photography/landscape/ | First light | Hero |
| 2 | `photos/source-to-sea-maroon-bells.jpg` | `2020/11/MaroonBells_Skate181110_900-1.jpg` | /photography/source-to-sea/ | First light | Contact sheet: source to sea |
| 3 | `photos/pete-with-camera.jpg` | `2021/02/phohogrpimg2.png` (flattened to JPG) | Homepage (Photography menu) | Morning | Intro inline photo |
| 4 | `photos/himalaya-ganga-basecamp.jpg` | `…/India_McBride_ganga_basecamp_130917_08550004.jpg` | /photography/himalaya/ | Morning | Contact sheet: himalaya; intro inline |
| 5 | `photos/landscape-iceland.jpg` | `2026/06/McBride_Iceland.jpg` | Homepage (Landscape tile) | Morning | Contact sheet: landscape |
| 6 | `photos/braided-river-aerial.jpg` | `2021/04/Iceland_Promo_Banner_Web.jpg` (clean — no baked-in text) | Homepage (hero slider) | Morning | Intro inline photo |
| 7 | `photos/wildlife-south-georgia.jpg` | `2020/11/SouthGeorgia_3-14-20_1938_web.jpg` | /photography/wildlife/ | Morning | Contact sheet: wildlife |
| 8 | `photos/banff-backstage.jpg` | `2021/03/Pete.McBride.Backstage.-Photo-courtesy-of-@banffmountainfestival-c-@jellybeanpanic.jpg` | Homepage (Awards) | Midday (studio) | Intro portrait |
| 9 | `photos/lifelines-gila.jpg` | `2021/06/McBride_Gila_Aerial_5-15-20_1131.jpg` | /photography/lifelines/ | Midday | Contact sheet: lifelines |
| 10 | `photos/water-havasu.jpg` | `2020/11/dxthm1000.Havasu.McBride_02.06.19.857.jpg` | /photography/water/ | Midday | Contact sheet: water |
| 11 | `photos/explore-monument-valley.jpg` | `…/Monument-Valley-Cowboy_20070321_2707.jpg` | /photography/explore/ | Midday | Contact sheet: explore |
| 12 | `photos/planet-basalt-fire.jpg` | `2020/11/Basalt.Filre_McBride.170910_986.jpg` | /photography/planet/ | Midday | Contact sheet: planet |
| 13 | `photos/fine-art-elk-mountains.jpg` | `2020/10/Elk-Mountains-Chair.jpg` | Homepage (Fine Art) and /fine-art/ | Golden hour (gallery) | Fine Art main print |
| 14 | `photos/grand-canyon-ledge.jpg` | `2026/06/MM8411_160130_18433-2.jpg` | Homepage (Grand Canyon tile) | Golden hour | Contact sheet: grand canyon |
| 15 | `photos/landscape-altiplano.jpg` | `2020/11/dxthm1000.PMcB_120328_altiplano_28-2.jpg` | /photography/landscape/ | Golden hour | Fine Art second print |
| 16 | `photos/water-cabo.jpg` | `2020/11/dxthm1000.Cabo_McBride_190519_495.jpg` | /photography/water/ | Golden hour | Fine Art third print |
| 17 | `photos/himalaya-haridwar-evening.jpg` | `…/India_McBride_Ganges_Haridwar_year21003_43590022.jpeg` | /photography/himalaya/ | Dusk | Speaking |
| 18 | `photos/night-stars-lake.jpg` | `2021/04/Stars_Promo_Banner_Web.jpg` (clean — no baked-in text) | Homepage (hero slider) | Night | Newsletter sky |

Film posters (`films/`): `2020/11/IntoTheCanyon_poster_web.jpg`, `2021/03/PassportHome_Poster.jpg`, `2020/10/final-Holy-title-card-in-black.jpg` (all from the homepage).

Book covers (`books/`): `2026/11/9781962098441-scaled.jpg` (Wild Silence, homepage menu); `2025/11/McBride-Witness-to-Water-V6-min.jpg`, `2024/11/The-Colorado-River_Chasing-Water_Cover-NOBA.jpg`, `2022/12/BookCover-NOBA.jpg` (Seeing Silence), `2021/02/GrandCanyon_Cover_HR_Awards-1.jpg` (all from /books/; the homepage menu only has 60 px thumbnails).

Partner logos (`logos/`): `2026/06/Sony-logo.png`, `National-Geographic-Logo.png`, `Smithsonian.png`, `Google.png`, `tnc.png` (homepage carousel order). Brand: `2021/02/logo.png`, `2026/04/television-icon.png` (Television Academy "Nominated").

**Not used:** the promotional banners with baked-in text (`Witness_Promo_Banner_Web.jpg`, `Book_Promo_Banner_Web.jpg`, `CO-River-Chasing-Water-Website-Homepage.jpg`, `Wild-Silence-cover-with-image_square.png`, slider book banners). The "Slide 1 Heading" slider placeholder and the Instagram placeholder images are also left out. Instagram images are not reproduced: they are served from expiring CDN links, so the news list is text-only.

**Photo credit:** the Banff photograph's credit appears only in its file name (`Photo courtesy of @banffmountainfestival c @jellybeanpanic`). It is shown as **"Photo courtesy of @banffmountainfestival © @jellybeanpanic"**. **[Confirm the credit wording. The "c" in the file name is read as ©.]**

**Alt text** describes what is visible. Locations are named only where the file name states them. The Banff photograph keeps the site's own alt text, "Pete McBride with Banff Mountain Festival Trophy".

---

## 7. Links and destinations

All internal destinations returned HTTP 200 on 2 December 2026. External destinations are copied exactly from the live homepage; they could not be fetched from the build sandbox.

| Where | Label | Destination |
| --- | --- | --- |
| Header | Logo | https://petemcbride.com |
| Header | About | https://petemcbride.com/about-me/ |
| Header › About | Awards & Exhibits | https://petemcbride.com/awards-exhibits/ |
| Header › About | FAQ | https://petemcbride.com/faq/ |
| Header › About | Speaking | https://petemcbride.com/speaking/ |
| Header | Photography | https://petemcbride.com/photography/ |
| Header › Photography | lifelines | https://petemcbride.com/photography/lifelines/ |
| Header › Photography | landscape | https://petemcbride.com/photography/landscape/ |
| Header › Photography | grand canyon | https://petemcbride.com/photography/grand-canyon/ |
| Header › Photography | water | https://petemcbride.com/photography/water/ |
| Header › Photography | himalaya | https://petemcbride.com/photography/himalaya/ (live link is relative `/photography/himalaya/`) |
| Header › Photography | source to sea | https://petemcbride.com/photography/source-to-sea/ |
| Header › Photography | planet | https://petemcbride.com/photography/planet/ |
| Header › Photography | explore | https://petemcbride.com/photography/explore/ |
| Header › Photography | wildlife | https://petemcbride.com/photography/wildlife/ |
| Header | Films | https://petemcbride.com/motion/ |
| Header | Books | https://petemcbride.com/books/ |
| Header › Books | Wild Silence | https://trapublishing.com/products/wild-silence |
| Header › Books | Witness to Water | https://hierophantpublishing.com/books/witness-to-water/ |
| Header › Books | The Colorado River | https://bookshop.org/p/books/the-colorado-river-chasing-water-pete-mcbride/20324008 |
| Header › Books | Seeing Silence | https://petemcbride.com/seeing-silence-deluxe/ |
| Header › Books | The Grand Canyon | https://www.amazon.com/Grand-Canyon-Between-River-Rim/dp/0847863042 |
| Header | Speaking | https://petemcbride.com/speaking/ |
| Header | Contact | https://petemcbride.com/contact-us/ (the live mobile menu uses /contact/; desktop /contact-us/ is used) |
| Header / footer | Facebook | https://www.facebook.com/PeteMcBridePhoto/ |
| Header / footer | Instagram | https://www.instagram.com/pedromcbride/ |
| Header | FINE ART PRINTS | https://petemcbride.com/fine-art/ |
| Hero | [Explore the Work] | #photography (in-page) |
| Intro | About | https://petemcbride.com/about-me/ |
| Contact sheet | each collection | its collection page (above); frames open the lightbox, which links to the collection |
| Contact sheet | Photography | https://petemcbride.com/photography/ |
| Fine Art | Shop Fine Art (and each print) | https://petemcbride.com/fine-art/ |
| Films | Into the Canyon Trailer — play | Vimeo 539348973 (embedded on play) |
| Films | Into the Canyon — Watch the Film | https://petemcbride.com/motion/into-the-canyon/ |
| Films | Passport Home — play | Vimeo 459551366 (the homepage has no Watch the Film link for it) |
| Films | Holy (un)Holy River Trailer — play | Vimeo 185404443 |
| Films | Holy (un)Holy River — Watch the Film | https://www.amazon.com/River-Pujya-Swami-Chidanand-Saraswatiji/dp/B08GF7CBW2 |
| Films | Films | https://petemcbride.com/motion/ |
| Books | Learn More (per book) | the Books-navigation link for that book (above) |
| Books | Books | https://petemcbride.com/books/ |
| Awards | Awards & Exhibits | https://petemcbride.com/awards-exhibits/ |
| Speaking | Watch Segment | https://petemcbride.com/speaking/ |
| Speaking | Speaking | https://petemcbride.com/speaking/ |
| Latest News | Read the Story | https://www.nationalgeographic.com/environment/article/colorado-gold-mountain-fire-wildfires-west-pete-mcbride |
| Latest News | Instagram (Nov 28) | https://www.instagram.com/p/DgTB7srHxOm/ |
| Latest News | Instagram (Nov 22) | https://www.instagram.com/p/DgD6HQ2H7lp/ |
| Newsletter | Subscribe | Mailchimp `https://petemcbride.us8.list-manage.com/subscribe/post?u=1b079b9c14e00e17c4ac32e79&id=97af726063&f_id=00e8cfe2f0` (existing form, tag 5438987) |
| Footer › Pete McBride | About / Awards & Exhibits / Speaking / FAQ / Contact | as header |
| Footer › Portfolio | Photography / Books | as header |
| Footer › Shop | Between River & Rim Book | https://www.amazon.com/Grand-Canyon-Between-River-Rim/dp/0847863042 |
| Footer › Shop | Fine Art | https://petemcbride.com/fine-art/ |
| Footer | Privacy Policy | https://petemcbride.com/privacy-policy/ |
| Footer | Terms of Service | https://petemcbride.com/terms-of-service/ |
| Footer | [Back to top] | #top |

The live footer also contains a commented-out "Speaking › Clients" column (`/clients/`). It is not visible on the live site, so it is not included.

---

## 8. Newsletter

- Provider: Mailchimp (us8), list `97af726063`, form `00e8cfe2f0`, hidden tag `5438987`, honeypot field kept.
- The form submits in-page to Mailchimp's JSONP endpoint (`/subscribe/post-json`, same list). The message shown is **Mailchimp's own reply**; no success state is invented.
- Without JavaScript the form posts to Mailchimp in a new tab, as the live embed does.
- If the in-page request fails, the page says so and links to Mailchimp's hosted signup page for the same list: `https://petemcbride.us8.list-manage.com/subscribe?u=1b079b9c14e00e17c4ac32e79&id=97af726063`.
- **[Run one real test subscription after launch. Submitting from the build sandbox was not possible.]**

---

## 9. Copy log — splits, shortenings and new labels

Everything else is verbatim.

**Splits (no words changed):**
- Films intro: the two live sentences are used as headline ("Pete’s latest National Geographic film…") and supporting line ("He loves to use adventures…").
- Awards paragraph: split at its sentence break into headline ("Pete’s latest film, Into the Grand Canyon, is now streaming on Disney+.") and supporting line ("His book The Grand Canyon…").
- Homepage bio: set as one sentence, with three small photographs placed between its words.

**Shortenings:**
- **[Instagram captions are cut to their first sentence:** "These places don’t care about Black Fridays or Cyber Mondays." and "Fiction inside reality. High mountain, clear ice skating is like gliding on a dream." (first two sentences, which form one thought). The full posts link to Instagram.]
- Latest News limited to three items: the Nat Geo story plus the two most recent Instagram posts. The ABC News segment appears in Speaking instead.

**Labels reused from elsewhere on the live site (no new words):**
- Section labels: "Pete McBride" (footer heading) on the Intro; "Portfolio" (footer heading) on Photography; "Shop" (footer heading) on Fine Art; "Films", "Books", "Awards", "Speaking", "Latest News", "JOIN PETE'S NEWSLETTER" from the homepage and navigation.
- "Learn More" (homepage slider) for each book's purchase link. **[The featured book's live button reads "Buy now on" followed by a missing logo image; "Learn More" is used instead.]**
- Collection link in the lightbox: the collection's name with an arrow, as on the live homepage tiles ("Landscape →").
- Sun arc marker for the newsletter: "Get the Password".

**New labels (not on the live site):**
- **[Hero CTA: "Explore the Work"]**
- **[Header toggle: "Silence"]**
- **[Footer: "Back to top"]**
- **[Mobile contact sheet position: "03 of 09"]** (the " of " is new)
- **[Latest News action for Instagram posts: "Instagram"]** (the network name; the screen-reader label keeps the live text "View Instagram post by pedromcbride")
- **[Form messages: "Please enter your email address.", "Please enter a valid email address.", "Sending…", "We couldn’t reach the newsletter service. You can sign up on Mailchimp instead:"]**
- **[Screen-reader-only labels: "Skip to content", "Menu", "Close", "Previous", "Next", "Play: [film title]", and ": [book title]" after each "Learn More"]**
- **[Speaking: no line was added. The homepage has no speaking copy beyond the ABC News segment.]**

---

## 10. Everything still in square brackets

1. **[Hero CTA label "Explore the Work"]**: new copy.
2. **["Silence" toggle label]**: new copy.
3. **[Speaking section]**: no line added; confirm whether Pete wants one.
4. **[Back to top, "03 of 09", "Instagram", form messages, screen-reader labels]**: new UI labels (section 9).
5. **[Elgoc Alt web licence]** for the new build.
6. **[Higher-resolution / vector logo]** and **[reversed logo]**.
7. **[Banff photo credit wording]**: "c" in the file name read as ©.
8. **[Books: homepage blurb paired with The Grand Canyon]**: the live slide shows it beside a Witness to Water image and link. **["Learn More" replaces "Buy now on"].**
9. **[Book covers share one height]**: physical book sizes are not on the homepage, so covers keep their true aspect ratios at a common height.
10. **[Fine Art second and third prints]** (altiplano salt flat, Cabo surfer) come from collection pages; confirm they are offered as prints. The live /fine-art/ page shows only the Elk Mountains image.
11. **[Instagram caption shortenings]** (section 9).
12. **[Quietude collection]**: `/photography/quietude/` returns 404 and is not in the navigation, so it is not included.
13. **[Newsletter]**: run one live test subscription after launch.
14. **[Vimeo playback]**: confirm the three films play on the production domain. They load on play; headless testing here was blocked by Vimeo's bot check.
15. **[Copyright year]**: kept exactly as the live footer shows it ("© 2026").
