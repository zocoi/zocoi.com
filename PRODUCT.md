# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- People evaluating Hung Dao's work: potential collaborators, founders, hiring managers and peers who want to see what he builds and how he thinks.
- Families using Toward June (TK–12, any school; SFUSD is the high-fidelity adapter) and clubs using Sports Camera AI, who arrive through the product, support and privacy pages.

## Product Purpose

zocoi.com is Hung Dao's home on the web: a place to show the products he builds, explain the thinking behind them, and keep the writing he has published since 2006.

## Positioning

An independent builder in San Francisco who ships products made for pairs — a parent and a child working through a school year; two phones filming one game. The work spans web, iOS, local networking, a hosted video pipeline, and an AI tutor, not a single stack or category.

## Operating Context

- Built and run in San Francisco; Toward June is independent of SFUSD.
- Sports Camera AI is filmed from the sideline of indoor games; an account holds each team's games, and uploads go to a hosted server.
- The site is a static Jekyll site deployed on Netlify, with 99 archived posts and three Sports Camera AI pages: product (`/sports-camera-ai/`), support (`/sports-camera-ai/support/`) and privacy (`/sports-camera-ai/privacy/`).

## Capabilities and Constraints

- Static site: no accounts, no database, no server-side application.
- Every existing post URL must keep working; the archive stays available.
- The Sports Camera AI product, support and privacy pages must stay live at `/sports-camera-ai/`, `/sports-camera-ai/support/` and `/sports-camera-ai/privacy/`; old `/sportscamai/` URLs redirect to them. The App Store listing links to zocoi.com for support and privacy: set them to `/sports-camera-ai/support/` and `/sports-camera-ai/privacy/` in App Store Connect. The product page describes version 1.4 and stays in step with the app.
- Contact happens through LinkedIn; the Sports Camera AI support address is public.
- No ads and no third-party analytics.
- The App Store URL is a config value, `sportscamai.app_store_url`, and points to the live listing.

## Brand Commitments

- The name **zocoi** (Vietnamese, informal: “let's watch/read together”).
- Double Feature: a night stage, two lit screens (mint and court), warm paper for reading, amber light; two products, two screens, one frame.
- Real product screens over invented mockups; no invented metrics, quotes, customers or rankings.
- Voice: plain, specific, quietly confident; no hype.

## Evidence on Hand

- Toward June is live at towardjune.com with public product screens.
- Sports Camera AI is live on the App Store (version 1.4), free for iPhone with iOS 17 or later. `/sports-camera-ai/` is the product page, `/sports-camera-ai/support/` is the support page, and the privacy policy is at `/sports-camera-ai/privacy/`. Twelve real simulator screens from version 1.4 are in `public/images/sports-camera-ai/`.
- 99 published posts, 2006–2020, in `_posts`.
- No testimonials, press quotes or usage numbers are supplied; do not fabricate them.

## Product Principles

1. Show the work, not a claim about the work.
2. Every product on the page is used by two: two people, or two devices.
3. Keep the archive; it is part of the record.
4. Say only what is true and verifiable.
5. The page gets out of the work's way.

## Accessibility & Inclusion

WCAG 2.1 AA contrast, visible keyboard focus, semantic landmarks, real alt text, and a reduced-motion path that keeps every piece of content.
