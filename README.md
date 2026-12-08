# Mil Studio

Personal website for Milaep (football editor & creator).

## Files
- `index.html` - page structure and SEO/share tags
- `privacy.html`, `terms.html` - legal pages, linked as `/privacy` and `/terms` (GitHub Pages serves them without `.html`)
- `scripts/tiktok-apify.mjs`, `scripts/tiktok.mjs`, `scripts/history-file.mjs`, `.github/workflows/tiktok-stats.yml` - the daily automatic statistics (see "Automatic statistics")
- `scripts/serve.py` - local preview that behaves like GitHub Pages (`python scripts/serve.py`, then open http://localhost:5517/)
- `style.css` - design tokens (top of file), layout, animations
- `DESIGN.md` - the design system: colours, type, spacing, shadows, components and rules. The tokens at the top of `style.css` use the same names
- `config.js` - **everything you will edit**: name, bio, links, gallery videos, Favorite team slides, stats
- `icons.js` - brand icons
- `script.js` - page logic (rarely needs editing)
- `404.html` - the "page not found" page GitHub Pages serves automatically
- `robots.txt`, `sitemap.xml` - search engine files (they contain the live URL, see below)
- `Images/` - your images (e.g. `real-madrid.webp`)

## Common edits
- **Add a gallery video:** in `config.js`, add `{url:"https://www.tiktok.com/@m1l.aep/video/123...", thumb:"Images/name.jpg"}` to `projects`. Take a portrait screenshot of the video (3:4 or 9:16), save it in `Images/`, and point `thumb` at it. Without `thumb` the card shows a gradient placeholder.
- **Gallery scrolling:** drag it with the mouse, use the ‹ › buttons, swipe on mobile, or focus it and use the arrow keys.
- **Favorite team slides:** put an image in `Images/`, then set `image:"Images/file.jpg"` in the `team` list.
- **Hero, resources and closing:** `headline`, `resourcesIntro`, `resources`, `closing`, `socials` and `email` in `config.js`. Each resource becomes a card; give it `featured:true` for a large card, a `cta` for its button text and an optional `tag` (e.g. "Free").
- **Theme:** the site is dark only. Colors are the variables at the top of `style.css`.
- **Header (Dynamic Island):** a floating pill that shrinks into a compact pill after you scroll 120px (`COMPACT_AT` in `script.js`). A raised grey pill slides to the section you are reading; on mobile the island grows downward into the menu. Pill sizes and the spring easing (`--spring`) are in the `DYNAMIC ISLAND HEADER` block of `style.css`.
- **Colors / background:** `style.css` starts with the palette: near-black canvas, charcoal glass cards, Kit White actions (`--kit-white`, hover `--kit-white-bright`) and Kit Gold for key figures (`--kit-gold`). The variable names match `DESIGN.md`, which explains where each one is used. The background is a faded monochrome photo (`Images/bg2.webp`, made from `Images/bg2.jpg`) with a dim looping snow video (`Overlays/snow-web.mp4`) on top, in the `.bg` block of every page.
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
 updated:"Nov 2026",                       // fallback label; stats/history.js sets it to the newest day
 profile:"https://tiktok.com/@m1l.aep",    // "View profile" link; "" hides the link
 items:[{icon:"followers",label:"Followers",value:349881}]
},
```

### Updating the charts by hand (exports)

The full history comes from your TikTok Studio exports. Re-running this never removes the days the automatic sync added:

1. On tiktok.com/tiktokstudio, open **Analytics** and download **Followers**, plus **Overview** (video views) or **Viewers**. Pick the longest date range and click **Download data**.
2. Put the downloaded `.zip` files in the `stats/` folder, replacing the old ones.
3. Run `node scripts/tiktok-export.mjs`. It merges the days into `stats/history.js` and prints your latest follower count.

With an Overview export the first chart shows video views; with only a Viewers export it shows daily viewers instead. The charts stay hidden until `stats/history.js` has data. The raw zips are git-ignored because they also hold audience gender and country data; only `stats/history.js` gets published.

### Automatic statistics (daily)

`.github/workflows/tiktok-stats.yml` runs every night at 23:30 Jakarta time. It reads your follower count and video views, adds the day to `stats/history.js`, commits it and republishes the site. It has two sources: **Apify** (quick to set up, small monthly cost) and **TikTok's official API** (free, but the app needs TikTok's review). When the `APIFY_TOKEN` secret exists it uses Apify; otherwise the official API. Until either is set up, each run just notes that the secrets are missing and stops.

#### Apify setup

`scripts/tiktok-apify.mjs` runs the [TikTok Profile Scraper](https://apify.com/clockworks/tiktok-profile-scraper) Actor on your public profile (the `@name` in `stats.profile` in `config.js`).

1. Sign up at https://apify.com and copy your API token (Apify Console → Settings → API & Integrations).
2. Add it as a repository secret named `APIFY_TOKEN` (`gh secret set APIFY_TOKEN`, which asks for the value).
3. Run it once from the Actions tab (TikTok stats → Run workflow) or with `gh workflow run tiktok-stats.yml`. Daily views start the day after the first run.

What it records:
- **Followers:** that day's count, rounded by TikTok to the nearest hundred.
- **Views:** the views your newest 40 videos gained since the night before, plus all views of videos posted since then. Views on older videos are not counted, so this is lower than TikTok Studio's figure. Each video's count is kept in `stats/tiktok-videos.json` (public numbers only) for the next night.
- **Cost:** every video read is one paid result, about $1.70 per 1,000, so 40 videos a night is roughly $2 a month, inside Apify's free $5 monthly credit. To read more or fewer videos, add a repository variable `APIFY_VIDEOS` (Settings → Secrets and variables → Actions → Variables). Above about 90 a night you go past the free credit.

To test on your computer: `$env:APIFY_TOKEN = "your token"; node scripts/tiktok-apify.mjs`

#### Official API

What it records:
- **Followers:** the exact count for that day.
- **Views:** TikTok's API only gives each video's lifetime views, so a day's views are today's total minus yesterday's. The first day only records the total; daily views start the day after. A missed day leaves a gap instead of a wrong number. This total covers public videos only, so it can differ a little from TikTok Studio's figure.

#### Official API setup

1. **Create a TikTok developer app** at https://developers.tiktok.com (Manage apps → Connect an app).
   - Add the **Login Kit** product and the scopes `user.info.basic`, `user.info.stats` and `video.list`.
   - Redirect URI: `https://milaep.my.id/`
   - Website, Terms and Privacy URLs: `https://milaep.my.id/`, `https://milaep.my.id/terms`, `https://milaep.my.id/privacy`
   - Submit it for review. While you wait, you can try it in **Sandbox** mode by adding your own TikTok account as a target user.
2. **Sign in once on your computer** (PowerShell, in this folder), using the Client key and Client secret from the app page:
   ```powershell
   $env:TIKTOK_CLIENT_KEY = "your client key"
   $env:TIKTOK_CLIENT_SECRET = "your client secret"
   $env:TIKTOK_REDIRECT_URI = "https://milaep.my.id/"
   node scripts/tiktok.mjs auth
   ```
   Open the link it prints, approve with your TikTok account, then paste the address TikTok sends you back to (it starts with `https://milaep.my.id/?code=`). It prints a refresh token and also saves it to `data/.tiktok-token.json`, which is git-ignored.
3. **Make a GitHub token that can update secrets.** TikTok replaces the refresh token every time it is used, so the workflow has to save the new one each night. GitHub → Settings → Developer settings → Fine-grained tokens → Generate new token: repository access **Only `milaep/milstudio`**, permission **Secrets: Read and write**, nothing else. Pick the longest expiry you are comfortable with and note the date.
4. **Add four repository secrets** (repo → Settings → Secrets and variables → Actions, or with `gh secret set NAME`, which asks for the value):

   | Secret | Value |
   | --- | --- |
   | `TIKTOK_CLIENT_KEY` | the app's Client key |
   | `TIKTOK_CLIENT_SECRET` | the app's Client secret |
   | `TIKTOK_REFRESH_TOKEN` | the refresh token from step 2 |
   | `SECRETS_PAT` | the GitHub token from step 3 |

5. **Run it once** from the Actions tab (TikTok stats → Run workflow) or with `gh workflow run tiktok-stats.yml`, and check that a "Update TikTok stats" commit appears.

If a run fails with `invalid_grant`, the refresh token has stopped working (for example after the GitHub token from step 3 expired, or after a long break). Repeat step 2 and update the `TIKTOK_REFRESH_TOKEN` secret.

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
