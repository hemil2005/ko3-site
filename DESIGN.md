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
typography:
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
  title:
    fontFamily: "Silkscreen, Courier New, monospace"
    fontSize: "clamp(18px, 1.85vw, 26px)"
    fontWeight: 700
    lineHeight: 1.16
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
    padding: "9px 18px"
    height: "66px"
  bar-primary-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "9px 18px"
    height: "66px"
  plate-tab:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "7px 2px"
    height: "46px"
  plate-tab-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
    padding: "7px 2px"
    height: "46px"
  tagbox:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "8px 10px"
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

This is the web front page of a catalogue for a device: ink on paper, set in a pixel display face, with a real 600 × 800 e-reader as the centre plate. The catalogue voice is inherited from KO3's native design system, not invented for the web. It is a Persuade surface, so the first viewport must carry the offer and the download; but the page earns attention through specificity — real screens, a real index, a real trade-off — rather than through landing-page furniture.

The material is deliberately narrow: black, paper white, two greys, one 7px tile radius, and dither where a tint would normally go. Depth comes from rules, inversion and a paper mat, never from shadows. The screen is shown working: a real emulator capture whose plates change with an e-ink full-refresh flicker. Behind it, the shipped fandom index runs as an ASCII field, dim and alive, pausing when it leaves the viewport or when motion is reduced.

The page refuses the AI-landing-page defaults the category reaches for: the split hero with a badge row, the equal-card feature grid, the hero metric, the gradient, the glass panel, the centred headline. Content is set like a printed record: masthead, dateline, plate numbers, leaders, a specimen, a colophon.

**Key Characteristics:**
- Pure monochrome: ink, paper, and greys made by dithering.
- A working device plate at the centre, not a product illustration.
- Editorial rhythm: masthead, sections as records, a plate sheet, a terminal, a colophon.
- Pixel display, reading serif, data mono — each with one job.
- Motion only where e-ink explains it: a refresh flicker and an ASCII sweep.

## Colors

The palette is a press proof: no hue, no tint, no tinted neutral.

### Primary
- **Press Black** (`#000000`): type, rules, the primary bar, the device bezel, the inverted limits field. The only ink.
- **Paper White** (`#ffffff`): the page ground and the inside of every plate.

### Neutral
- **Screen Wash** (`#fafafa`): the specimen section's quiet ground; deliberately just off paper.
- **Quiet Well** (`#f1f1f1`): inset code blocks, the quiet-check band, and the lightbox stage.
- **Graphite Rule** (`#3d3d3d`): secondary body copy, bylines, record labels.
- **Slate Caption** (`#626262`): captions, provenance, muted metadata. Still 5.4:1 on the well.

### Named Rules
**The Ink-and-Paper Rule.** No hue, ever. States, selection, focus, and the ASCII field are all monochrome. A colour would be the one thing the device cannot show.

**The Dither Rule.** Mid-tones are made with the 4px chequer in `assets/dither.svg`, never with a tinted grey, a gradient, or a translucent wash. It appears as the divider band, the specimen's ground, and in the greys of the dithered plates.

## Typography

**Display Font:** Silkscreen (with Courier New)
**Body Font:** Literata (with Georgia)
**Label / Mono Font:** Departure Mono (with Courier New)

**Character:** Silkscreen gives the headings the hard, snapped edge of an e-ink UI; Literata is the reading voice, a serif designed for screens; Departure Mono carries the record — paths, numbers, captions, ASCII. The pairing is a catalogue, not a terminal: the mono never sets a paragraph.

### Hierarchy
- **Display** (700, `clamp(40px, 7vw, 96px)`, 0.94): the front-page headline only. Upper case, two lines on desktop.
- **Headline** (700, `clamp(34px, 4.4vw, 62px)`, 1.02): section titles. Upper case, set tight, allowed to break into two or three lines.
- **Title** (700, `clamp(18px, 1.85vw, 26px)`, 1.16): feature entries and plate tabs at their largest; the sample work title uses the body face at 700.
- **Body** (400, 17–22px, 1.5–1.65): Literata, 66ch maximum. The hero lead is 19–22px; the entry copy 17px.
- **Label** (400, 11–12px, 0.05em tracking, upper case): Departure Mono for nav, datelines, specs, captions, tab labels, paths. Functional text never drops below 11px; body copy never below 12px; code and terminal contexts are exempt.

### Named Rules
**The Microtype Floor Rule.** A label may be 11px; a sentence may not. If it reads as prose, it is 12px or larger. Code and terminal output are the only exceptions.

**The One Display Voice Rule.** Silkscreen is the display face; it never appears in a paragraph. Literata is the body face; it never appears in a control label.

## Layout

A 1320px catalogue measure inside `clamp(20px, 4vw, 56px)` gutters, with a `22–44px` column gap and `68–132px` between sections. The hero is a three-column front page — 3/6/3 — with the headline spanning the full measure above it. Entries run 4/7/1 (name, record, plate reference). The card spread is 4/8; the quiet check and install are 6/5 and 7/5. The plates are a four-column contact sheet; the section heads are a 4/7 split above a 2px rule.

Breakpoints: 1120px (the issue column joins the hero as a two-up band), 980px (all split spreads stack; captions and tabs stay with their plate), 720px (single column, the CTA moves above the device, masthead nameplate stacks), 460px (terminal and tab labels reduce only their spacing, never below the 11px floor).

**The Vertical Rule.** Space above a heading is always larger than the space below it; the rule sits above the heading, the copy below. No section floats.

## Elevation & Depth

There are **no shadows**. Depth is carried by four devices: a 1px ink rule, a 2px major rule, full inversion (the primary bar, the limits field, the terminal), and a paper mat drawn as a 13px paper outline around the black device. The dithered ground behind the specimen is a flat plate, not a lift. Nothing hovers.

**The Flat-Proof Rule.** If a surface needs a shadow to separate it, the rule or the inversion is missing. Fix the rule, not the shadow.

## Shapes

Square is the default: bars, tabs, plates, cards, the lightbox, the tree. The only radius is **7px**, on the device bezel and the physical tiles it stands for; a second radius is a defect. Borders are 1px ink, with 2px reserved for section heads and the primary bar's edge. No pills, no chips, no one-sided accent bars, no cut corners.

## Components

### Primary bar
The one inverted bar a section may have. A black rectangle, paper Silkscreen label, a Departure Mono size line, and a 20px authored download arrow. On hover it flips to paper with a 2px ink border — instantly, no fade. The hero version stacks the size under the label; the install version keeps one row.

### Device plate
A 420px black bezel with an 11px inset, a 7px radius and a 13px paper outline. The screen is a real 600 × 800 capture, never a mockup. Five square tabs under it (I–V) select Home, Works, Filters, Details and Updates; the selected tab inverts and the screen performs a 460ms stepped e-ink refresh — black, white, black, white, image — with the image swapped mid-flash. A caption names the plate and states that it came from the emulator.

### Plate sheet
Eight 600 × 800 captures reduced to black, one mid-grey and paper, shown in a four-column contact sheet with plate numerals. The grid is a record, not cards: a 1px frame, no radius, no shadow, no caption box. Tap opens a crisp original in a native `<dialog>`; the dialog is a black title bar, a paper stage, and a Close button.

### Work card specimen
A real AO3 card rebuilt in HTML: a 2 × 2 marks grid (44px cells), a bold Literata title with a byline that shares the line when it fits, a fandom/ship line, a single folded tag row that opens in place, a three-line summary, and a mono stats line. The whole card is labelled **SPECIMEN · SYNTHETIC WORK · NOT ON AO3**; it is a demonstration, not a live record.

### ASCII field
A canvas of 120 real fandom names from the shipped index, 10px Departure Mono, at 9% ink with a brighter 138px refresh band sweeping diagonally. It is a background plate: never behind body copy, masked at the edges, paused offscreen, static under `prefers-reduced-motion`. The HTML is not read from AO3; the names ship in `assets/js/fandoms.js`.

### Terminal and tree
The quiet check is a black panel with a white mono frame-drawn record, a status bar, and a visible **SIMULATED TICK** label plus a sample-work caption. The install tree is a paper panel inside a 1px frame with a copy control; the path is always lowercase and set in mono, even inside a Silkscreen heading.

### Navigation
The utility bar is a 1px-ruled strip of 11px Departure Mono, letter-spaced, with the page nav centred. The issue index is a leader list of records, not chips. The footer repeats the wordmark as a stamp and keeps the document's end line.

## Do's and Don'ts

### Do:
- **Do** keep the palette to ink, paper, the two neutrals and the two greys; make any new mid-tone with `assets/dither.svg`.
- **Do** show the device as a real capture and say so in the caption. If a screen changes, recapture; do not draw one.
- **Do** give each section at most one inverted bar and let the limits section be the one large inversion.
- **Do** label synthetic demonstrations — the sample work card and the quiet-check tick — in visible text.
- **Do** use 1px rules for grouping and 2px only for section heads; keep the 7px tile radius for the device alone.
- **Do** stop the ASCII sweep and the refresh under reduced motion, and keep the page readable without JavaScript.

### Don't:
- **Don't** introduce hue, tinted surfaces, gradient inks, gradient text, glass, glows, or a second accent. The dither is a pattern, not a gradient; the ASCII field's edge is an alpha mask, not a painted fade.
- **Don't** add shadows, offset block shadows, rounded buttons, pills, chips, or one-sided accent bars.
- **Don't** use a kicker or eyebrow above a heading; the heading and the rule carry it.
- **Don't** build the feature section as equal icon cards, a hero-metric row, or a centred headline stack.
- **Don't** use a system display face, an icon font, emoji, or a Unicode glyph as an icon. Icons are authored SVG in one 1.8px stroke (2.2px for the AO3 marks); the tag-row plus and the typographic arrows are text, not the icon system.
- **Don't** put the ASCII field behind paragraph text or let it run without pausing.
- **Don't** add analytics, third-party fonts, a newsletter, a cookie banner, or a live AO3 request. The page is static and anonymous.
