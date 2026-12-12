# Design

## The idea

On this page, the two things Hung builds for pairs become two fields that share one frame.

zocoi is Vietnamese, roughly _let's watch_ or _let's read together_. Toward June pairs a parent and a child; Sports Camera AI pairs two phones. The home page is a sequence of pairs that resolve into one frame: two project fields in the hero, two work chapters in different compositions, one writing line, one contact stack.

The visual world is **Two Up**: warm paper, near-black ink, deep pine, one serif, square corners. No gradients, shadows, hairlines, eyebrows, index numbers, monospace labels or card grids. Images and fields do the work.

## Surfaces and modes

- **Home** (`/`, `_layouts/home.html`): Experience. The work leads; the interface recedes.
- **Writing index** (`/blog/`): Read. A masthead with a plain explanation and a dated list.
- **About** (`/about`): Read. A measured column, not a marketing page.
- **Sports Camera AI support and privacy**: Read. Answers to the common problems and a complete policy; the support surface for the live app.
- **Posts** (`/:year/:month/:day/:title`): Read. A 68ch column, retinted code, previous/next.
- **Legacy pages**: reachable, `noindex`, `sitemap: false`, out of navigation.

## Tokens

```css
--paper: #f4f1ea;   /* the page and the warm field */
--paper-2: #ece7dc; /* writing band, quiet alternate row */
--paper-3: #e2dccd; /* inline code and code blocks */
--ink: #111513;     /* type and the footer field */
--ink-2: #3b443d;   /* secondary copy on paper and mint */
--pine: #1e5b45;    /* primary action, links, one contact row */
--pine-2: #144534;  /* hover on light surfaces */
--mint: #e3efe7;    /* Toward June field */
--night: #0c1210;   /* Sports Camera AI field */
--night-ink: #eef3ee;
```

The paper is deliberate: it is the colour of a report card and a printed page, not a default cream. It was chosen with the approved palette and is used as a full field, not a tint behind cards.

Square corners throughout. No `box-shadow`, no gradient, no decorative rule. Borders only where they carry meaning, such as the diagram and real tables in prose.

## Type

One family: **Erode**, self-hosted from `public/fonts/` in weights 400, 400 italic and 500. Fallback is Georgia.

- Display: `clamp(2.35rem, 6.4vw, 5.9rem)` for the home h1, leading 0.92, tracking -0.042em. The size is set so the claim holds two lines beside the masthead's right column above 1100px.
- Chapter heading: `clamp(1.95rem, 3.05vw, 2.75rem)`, leading 0.98.
- Lead: 17–20px, 1.45–1.5.
- Body: 17–19px, 1.55.
- Small: 15–16px; nothing meant to be read goes below 14px.
- Footer mark: 57.8% of the footer measure (`57.8cqw`), leading 0.72, tracking -0.075em, pulled 0.039em left by the z's side bearing. The mark is a field: its letters fill the measure at every width, from margin to margin.

Headings are sentence case, weighted 500. No all-caps labels, no letterspaced micro-type, no monospace except literal code.

## Layout

- Content width: `min(100% - 2 * --pad, 1440px)`, `--pad: clamp(20px, 4vw, 56px)`.
- All page text, the contact rows and the footer mark share that one pair of margins. The hero diptych is full-bleed, so its captions sit on the field's own `--pad` margin, not the page margin.
- Home: a 7/5 masthead, then the full-bleed 7/5 diptych, Work, two chapters, About, Writing, full-bleed contact rows, footer. The sections live in `_layouts/home.html` by design; `index.html` supplies only the page metadata.
- Masthead: the claim in the 7 column, the plain facts and the one action in the 5 column; both blocks end on the same line. The right column takes the same 5 of 12 columns as the Sports panel below it, so the page opens as one pair above a second pair.
- Toward June chapter: 4/8 copy and screens on mint. The report card and the tutor screen share a bottom edge, so the smaller tutor sits lower in the field; the chapter is a composition, not a repeat of the Sports chapter. The Hero Quest reading screen stays on the case page; the hero phone already shows the product.
- Sports Camera AI chapter: 7/5 media and copy on night, with the court photograph and a two-phone join diagram.
- About: 4/8, label and facts left; the right column is a pair of text columns — the statement and its context — with the links under both.
- Writing: 4/8 line, not a card grid. The label sits on the baseline of the count.
- Contact: full-bleed rows alternating pine, paper and mint; text inset to the page margin.
- Reading surfaces: 68ch measure; the Writing index uses a 7/5 masthead and a two-column date/title list; support pages use a measured column with a plain subtitle.

## The hero pair

Two project panels, one frame:

- Left: mint field, the Toward June report card at full crop, the Hero Quest phone, and the product caption.
- Right: night field, the indoor-court photograph under a neutral scrim, and the Sports Camera AI caption.

The masthead above it is the same 7/5 pair: the claim on the left, the plain facts and the one action on the right, both blocks ending on the same line.

On hover, keyboard focus or press, the hovered panel grows to 7.6/4.4 (Toward June) or 6.4/5.6 (Sports). The report and phone move subtly. With JavaScript off, both panels are visible and linked; nothing is hidden. Below 980px the Hero Quest phone leaves the panel, where the column is too narrow for both. On narrow screens the panels stay side by side as a pair of postcards, with only the product names visible; below 380px the header nav takes its own row rather than leaving one link orphaned.

## Motion

- Hero grid expansion, 650ms, `cubic-bezier(.16,1,.3,1)`; report and phone transforms 800ms.
- Section entrances: Web Animations API, 700ms, 20px rise, 0–140ms stagger, observed at 8% root margin; a 3.5s fallback clears any hidden state. With reduced motion or no JS, content is fully visible.
- Court photograph: 26s slow drift, scale 1.01–1.07, alternating.
- Blog rows and read-page sections: CSS entrances, 550–600ms, removed under reduced motion.
- Footer mark: a view-timeline scale from 0.94 to 1 where supported.
- Button, link and contact-row feedback; no looping attention animations.

`prefers-reduced-motion: reduce` removes the court drift, the footer scale, the page/list entrances and the panel transitions; all content remains.

## Imagery

- Toward June: real public product screens captured at 2x from towardjune.com and encoded as lossless WebP — the report card, the tutor whiteboard and the Hero Quest reading flow — plus the Hero Quest play screen in the hero phone. The home chapter shows the report card and the tutor; the reading flow lives on the case page.
- Sports Camera AI: the app icon (light, dark, tinted) appears in the home hero panel, the work index, the case page and the support page header. No app stills were supplied. The page uses the real indoor-court photograph (CC0, credited in the footer) and a drawn two-phone join diagram. The court is not presented as an app screen.
- Social card: `public/images/og.png`, a 1200×630 card built from the real report card and court photo, with the app icon beside the Sports Camera AI name. `scripts/make-og-card.mjs` rebuilds it.

No invented customer quotes, metrics, rankings or press. No "first" or "only" claims.

## Accessibility and truth

- AA contrast on body and secondary text. The detector's remaining paper warning is the approved token; the Writing section's cramped-padding note is a geometry false positive (the content is inset 56px). The pager is readable.
- Visible focus rings; the dark hero Sports panel, project links, footer and accent contact row switch the ring to paper. The accent row uses a negative offset so the ring stays inside its pine field.
- Semantic landmarks; the h1 precedes the diptych in source and on screen.
- Real alt text on product screens and the court; decorative hero images are empty and the panel link carries the name.
- Both the portfolio and the support/privacy pages use the app's name, Sports Camera AI. Support lives at `/sports-camera-ai/`, the old `/sportscamai/` redirects there, and the privacy policy keeps `/sportscamai/privacy/` because the App Store listing links to it.
- No analytics, advertising or tracking scripts; the privacy policy says so.

## Known constraints

- `sportscamai.app_store_url` holds the live US listing. The home chapter, the Support page and the case page read it, and show no store link when it is empty.
- App stills are pending; the court photo and diagram are the honest stand-in.
- No video exists for the page; the slow court drift is the moving picture.
- The `_redirects` rules for the old `/page2`–`/page10` URLs are explicit and correct for Netlify, but they cannot be exercised locally; a Netlify preview test is still required.
- `assets/d3.unconf.pdf` is a real content asset: the 2014 “Towards reusable charts” post links it, so it remains in the sitemap. The Google site-verification file is marked `sitemap: false`.
- About, Writing, support and privacy are reading surfaces; they intentionally carry no stock photography, so the generic `few-pictures` check is expected there.
- The paper background is an approved token and will continue to trip generic "cream palette" heuristics.
