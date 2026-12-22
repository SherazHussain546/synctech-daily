# SYNC Daily

Daily blog for **SYNC TECH Solutions** (Dublin, Ireland) — https://www.synctech.ie

> High-Impact Technology Solutions That Respect Your Budget.
> Elite Tech Solutions. Accessible Price.

One practical post a day on websites, AI automation, payments/FinTech,
e-commerce, SEO and cybersecurity for businesses in Dublin and across Ireland.

## Structure

- `index.html` — homepage with highlights
- `blog/index.html` — blog index
- `blog/YYYY-MM-DD-slug.html` — one file per post
- `sitemap.xml`, `feed.xml`, `robots.txt` — SEO/feed plumbing

Static HTML, responsive, dark/light toggle. Canonical base:
`https://sherazhussain546.github.io/synctech-daily/`

Note: GitHub Pages on a private repository requires a paid plan that
supports private Pages, or making the repository public.

## Theme — one shared CSS file

Every page uses the same theme: `assets/theme.css` (teal-green sampled
from the real SYNC TECH logo) plus `assets/theme.js` for the dark/light
toggle. Do not copy styles inline into pages.

- Root pages: `<link rel="stylesheet" href="assets/theme.css">`
- Pages in a folder (`blog/`, `crm/`, `work/`):
  `<link rel="stylesheet" href="../assets/theme.css">`
  and `<script src="../assets/theme.js"></script>`

To change the look of the whole site, edit `assets/theme.css` only.

## Adding a future blog post

1. Create a new HTML file: `blog/YYYY-MM-DD-your-slug.html`
   (copy an existing post's head/header/footer as the starting point).
2. Link the shared theme in its `<head>`:
   `<link rel="stylesheet" href="../assets/theme.css">`
   `<script src="../assets/theme.js"></script>`
   Use the existing classes (`wrap`, `nav`, `logo`, `article`, `eyebrow`,
   `date`, `lead`, `card`, `grid`, `btn`, `tag`, `muted`) — no inline styles.
3. Connect it from `blog/index.html` (add a card linking to the post),
   add a highlight card on the homepage `index.html` if it should feature,
   and add the URL to `sitemap.xml` and `feed.xml`.
4. Keep the copy human and plain, link to synctech.ie and relevant demos,
   and check it on a phone width before publishing.
