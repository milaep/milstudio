# Mil Studio

Personal website for Milaep (football editor & creator).

## Files
- `index.html` - page structure and SEO/share tags
- `privacy.html`, `terms.html` - legal pages, linked as `/privacy` and `/terms` (GitHub Pages serves them without `.html`)
- `scripts/serve.py` - local preview that behaves like GitHub Pages (`python scripts/serve.py`, then open http://localhost:5517/)
- `style.css` - design tokens (top of file), layout, animations
- `DESIGN.md` - the design system: colours, type, spacing, shadows, components and rules. The tokens at the top of `style.css` use the same names
- `config.js` - **everything you will edit**: name, bio, links, gallery videos, Favorite team slides, stats
- `icons.js` - brand icons
- `script.js` - page logic (rarely needs editing)
- `scripts/tiktok.mjs` - helper for the future live stats (`node scripts/tiktok.mjs auth`, then `sync`)
- `404.html` - the "page not found" page GitHub Pages serves automatically
- `robots.txt`, `sitemap.xml` - search engine files (they contain the live URL, see below)
- `Images/` - your images (e.g. `real-madrid.webp`)

## Common edits
- **Add a gallery video:** in `config.js`, add `{url:"https://www.tiktok.com/@m1l.aep/video/123...", thumb:"Images/name.jpg"}` to `projects`. Take a portrait screenshot of the video (3:4 or 9:16), save it in `Images/`, and point `thumb` at it. Without `thumb` the card shows a gradient placeholder.
- **Gallery scrolling:** drag it with the mouse, use the ‹ › buttons, swipe on mobile, or focus it and use the arrow keys.
- **Favorite team slides:** put an image in `Images/`, then set `image:"Images/file.jpg"` in the `team` list.
- **Hero, resources and closing:** `headline`, `resourcesIntro`, `resources`, `closing`, `socials` and `email` in `config.js`. Each resource becomes a card; give it `featured:true` for a large card, a `cta` for its button text and an optional `tag` (e.g. "Free").
- **Theme:** the site is dark only. Colors are the variables at the top of `style.css`.
- **Header (Dynamic Island):** a floating pill that shrinks into a compact pill after you scroll 120px (`COMPACT_AT` in `script.js`). A cyan pill slides to the section you are reading; on mobile the island grows downward into the menu. Pill sizes and the spring easing (`--spring`) are in the `DYNAMIC ISLAND HEADER` block of `style.css`.
- **Colors / pitch background:** `style.css` starts with the palette: near-black canvas, charcoal cards, Floodlight Cyan accent (`--floodlight-cyan`, hover `--floodlight-cyan-bright`). The variable names match `DESIGN.md`, which explains where each one is used. The background is a CSS-drawn pitch (SVG in the `.bg` block of every page); the old circles version is kept as a comment above those rules.
- **Stats:** charts built from TikTok Studio exports with `scripts/tiktok-export.mjs` (see below).
- **Legal pages:** edit the text in `privacy.html` and `terms.html`. Keep the “Last updated” date current, and replace the contact email if it ever changes.

## Publishing updates

GitHub Pages rebuilds automatically about a minute after anything lands on `main`:

```powershell
git add -A
git commit -m "Describe the change"
git push
```

Then reload `https://milaep.my.id/` (use a hard refresh, Ctrl+F5, if the old version is cached). If a change does not appear, check the **Actions** tab for a red build.

## Statistics

The Statistics column shows two TikTok charts, **Views** and **Followers**, with a Week / Month / Year switch. Each card has a big number (followers now; views added up, or daily viewers averaged, over the chosen range) and the change against the range before it.

`config.js` keeps only the `updated` label, the `profile` link and one Followers fallback tile that shows while there is no chart data:

```js
stats:{
 updated:"Nov 2026",                       // label under the charts; "" hides it
 profile:"https://tiktok.com/@m1l.aep",    // "View profile" link; "" hides the link
 items:[{icon:"followers",label:"Followers",value:349881}]
},
```

### Updating the charts

The charts come from your TikTok Studio exports, not from typing:

1. On tiktok.com/tiktokstudio, open **Analytics** and download **Followers**, plus **Overview** (video views) or **Viewers**. Pick the longest date range and click **Download data**.
2. Put the downloaded `.zip` files in the `stats/` folder, replacing the old ones.
3. Run `node scripts/tiktok-export.mjs`. It writes `stats/history.js` and prints your latest follower count.
4. Copy that count into the Followers `value` in `config.js`, so the tile and the chart agree.

With an Overview export the first chart shows video views; with only a Viewers export it shows daily viewers instead. The charts stay hidden until `stats/history.js` has data. The raw zips are git-ignored because they also hold audience gender and country data; only `stats/history.js` gets published.

No TikTok API is involved, so there are no tokens, no server, and no scheduled job. If you ever want the numbers filled automatically, `scripts/tiktok.mjs` is kept as an optional starting point: it can read the official Display API, but that needs an approved TikTok developer app and a server-side place to store the token.

## Deploy to GitHub Pages

The site is plain static files with relative paths, so it works from a repo root or a subfolder.

1. Create a **public** repo on GitHub (Pages on a private repo needs a paid plan). The site is already set up for `github.com/milaep/milstudio`.
2. Push this folder to it (`main` branch, files at the repo root, not inside a subfolder).
3. Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. Wait for the first build, then open `https://milaep.my.id/`.

`.nojekyll` is already included so GitHub serves the files as-is instead of running Jekyll.

Repo naming:
- `<user>.github.io` → site served at `https://<user>.github.io/`
- any other name → site served at `https://<user>.github.io/<repo>/`

### Custom domain: milaep.my.id

The site is served at `https://milaep.my.id/`. The old `https://milaep.github.io/milstudio/` address forwards there automatically.

DNS records at the domain provider:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `milaep.github.io` |

Then repo **Settings → Pages → Custom domain**: `milaep.my.id`, and tick **Enforce HTTPS** once the certificate is ready.

### If the domain ever changes

`https://milaep.my.id/` is written into these places; update all of them in one commit:

| File | What to change |
| --- | --- |
| `CNAME` | the domain (one line, nothing else) |
| `index.html` | `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, and the `url`/`image` in the JSON-LD block |
| `robots.txt` | the `Sitemap:` line |
| `sitemap.xml` | every `<loc>` |
| `404.html` | the `<base href="/">` tag, only if the site moves into a subfolder |

A wrong canonical tells Google the real page is somewhere else, so it is worth doing in the same commit as the rename.

After the first deploy:
- Check that the link preview works when you paste the URL into Discord or WhatsApp (that is what `og:image` is for).
- Re-check the follow buttons, resource cards and gallery on the live site.
- `404.html` is served for unknown URLs, but only once Pages is live — it will not appear on a local server.

Custom domain later: **Settings → Pages → Custom domain**, add the domain, then create the DNS records GitHub shows (`A`/`AAAA` for an apex domain, `CNAME` for `www`). Enable **Enforce HTTPS** once the certificate is issued, then update the four places in the table above.
