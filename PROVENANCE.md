# Asset provenance

Every raster that ships is listed here. Nothing was produced by an image
model. No stock imagery is used.

## Screens

The eight files in `assets/screens/` are the plugin's own captures from
KOReader's 600 × 800 emulator, copied without alteration from the KO3 repository
at `screenshots/` (tag v1.9.1):

| File | Source capture | Contents |
|---|---|---|
| `02-home.png` | `screenshots/02-home.png` | Home, signed out |
| `06-works.png` | `screenshots/06-works.png` | A work listing |
| `07-work-details.png` | `screenshots/07-work-details.png` | Work details |
| `10-author-dashboard.png` | `screenshots/10-author-dashboard.png` | An author's dashboard |
| `14-reader-toc.png` | `screenshots/14-reader-toc.png` | KOReader's chapter-only TOC |
| `41-settings.png` | `screenshots/41-settings.png` | Settings |
| `63-filter-tiles.png` | `screenshots/63-filter-tiles.png` | Filter dimension tiles |
| `76-updates.png` | `screenshots/76-updates.png` | Updates |

They are real captures of the shipped interface. The author name shown in
`10-author-dashboard.png` is the one already published in the plugin's README.

## Plates

The eight files in `assets/plates/` are three-tone reductions of the matching
screens, made on 2026-11-28 with:

```
ffmpeg -i assets/screens/<name>.png \
  -vf "format=gray,lut=y='if(gt(val,200),255,if(gt(val,128),128,0))'" \
  assets/plates/<name>.png
```

Mapping: `home` ← 02-home, `works` ← 06-works, `filters` ← 63-filter-tiles,
`details` ← 07-work-details, `reader` ← 14-reader-toc, `author` ←
10-author-dashboard, `updates` ← 76-updates, `settings` ← 41-settings.

No content was added or removed. The reduction keeps black, one mid-grey and
paper white, the way a four-grey e-ink panel resolves a screen.

## Social card

`assets/og.png` is a 1200 × 630 Playwright capture of `tools/og.html`, which
composes the site's own type and the real home capture. Its sidecar is
`assets/og.png.json`.

## Authored vectors

`assets/favicon.svg` is authored pixel geometry. The interface icons in the
sprite are the plugin's own authored SVG symbols, with the AO3 mark shapes
inlined in `index.html` for the sample work card.

## Fonts

Self-hosted under the SIL Open Font License; see `assets/fonts/README.md`.
