---
name: KO3 site
description: The Archive of Our Own, bound for e-ink — a printed catalogue of a KOReader plugin.
colors:
  ink: "#000000"
  paper: "#ffffff"
  screen: "#fafafa"
  well: "#f1f1f1"
  graphite: "#3d3d3d"
  slate: "#626262"
  ink-copy: "#cfcfcf"
  ink-rule: "#606060"
typography:
  wordmark:
    fontFamily: "Silkscreen, Courier New, monospace"
    fontSize: "clamp(88px, 17.2vw, 210px)"
    fontWeight: 700
    lineHeight: 0.78
    letterSpacing: "-0.025em"
  display:
    fontFamily: "Silkscreen, Courier New, monospace"
    fontSize: "clamp(40px, 7vw, 96px)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.012em"
  headline:
    fontFamily: "Silkscreen, Courier New, monospace"
    fontSize: "clamp(34px, 4.4vw, 62px)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Silkscreen, Courier New, monospace"
    fontSize: "clamp(18px, 1.85vw, 26px)"
    fontWeight: 700
    lineHeight: 1.16
    letterSpacing: "-0.005em"
  body:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.62
  label:
    fontFamily: "Departure Mono, Courier New, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.05em"
rounded:
  square: "0"
  tile: "7px"
spacing:
  gutter: "clamp(20px, 4vw, 56px)"
  gap: "clamp(22px, 3vw, 44px)"
  section: "clamp(68px, 9vw, 132px)"
components:
  bar-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
    padding: "0 16px 0 18px"
    height: "62px"
  bar-primary-hero:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
    padding: "9px 16px 9px 18px"
    height: "66px"
  bar-primary-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "0 16px 0 18px"
    height: "62px"
  bar-primary-hero-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "9px 16px 9px 18px"
    height: "66px"
  plate-tab:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "7px 2px 6px"
    height: "46px"
  plate-tab-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
    padding: "7px 2px 6px"
    height: "46px"
  tagbox:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "8px 10px"
  copy-control:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "8px 10px"
  issue-link:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "8px 0"
  device:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.tile}"
    padding: "11px"
    width: "420px"
  tree:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "16px"
  lightbox-close:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "8px 10px"
---

# Design System: KO3 site

## Overview

**Creative North Star: "The Printed Catalogue"**

This is the web front page of a catalogue for a device: ink on paper, set in a pixel display face, with a real 600 × 800 e-reader as the centre plate. Its largest mark is the KO3 nameplate, not the headline; the page behaves like a cover with a working plate bound into it. The catalogue voice is inherited from KO3's native design system, not invented for the web. It is a Persuade surface, so the first viewport must carry the offer and the download; but the page earns attention through specificity — real screens, a real index, a real trade-off — rather than through landing-page furniture.

The material is deliberately narrow: black, paper white, two paper greys, two on-ink support greys, one 7px tile radius, and dither where a tint would normally go. Depth comes from rules, inversion and a paper mat, never from shadows. The screen is shown working: a real emulator capture whose plates change with an e-ink full-refresh flicker. Behind it, the shipped fandom index runs as an ASCII field, dim and alive, pausing when it leaves the viewport or when motion is reduced.

The page refuses the AI-landing-page defaults the category reaches for: the split hero with a badge row, the equal-card feature grid, the hero metric, the gradient, the glass panel, the centred headline. Content is set like a printed record: masthead, dateline, plate numbers, leaders, a specimen, a colophon.

**Key Characteristics:**
- Pure monochrome: ink, paper, and greys made by dithering or mixed for the inverted field.
- A nameplate larger than the headline: the brand is the cover, not a logo lockup.
- A working device plate at the centre, not a product illustration.
- Editorial rhythm: masthead, sections as records, a plate sheet, a terminal, a colophon.
- Pixel display, reading serif, data mono — each with one job.
- Motion only where e-ink explains it: a refresh flicker and an ASCII sweep.

## Colors

The palette is a press proof: no hue, no tint, no tinted neutral. Six base tones carry the page; two support greys carry the inverted field.

### Primary
- **Press Black** (`#000000`): type, rules, the primary bar, the device bezel, the inverted limits field. The only ink.
- **Paper White** (`#ffffff`): the page ground, the inside of every plate, and the 13px mat around the device.

### Neutral
- **Screen Wash** (`#fafafa`): the specimen section's quiet ground; deliberately just off paper.
- **Quiet Well** (`#f1f1f1`): inset code blocks, the quiet-check band, the lightbox stage, and the install tree's path block.
- **Graphite Rule** (`#3d3d3d`): secondary body copy, bylines, record labels on paper.
- **Slate Caption** (`#626262`): captions, provenance, muted metadata. Still 5.4:1 on the well.
- **Ink Copy** (`#cfcfcf`): secondary copy on the black field — the bar's size line, the limits body. It never appears on paper.
- **Ink Rule** (`#606060`): rules on the black field — the limits grid and its mobile continuation. The terminal bar's `#5a5a5a` hairline and the tree's `#d4d4d4` inset are one-off hairlines, not tokens.

### Named Rules
**The Ink-and-Paper Rule.** No hue, ever. States, selection, focus, and the ASCII field are all monochrome. A colour would be the one thing the device cannot show.

**The Dither Rule.** Mid-tones are made with the 4px chequer in `assets/dither.svg`, never with a tinted grey, a gradient, or a translucent wash. It appears as the divider band, the specimen's 7% ground, and in the greys of the dithered plates.

**The On-Ink Greys Rule.** Graphite and slate are for paper. On the inverted field, secondary copy is Ink Copy and rules are Ink Rule; a black surface never takes a paper grey.

## Typography

**Display Font:** Silkscreen (with Courier New)
**Body Font:** Literata (with Georgia)
**Label / Mono Font:** Departure Mono (with Courier New)

**Character:** Silkscreen gives the headings the hard, snapped edge of an e-ink UI; Literata is the reading voice, a serif designed for screens; Departure Mono carries the record — paths, numbers, captions, ASCII. The pairing is a catalogue, not a terminal: the mono never sets a paragraph.

### Hierarchy
- **Wordmark** (700, `clamp(88px, 17.2vw, 210px)`, 0.78, -0.025em): the masthead nameplate, not a heading. The footer repeats it at `clamp(88px, 21vw, 290px)` / 0.76 / -0.03em, reduced to `clamp(84px, 26vw, 140px)` under 720px. It is the largest type on the page.
- **Display** (700, `clamp(40px, 7vw, 96px)`, 0.94, -0.012em): the front-page headline only. Upper case, two lines on desktop.
- **Headline** (700, `clamp(34px, 4.4vw, 62px)`, 1.02, -0.01em): section titles. Upper case, set tight, allowed to break into two or three lines. The limits section raises its headline to `clamp(38px, 5.4vw, 78px)` / 0.98 on the inverted field.
- **Title** (700, `clamp(18px, 1.85vw, 26px)`, 1.16, -0.005em): feature entries and plate-tab names. The sample work title is the exception: Literata 700 at `clamp(21px, 2.2vw, 28px)` / 1.16, because it is the work's own voice, not the catalogue's.
- **Body** (400, 17–22px, 1.5–1.65): Literata, 66ch maximum. The hero lead is 19–22px; entry copy is 17px; the work-card summary is 15.5px at 60ch; the fine print is 14px at 42ch.
- **Label** (400, 11–12px, 0.03–0.09em, upper case): Departure Mono for nav, datelines, specs, captions, tab labels, paths. Functional text never drops below 11px; body copy never below 12px; code and terminal contexts are exempt.

### Named Rules
**The Microtype Floor Rule.** A label may be 11px; a sentence may not. If it reads as prose, it is 12px or larger. Code and terminal output are the only exceptions. The 9.5px quiet-check rule list under 720px is the current functional text below the floor; treat it as drift to repair, not as precedent.

**The One Display Voice Rule.** Silkscreen is the display face; it never appears in a paragraph. Literata is the body face; it never appears in a control label.

**The Nameplate Rule.** The wordmark is the largest type on the page and is not a heading. It may sit at 88-210px while the display headline stays at 40-96px; the footer stamp may go larger still.

## Layout

A 1320px catalogue measure inside `clamp(20px, 4vw, 56px)` gutters, with a `22–44px` column gap and `68–132px` between sections. The masthead is full-bleed: a 1px-ruled utility strip, a nameplate with the wordmark at the left edge and a right-aligned subtitle, and a ruled dateline beneath it. The hero is a three-column front page — 3/6/3 — with the headline spanning the full measure above it; the device column is 448px at most, and the ASCII field runs behind it, reaches one column gap past each side into the gutters (10px under 720px), and stops 104px above the column's foot. Entries run 4/7/1 (name, record, plate reference). The card spread is 4/8; the quiet check is 6/5, and the install's route head is 4/7, the Storefront guide 6/5 and the manual steps 7/5. The plates are a four-column contact sheet; the section heads are a 4/7 split above a 2px rule. The limits grid is two columns; its last odd cell spans the measure.

Breakpoints: 1120px (the issue column joins the hero as a two-up band; the contact sheet drops to three columns), 980px (all split spreads stack; the contact sheet drops to two; the entry reference moves under the record), 720px (single column; the CTA moves above the device; the masthead nameplate stacks; the contact sheet drops to one; the quiet-check rules drop to 9.5px), 460px (the legend goes single-column; the terminal pre drops to 9.5px).

**The Vertical Rule.** Space above a heading is always larger than the space below it; the rule sits above the heading, the copy below. No section floats.

## Elevation & Depth

There are **no shadows**. Depth is carried by four devices: a 1px ink rule, a 2px major rule, full inversion (the primary bar, the limits field, the terminal), and a paper mat drawn as a 13px paper outline (10px under 720) around the black device. The specimen's dither is a 7% pattern, not a tint. The lightbox backdrop is the system's only translucency (74% ink); it is a modal scrim, not a surface tone. Nothing hovers.

**The Flat-Proof Rule.** If a surface needs a shadow to separate it, the rule or the inversion is missing. Fix the rule, not the shadow.

## Shapes

Square is the default: bars, tabs, plates, cards, the lightbox, the tree. The only radius is **7px**, on the device bezel and the physical tiles it stands for; a second radius is a defect. Borders are 1px ink for grouping, 2px for section heads, the bar and the lightbox. No pills, no chips, no one-sided accent bars, no cut corners. The footer mark is clipped by its rule rather than rounded.

## Components

### Primary bar
The one inverted bar a section may have. The default bar is a 62px black rectangle with a 2px ink border, a 15px Silkscreen label, an 11px Departure Mono meta line, and a 20px authored download arrow. The hero variant stacks the meta under the label and rises to 66px; the install variant keeps one row. On hover it flips to paper with ink type — instantly, no fade. The meta is Ink Copy on ink and slate on paper.

The hero may also carry an outlined secondary bar beneath the primary: paper ground, the same 2px ink frame, a 12px Silkscreen label and an 11px meta, with the authored store icon. It is a pointer to the Storefront route, never a second download, and it inverts only on hover.

### Device plate
A 420px black bezel with an 11px inset, a 7px radius and a 13px paper outline; under 720px it becomes 360px with a 10px outline. The screen is a real 600 × 800 capture, never a mockup. Five square tabs under it (I–V) put a Departure Mono numeral over a Silkscreen name and select Home, Works, Filters, Details and Updates; the strip is 448px at most (380px under 720), the selected tab inverts, and the screen performs a 460ms stepped e-ink refresh — black, paper, black, paper, image, with the image swapped at 190ms. Reduced motion skips the flash. A caption names the plate and states that it came from the emulator.

### Storefront guide
The recommended install route. A 4/7 route head pairs **Through Storefront.** with its copy and a separate Storefront note; the guide itself is a 6/5 spread with a nine-row vertical tablist — 11px numerals, 14px Silkscreen titles, 12px mono notes, the selected row inverted — beside a 448px device stage. The stage repaints through the same 460ms e-ink flash as the device plate (image at 190ms); choosing a step brings the stage into view under 980px. Below it, a Frame 01 / 09 caption and a 44px control row (previous, next, **Play the path**, which advances every 2.6s and stops at the end, offscreen, on a hidden tab, or when stopped). Reduced motion skips the flash.

### Plate sheet
Eight 600 × 800 captures reduced to black, one mid-grey and paper, shown in a contact sheet with plate numerals: four columns, three at 1120px, two at 980px, one at 720px. The grid is a record, not cards: a 1px frame, no radius, no shadow, no caption box. Hover or focus adds a 3px ink outline and an Inspect stamp. Tap opens a crisp original in a native `<dialog>`: a 2px ink frame, a black title bar, a well stage, a paper Close button, and a caption.

### Work card specimen
A real AO3 card rebuilt in HTML: a 94px marks column holding a 2 × 2 grid of 44px marks with 2px gaps, a bold Literata title with a byline that shares the line when it fits, a 14.5px fandom line, a single folded tag row that opens in place, a three-line summary at 15.5px/60ch, and an 11px mono stats line. The T is typographic; the warning, category and completion marks are authored SVG at 22px and 2.2px stroke. The whole card is labelled **SPECIMEN · SYNTHETIC WORK · NOT ON AO3**; it is a demonstration, not a live record.

### ASCII field
A canvas of 120 real fandom names from the shipped index, 10px Departure Mono, at 12% ink with a brighter 220px refresh band at 55% sweeping diagonally at 50px/s under a 32ms frame cap. The band loops continuously — one band width of lead-in, no off-screen pause — and starts part-way through so it is visible at load. It is a background plate: never behind body copy, cleared by a vertical elliptical alpha mask that fades before the copy columns and at the foot, paused offscreen and when the tab is hidden, static under `prefers-reduced-motion`. The base rows and the bright rows are painted once to offscreen layers and blitted per frame. The HTML is not read from AO3; the names ship in `assets/js/fandoms.js`.

### Terminal and tree
The quiet check is a black panel with a white mono record, a `#5a5a5a` rule under the title bar, a 10.5px pre, and a visible **SIMULATED TICK** label plus a sample-work caption. The install tree is a paper panel inside a 1px frame with a `#d4d4d4` inset around a well path block and an 11px copy control; the path is always lowercase and set in mono, even inside a Silkscreen heading.

### WIP stamp
An 11px bordered mono stamp inside a limits heading. It marks a planned capability, not a shipped one, and sits at the label floor.

### Navigation
The utility bar is a 1px-ruled strip of 11px Departure Mono at 0.075em, with the page nav centred. Its links carry a persistent 1px underline 4px off the baseline and invert to ink-on-paper on hover, so they read as controls rather than text. The issue index is a leader list of 11px records with a 9px authored arrow, not chips. The footer repeats the wordmark as a stamp and keeps the document's end line.

## Do's and Don'ts

### Do:
- **Do** keep the base palette to ink, paper, screen, well, graphite and slate; on the inverted field use Ink Copy and Ink Rule. Make any new mid-tone with `assets/dither.svg`.
- **Do** show the device as a real capture and say so in the caption. If a screen changes, recapture; do not draw one.
- **Do** give each section at most one inverted bar and let the limits section be the one large inversion.
- **Do** label synthetic demonstrations — the sample work card and the quiet-check tick — in visible text.
- **Do** use 1px rules for grouping and 2px only for section heads, the bar and the lightbox; keep the 7px tile radius for the device alone.
- **Do** use the authored 24px SVG sprite in one 1.8px stroke (2.2px for the AO3 marks, 20px for the bar arrow, 12–9px inline); every arrow is drawn, never typed.
- **Do** present Storefront as an optional community route and keep the zip install complete on its own.
- **Do** stop the ASCII sweep and the refresh under reduced motion, and keep the page readable without JavaScript.

### Don't:
- **Don't** introduce hue, tinted surfaces, gradient inks, gradient text, glass, glows, or a second accent. The dither is a pattern, not a gradient; the ASCII field's edge is an alpha mask, not a painted fade.
- **Don't** add shadows, offset block shadows, rounded buttons, pills, chips, or one-sided accent bars.
- **Don't** use a kicker or eyebrow above a heading; the heading and the rule carry it.
- **Don't** build the feature section as equal icon cards, a hero-metric row, or a centred headline stack.
- **Don't** use a system display face, an icon font, emoji, or a Unicode glyph as an icon. The tag row's +/− is a text control; every arrow is authored SVG.
- **Don't** put the ASCII field behind paragraph text or let it run without pausing.
- **Don't** set functional text below 11px. The 9.5px mobile rule list is the current exception to repair, not a licence to go smaller.
- **Don't** use graphite or slate on ink; both fail contrast. Use Ink Copy and Ink Rule.
- **Don't** add analytics, third-party fonts, a newsletter, a cookie banner, or a live AO3 request. The page is static and anonymous.
