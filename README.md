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
`index.html` and `assets/` as the Pages artifact. `index.html` links its CSS and
JS with `?v=dev`; the workflow replaces that with the commit SHA, so a browser
cannot keep the previous stylesheet or script after a push.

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
assets/storefront/      nine three-tone Storefront install captures
assets/fonts/           Silkscreen, Literata, Departure Mono (self-hosted)
assets/og.png           the social card
tools/og.html           the reproducible source of the social card
tools/sync-release.py   rewrites the release name and size before a deploy
PRODUCT.md              product truth
DESIGN.md               the site's design system, written from the build
PROVENANCE.md           where every shipping raster came from
```

## Updating the release

`tools/sync-release.py` runs before every deploy. It reads the plugin's
`releases/latest/download/manifest.json`, then rewrites the version in the
masthead and both download bars, the zip filename and the size. The Pages
workflow runs it on every push and once a day, so a new stable plugin release
reaches the page without a site commit. `releases/latest` skips prereleases; a
failed fetch keeps the committed values, which therefore stay as the fallback.

To sync by hand, run `python3 tools/sync-release.py`.

The screenshots are still manual: copy the plugin's new 600 × 800 captures into
`assets/screens/` and re-run the three-tone conversion described in
`PROVENANCE.md`. The Storefront guide uses captures 81–89 from the plugin
repository, reduced into `assets/storefront/` the same way. The masthead
dateline is set from the visitor's clock; the static fallback reads "Today's
edition" so no stale date is ever served.

## Licence and credits

- The site and the plugin are AGPL-3.0. See `LICENSE`.
- Silkscreen, Literata and Departure Mono are under the SIL Open Font License
  1.1; see `assets/fonts/`.
- AO3's name, logo and required-tag symbols belong to the OTW. KO3 is
  unofficial and is not affiliated with or endorsed by the OTW.
- The fandom names in the ASCII field are real names from the plugin's shipped
  index, a snapshot of AO3's public fandom listing.
