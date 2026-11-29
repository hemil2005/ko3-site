# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

AO3 readers who already read on an e-ink device running KOReader, and who
keep hearing about this plugin from a friend, a subreddit thread or the
release page. They are on a phone or laptop for this one decision, not looking
for another app to maintain. The maintainer is the first user; the audience
beyond him is hoped for rather than assumed.

## Product Purpose

The public site for KO3, an unofficial Archive of Our Own client for KOReader.
One page must let a reader understand what the plugin does, see that it is real,
download the current release, install it through Storefront or in four manual
steps, and trust it enough to sign in or save a work. It is static front-end
only: no build server, no account, no tracking.

Success is a reader who either downloads the current release or leaves knowing
exactly why KO3 is not for them, without a claim the plugin cannot keep.

## Positioning

AO3 is a data source, never a rendered website. KO3 fetches AO3's pages, parses
them, rebuilds them with KOReader's own widgets, and hands a work's own HTML
download to crengine. No WebView, no embedded browser, no third-party service.
The 77,535-fandom index ships inside the plugin, so browsing works when AO3
refuses the device. Signing in is optional and adds AO3's personal lists plus
kudos, bookmark, subscribe and Marked for Later.

## Evidence on Hand

- Version 1.9.2, released 28 November 2026; zip `ao3.koplugin-1.9.2.zip`,
  2,855,914 bytes; SHA-256 `39b881df…16b3b3`.
- 77,535 fandoms across 10 media categories in the shipped index.
- 552 offline tests passing in the v1.9.2 tree.
- Twelve real 600 × 800 captures from KOReader's emulator, already used in the
  plugin's README.
- Nine real Kindle captures of the Storefront install, reduced to three tones
  for the guide.
- The plugin's own DESIGN.md, `screenshots/`, `docs/` and AGPL-3.0 licence.
- No analytics, no external service, no invented testimonials or star counts.

The page reads the latest stable release manifest at deploy and rewrites its
version, zip name and size; this evidence is the 1.9.2 snapshot behind those
values.

## Brand Commitments

- Unofficial. Not affiliated with or endorsed by the OTW; say so plainly.
- Monochrome only. No hue anywhere, including states, selection and focus.
- Native KOReader widgets in the product; the site may be its own medium, but
  it must never imply a browser or a WebView exists inside the plugin.
- Honest limits ship next to the pitch, not in a footnote.
- Free and open source under AGPL-3.0.

## Product Principles

- Show the real screens; never a mockup of a screen that does not exist.
- One page, one job: get KO3 onto the device — through Storefront or the zip.
  Documentation is a link away.
- Every number is verifiable from the release, the index or the README.
- The device is the hero; the website is the catalogue that explains it.

## Accessibility & Inclusion

Keyboard-operable plate tabs, lightbox and Storefront guide, visible focus,
reduced-motion fallback for the ASCII field, the e-ink refresh and the guide's
flash, 4.5:1 contrast for body text, semantic headings, and content that reads
without JavaScript.
