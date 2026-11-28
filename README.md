# KO3 — website

The static landing page for **KO3**, an unofficial Archive of Our Own client
for KOReader. One page, no build step, no analytics, no third-party requests at
runtime.

## Run it

From this folder:

```sh
python -m http.server 8080
```

Then open <http://localhost:8080/>.

Any static server works. Opening `index.html` directly from disk mostly works,
but the clipboard button needs a secure context (`localhost` or HTTPS).

## Deploy

Live at <https://hemil2005.github.io/ko3-site/>. Pushing to `main` publishes the
page with the workflow in `.github/workflows/pages.yml`, which uploads
`index.html` and `assets/` as the Pages artifact.

First-time setup for a new repository: create it, then **Settings → Pages →
Build and deployment → Source: GitHub Actions**.

The page uses relative asset paths, so it can also live at a domain root or in
a subdirectory. `og:image` is absolute and points at the Pages URL; update it if
the site moves to another domain.

## Files

```
index.html              the page
assets/css/site.css     the whole design system
assets/js/site.js       device plates, ASCII field, tag row, lightbox, copy
assets/js/fandoms.js   120 real fandom names for the field
assets/screens/         the eight crisp 600 × 800 emulator captures
assets/plates/          three-tone reductions of those captures
assets/fonts/           Silkscreen, Literata, Departure Mono (self-hosted)
assets/og.png           the social card
tools/og.html           the reproducible source of the social card
PRODUCT.md              product truth
DESIGN.md               the site's design system, written from the build
PROVENANCE.md           where every shipping raster came from
```

## Updating the release

Update these together when a new plugin version ships:

- `index.html`: the version in the masthead, hero CTA, install step and the
  `Download` labels.
- The release filename and size in the install step.
- `README.md` if the folder layout changes.

The screenshots are from the plugin's `screenshots/` folder. To refresh them,
copy the new 600 × 800 captures into `assets/screens/` and re-run the three-tone
conversion described in `PROVENANCE.md`.

## Licence and credits

- The site and the plugin are AGPL-3.0. See `LICENSE`.
- Silkscreen, Literata and Departure Mono are under the SIL Open Font License
  1.1; see `assets/fonts/`.
- AO3's name, logo and required-tag symbols belong to the OTW. KO3 is
  unofficial and is not affiliated with or endorsed by the OTW.
- The fandom names in the ASCII field are real names from the plugin's shipped
  index, a snapshot of AO3's public fandom listing.
