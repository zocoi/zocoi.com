# Design

## The idea

**Double Feature**: zocoi.com is a dark room with two lit screens and a warm paper programme.

The home opens on a night stage. Two products share one bill — Toward June on a mint screen, Sports Camera AI on an indoor court at night — and amber light (`#f08a2c`) marks the next step: the primary button, the italic turn of the headline, the Writing band, the giant footer mark. Reading pages and the Work chapters sit on warm paper, lit for reading, not dark for show.

zocoi is Vietnamese, roughly _let's watch_ or _let's read together_. Toward June pairs a parent and a child; Sports Camera AI pairs two phones. The home runs like a programme: masthead, the two screens (hero pair), Work, the two chapters, About, Writing, Contact, footer.

Square corners throughout. No gradients, no shadows, no decorative rules or card grids. Fields of colour carry the structure. Only external links carry an arrow (↗); text links keep the label alone.

## Surfaces and modes

- **Home** (`/`, `_layouts/home.html`): Experience. Night stage; mint and court double bill; paper chapters; amber Writing band; full-bleed contact rows; night footer.
- **Work index** (`/work/`): night header, mint Toward June item, night Sports Camera AI item with the court photograph and join diagram.
- **Case pages** (`/work/toward-june/`, `/work/sports-cam-ai/`, `_layouts/project.html`): night hero, paper and mint sections, amber statement band, night next-project band.
- **Product page** (`/sports-camera-ai/`, `_pages/sports-camera-ai/index.html`): night hero and screen strip, paper and night sections that alternate with the app screens, amber statement band, paper release notes, night "Get" section, night footer. Header and footer match the night header used on home, work and case pages.
- **Writing index** (`/blog/`), **About** (`/about`), **posts**, **Sports Camera AI support and privacy**: Read. Paper field, 68ch measure, Archivo page titles, Erode prose.
- **Legacy pages**: reachable, `noindex`, `sitemap: false`, out of navigation.

## Tokens

```css
--night: #0b100e;      /* stage, footer, Sports field */
--night-ink: #f3efe5;  /* text on night */
--night-mute: #aeb9b0; /* secondary text on night */
--paper: #f4f1ea;      /* Work field and reading pages */
--paper-2: #ebe5d9;    /* quiet alternate contact row */
--paper-3: #e1dbcc;    /* inline code, code blocks */
--screen: #fbfaf6;     /* mats behind product screens */
--ink: #101512;        /* text on light fields */
--ink-2: #3b443d;      /* secondary copy on paper and mint */
--mint: #dcefe3;       /* Toward June field */
--amber: #f08a2c;      /* room light: buttons, footer mark, links on night */
--amber-2: #ffa142;    /* amber hover */
--pine: #1b5a43;       /* links and accents on light fields */
--pine-2: #124433;     /* pine hover */
```

Contrast: amber on night ≈ 7.7:1; night on amber ≈ 7.7:1; night-mute on night ≈ 9.4:1; pine on mint ≈ 6.8:1; ink-2 on paper or mint > 7:1. Amber is never used as text on paper or mint.

The only border radii are the 18px / 13px frame around the real Hero Quest screen in the hero and the 14px outlines of the two phones in the join diagram. No `box-shadow`, no gradients. Borders appear only where they carry meaning (facts data, prose tables, code blocks, post dividers).

## Type

Two self-hosted families from `public/fonts/`:

- **Archivo** (variable; `wght 100–900`, `wdth 62–125%`) carries structure, display, navigation, buttons, facts, the wordmark and the footer mark. Fallback: Helvetica Neue, Arial.
  - Hero h1: `clamp(2.05rem, 6.8vw, 5.95rem)`, weight 750, stretch 106%, leading 0.89, tracking -0.05em. "for a living." switches to Erode italic in amber.
  - Case h1: `clamp(2.6rem, 5.9vw, 5.6rem)`; work index h1: `clamp(2.5rem, 6.1vw, 5.8rem)`; page h1: `clamp(2.3rem, 4.8vw, 4.6rem)`; blog h1: `clamp(3rem, 6.4vw, 5.8rem)`.
  - Chapter and case headings: 2.05–3.4rem, weight 750–800, stretch 103–104%.
  - Labels and bylines: Archivo 600–650, 0.8–0.85rem, sentence case, untracked.
  - Footer mark: `33.85cqw` (with a `clamp()` fallback in `vw` for browsers without container units), weight 800, stretch 125%, tracking -0.06em, leading 0.8, pulled left 0.028em so the ink sits on the page margin.
- **Erode** (400, 400 italic, 500) carries reading copy, leads, italic captions and panel lines, the amber emphasis, pull-quotes and post titles. Fallback: Georgia.

Body: `clamp(1.0625rem, 0.98rem + 0.25vw, 1.1875rem)` at 1.55. Reading measure 68ch. No all-caps micro-labels and no monospace except literal code.

## Layout

- `--max: 1440px`; `--pad: clamp(20px, 4vw, 56px)`; content width `min(100% - 2 * --pad, var(--max))`.
- Home section order lives in `_layouts/home.html`; `index.html` supplies page metadata only. Header, hero masthead (h1, then intro paragraph and "See the work" button), full-bleed 50/50 hero pair, Work (paper), Toward June chapter (mint; copy 4.4fr, screens 7.6fr), Sports Camera AI chapter (night; media 7fr, copy 5fr; media reverses under the copy below 980px), About (paper; 4/8 with facts left and statement, context and links right), Writing (amber; 4/8), Contact (full-bleed rows: amber, paper, mint), night footer.
- Facts are a sentence-case Archivo label over an Archivo value in three columns (one on phones; two in the June chapter).
- **Hero pair**: full-bleed 50/50. Toward June: caption top-left, report card on a screen-white mat at right, Hero Quest screen in its black frame bottom-left above 980px. Sports: the indoor court under a night scrim, app icon, name and italic line top-left. On a hover-capable pointer, hovering (or focusing or pressing) a panel shifts the grid to 1.16fr/0.84fr so the pointed panel grows. At ≤1400px the report card drops below the caption (top 58%, height 60%). At ≤760px the pair stays side by side as postcards: names only, no italic lines, no phone; the report card sits at the top of June, the icon and name at the top of Sports. At ≤380px the header takes a second row and the join diagram hides its side labels.
- **Work index**: items are 5/7 (copy, screens) for Toward June and 7/5 (copy, stacked court + join diagram) for Sports Camera AI. On phones the June screens stack, report card full width and tutor at 74% right.
- **Case pages**: night hero grid 7/5 — title, byline, lede left; facts and actions right. The App Store button appears first when the page sets `app_store` and `sportscamai.app_store_url` is not empty, then text links (the project link, such as "See version 1.4", and "All work"). Galleries sit on screen-white mats inside mint or night bands. On the Sports Camera AI case, the mint band pairs the tall Game Day home screen with the wide court check (1fr/1.75fr); they stack below 760px, with the phone capped at 240px. The amber band holds the pull-quote; the night next-project band is one large link with an amber "Next project" label.
- **Reading pages**: `.prose` at 68ch. Blog index has a 7/5 head and ruled date/title rows. Posts use an Erode 500 title, Archivo 600 date and a two-column previous/next nav. Support pairs the app icon with the title.
- **Product page**: hero (icon, name, version, two-line h1, lede 7fr + actions 5fr, three facts; screen strip 1/2.2/1 with the wide recording view between two tall phone screens, captions hidden at ≤520px), then Setup 5/7 with a quality facts list and a mixed pair (tall phone + wide camera view), Court check 7/5 flipped (wide screen left, copy right; copy first in the DOM), Recording 5/7 with a mixed pair (wide first), Games 5/7 with a four-up screen row (2×2 at ≤980px), amber statement, release notes 4/8, Get 7/5 with notes and simulator fine print.
- **Footer**: `.foot-inner` is the inline-size container (1328px at desktop). The mark's ink runs margin to margin at every width (56 → 1383 at 1440). Below it: tagline, two link groups (Elsewhere; Sports Camera AI: The app, Support, Privacy), base row (©, place, RSS) and the court photo credit.

## Motion

- Hero entrance (CSS only): masthead, intro and the two panels rise 18px over 0.9s with a short stagger; skipped under reduced motion.
- Hero pair reach: 0.65s `cubic-bezier(0.16, 1, 0.3, 1)` on hover-capable pointers only; focus-visible and active expand it on every input. Card and phone transforms: 0.8s.
- Court photograph: 26s alternating drift, scale 1.01–1.07.
- `.reveal`: Web Animations API rise 20px over 0.7s with up to 140ms stagger, observed at a -8% bottom root margin; a 3.5s fallback clears any hidden state.
- Blog rows (0.6s), read-page sections (0.55s) and work-index blocks (0.8s): short CSS entrances.
- Footer mark: view-timeline scale 0.94 → 1 where supported.
- Buttons, writing link, contact rows and text links: colour or underline feedback; small arrow translation on contact rows and external-link buttons.
- `prefers-reduced-motion: reduce` removes the court drift, the footer scale, all entrances and the panel transitions; content stays. Hover-driven motion is wrapped in `@media (hover: hover) and (pointer: fine)`.

## Imagery

- Toward June: real product screens (report card, tutor whiteboard, Hero Quest reading flow, Hero Quest play screen) captured at 2x from towardjune.com and encoded as WebP, shown on `--screen` mats.
- Sports Camera AI: twelve real iPhone-simulator screens from version 1.4 in `public/images/sports-camera-ai/` (Home, Pair phones, Saved sheet, Games, Processing filter, game watch, player stats, player career totals, court check, Ready, countdown, recording), shown on `--screen` mats; the Game Day home and court check also appear on the case page. Landscape camera frames are 1320×607 (the court check 1320×566), phone screens 720×1565 or 720×1454. The real app icon (light, dark, tinted) appears in the hero, closing section, case page, home panel and support header; the indoor-court photograph (CC0, credited in the footer) and the drawn two-phone join diagram with an amber pulse and link remain on the home, work index and case page.
- Social card: `public/images/og.png`, 1200×630, rebuilt in the Double Feature look by `scripts/make-og-card.mjs` (night stage, amber wordmark, Archivo headline with Erode italic, mint and court panels, sentence-case product names).
- Sports Camera AI share image: `public/images/sports-camera-ai/og.png`, 1200×630, built by `scripts/make-sportscam-og.mjs` (night copy field with app icon, name, the version from `sportscamai.version`, the product headline and “Two phones. One follow video.”; paper field with the Game Day home and Storm v Bears screens on screen-white mats, the home screen slightly higher). The product page sets `image` and `image_alt` in its front matter; `_includes/head.html` uses `page.image_alt` when set so the alt text matches the image. Both cards share `scripts/card.mjs` for fonts, paths and rendering (headless Chrome at 2x, then ImageMagick). A rebuild at the same URL can stay cached by social platforms.

No invented customer quotes, metrics, rankings or press. No "first" or "only" claims.

## Accessibility and truth

- AA contrast on every text surface; amber text appears only on night; dark text sits on amber, mint and paper.
- Visible 2px `:focus-visible` rings: pine on light surfaces, ink on mint, night-ink or amber on night, night on the amber Writing band, inset on contact rows; the skip link draws its ring inside its amber box (night on amber, 7.7:1) so it holds on every page field.
- Current navigation item carries `aria-current="page"` (Work, About, Writing).
- Header and footer links, standalone text links, pager links, the wordmark and buttons have tap targets of about 40–48px.
- Semantic landmarks, one h1 per page, labelled sections, real alt text on product screens, the court and the join diagram; external links show ↗ with `aria-hidden`.
- `/sports-camera-ai/` is the product page; `/sports-camera-ai/support/` is the support page and `/sports-camera-ai/privacy/` is the privacy policy, all from `_pages/sports-camera-ai/`. Old `/sportscamai/`, `/sportscamai/privacy/` and `/public/images/sportscamai/*` URLs 301 in `_redirects`. The App Store listing's support and privacy URLs should point to `/sports-camera-ai/support/` and `/sports-camera-ai/privacy/` (the old privacy link redirects).
- No analytics, advertising or tracking scripts; the privacy policy says so.

## Known constraints and deliberate exceptions

- `sportscamai.app_store_url` holds the live US listing. The home chapter, product page, support page and case pages read it and hide the store button when it is empty. `sportscamai.version` is "1.4".
- Product-page and case-page screens are simulator captures with sample team, game and stat data, stated in a note on the page. Update the stills and rebuild the share image when the app UI or the version changes. No video exists; the court drift is the moving picture.
- `_redirects` rules for old `/page2`–`/page10` URLs cannot be exercised locally; a Netlify preview test is still required.
- `assets/d3.unconf.pdf` is a real content asset linked from the 2014 "Towards reusable charts" post and stays in the sitemap. The Google verification file is `sitemap: false`.
- `syntax.css` still reads `--paper-3` and `--pine`; both remain in the token set.
- `gstack-design-lint --render` reports 0 blocks on the home, work index, both case pages, blog, about, support, privacy and a post. Its remaining asks are landing-page heuristics applied to continuing or reading surfaces (hero dead-band, screen word budget, thin-section, counting marks). Three display choices stay on purpose: the amber Erode italic "for a living." inside the Archivo h1; the 0.65s grid reach of the two hero panels; and display-width measures for pull-quotes and statements (24–34ch). Static-mode lint cannot resolve the root-relative stylesheet from nested pages, so use render mode or the live preview.
- About, Writing, support and privacy are reading surfaces with no stock photography, so generic picture-count checks are expected there.
