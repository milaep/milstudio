---
name: Mil Studio
description: A dark, cyan-lit home base for Milaep's football edits, stats and free editing resources.
colors:
  floodlight-cyan: "#0EA5E9"
  floodlight-cyan-bright: "#38BDF8"
  teal-spark: "#22D3EE"
  obsidian-canvas: "#050507"
  obsidian-canvas-low: "#08090A"
  charcoal-glass: "rgba(16,18,22,.78)"
  charcoal-solid: "#14171C"
  deep-tint: "#0B3A55"
  hairline-border: "rgba(255,255,255,.08)"
  glass-border: "rgba(255,255,255,.12)"
  divider-line: "#1A1D24"
  pitch-line: "rgba(148,163,184,.13)"
  pure-white: "#FFFFFF"
  cool-gray: "#94A3B8"
  lifted-slate: "#748197"
  button-ink: "#04121C"
  graphite-scrollbar: "#2A3038"
  graphite-scrollbar-hover: "#3A4350"
  field-border: "#64748B"
  field-border-hover: "#748197"
  error-red: "#F87171"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "clamp(3rem, 8.5vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "clamp(2rem, 4.5vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.005em"
  title-lg:
    fontFamily: "Barlow Condensed, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.1
  figure:
    fontFamily: "Barlow Condensed, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "tnum"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.15
  figure-sm:
    fontFamily: "Barlow Condensed, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "tnum"
  lead:
    fontFamily: "Barlow, Segoe UI, system-ui, -apple-system, Helvetica, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Barlow, Segoe UI, system-ui, -apple-system, Helvetica, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  ui:
    fontFamily: "Barlow, Segoe UI, system-ui, -apple-system, Helvetica, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.2
  small:
    fontFamily: "Barlow, Segoe UI, system-ui, -apple-system, Helvetica, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
  meta:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Mono, SF Mono, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.35
rounded:
  field: "12px"
  button: "14px"
  tile: "18px"
  card: "24px"
  pill: "999px"
  round: "50%"
spacing:
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "20px"
  xl: "28px"
  section: "54px"
components:
  button-primary:
    backgroundColor: "{colors.floodlight-cyan}"
    textColor: "{colors.button-ink}"
    rounded: "{rounded.button}"
    padding: "11px 20px"
    typography: "{typography.title}"
  button-primary-hover:
    backgroundColor: "{colors.floodlight-cyan-bright}"
    textColor: "{colors.button-ink}"
  button-secondary:
    backgroundColor: "rgba(255,255,255,.04)"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.button}"
    padding: "11px 20px"
  button-secondary-hover:
    backgroundColor: "rgba(255,255,255,.07)"
  card:
    backgroundColor: "{colors.charcoal-glass}"
    rounded: "{rounded.card}"
    padding: "26px"
  stat-tile:
    backgroundColor: "{colors.charcoal-glass}"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.tile}"
    padding: "16px 18px 18px"
  input:
    backgroundColor: "rgba(255,255,255,.03)"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.field}"
    padding: "12px 14px"
    typography: "{typography.body}"
  nav-island:
    backgroundColor: "rgba(10,12,15,.82)"
    textColor: "{colors.cool-gray}"
    rounded: "{rounded.pill}"
    height: "56px"
    width: "min(820px, 100% - 32px)"
  nav-island-compact:
    height: "48px"
    width: "min(500px, 100% - 32px)"
  nav-link-active:
    backgroundColor: "{colors.floodlight-cyan}"
    textColor: "{colors.button-ink}"
    rounded: "{rounded.pill}"
    padding: "8px 15px"
  gallery-card:
    backgroundColor: "{colors.charcoal-glass}"
    rounded: "{rounded.tile}"
    width: "clamp(150px, 42vw, 224px)"
---

# Design System: Mil Studio

## Overview

**Creative North Star: "The Editor's Night Studio"**

Mil Studio looks like a late-night editing suite. The room is near black, the panels are dark glass, and the only strong colour is the cyan glow of a screen, which marks where the work and the actions are. A faint football pitch is drawn into the background, the way a club scarf hangs on a studio wall. It shows who works here without competing with the edits.

The density is relaxed: one centred column up to 1100px wide, big rounded panels, and generous gaps between sections. Components are **sleek and confident**. They are dark see-through panels with crisp hairline borders and cyan only where you act. Depth comes from light, not from heavy drop shadows. Cyan glows sit behind the hero and the contact section, and primary buttons cast a soft cyan halo. Motion is short and springy: the header island resizes with a slight overshoot, cards lift on hover, and everything stops for people who prefer reduced motion.

The real content carries the look: the TikTok edit covers, the Real Madrid photos and the audience numbers. The interface frames them and stays out of the way.

**Key Characteristics:**
- Near-black canvas with one accent, Floodlight Cyan
- Dark glass panels with hairline borders instead of solid fills
- Light-based depth: cyan glows and halos, not grey drop shadows
- A faint pitch-line background that moves slightly with the mouse
- A floating Dynamic Island header that shrinks into a compact pill
- Springy, short motion that switches off with reduced-motion settings
- Dark mode only

## Colors

A near-black studio lit by a single cyan screen glow, with cool greys for everything that isn't an action.

### Primary
- **Floodlight Cyan** (`floodlight-cyan`): primary buttons, the active pill in the header, links, stat icons, the brand word "Studio", the "Milaep" heading fade, and form focus rings. It marks things you can act on and the one key word in a heading.
- **Floodlight Cyan, Bright** (`floodlight-cyan-bright`): hover state for primary buttons and accent links. It is only ever a response to the pointer, never a resting colour.

### Secondary
- **Teal Spark** (`teal-spark`): keyboard focus outlines, the second stop in accent gradients (avatar ring, gallery placeholders), and the small ambient orb. Use it only to vary the cyan, never as a separate brand colour.

### Neutral
- **Obsidian Canvas** (`obsidian-canvas` → `obsidian-canvas-low`): the page background, as a very slight diagonal gradient. Also the browser theme colour.
- **Charcoal Glass** (`charcoal-glass`): every card, tile, gallery card and panel. It is semi-transparent with a background blur, so the pitch lines and glows show faintly through.
- **Charcoal Solid** (`charcoal-solid`): opaque surfaces that sit over the page, such as the video preview dialog.
- **Deep Tint** (`deep-tint`): mixed in at 20% for the hero card's left-to-right tint, so the hero reads as the most lit panel.
- **Hairline Border** (`hairline-border`): the default 1px border on cards, tiles and gallery items.
- **Glass Border** (`glass-border`): the slightly stronger 1px border on things you can press or type into, such as secondary buttons, inputs, the icon dock and the header island.
- **Divider Line** (`divider-line`): solid 1px dividers, such as the footer rule.
- **Pitch Line** (`pitch-line`): the background pitch drawing and dot grid. Always faint.
- **Pure White** (`pure-white`): headings and primary text.
- **Cool Gray** (`cool-gray`): body copy, bios, inactive nav links, contact rows. It has 7:1 contrast on the cards.
- **Lifted Slate** (`lifted-slate`): micro labels, such as stat names, "Last updated" lines and the footer. It is a lightened slate chosen to keep about 5:1 contrast. The darker #475569 fails contrast here.
- **Button Ink** (`button-ink`): text and icons on cyan. Dark ink gets 6.8:1 on Floodlight Cyan, while white gets only 2.8:1.
- **Field Border** (`field-border` → `field-border-hover`): the outline of form fields. Controls need a visible edge (3.8:1 on the card), so fields never use the faint Glass Border.
- **Error Red** (`error-red`): only the border of a field the visitor has filled in wrongly. It is a state colour, never decoration.
- **Graphite Scrollbar** (`graphite-scrollbar` → `graphite-scrollbar-hover`): the page scrollbar thumb, so the browser's own chrome matches the studio.

### Named Rules
**The One Glow Rule.** Floodlight Cyan is the only saturated colour in the interface. Keep it to the actions, the active state and at most one highlighted word per heading. Photos and edit covers bring every other colour.

**The Ink-on-Cyan Rule.** Text on a cyan fill is always Button Ink, never white. White on cyan fails contrast.

## Typography

**Display Font:** Barlow Condensed 700 / 800, the lettering on a football shirt or a stadium scoreboard.
**Body Font:** Barlow 400 / 500 / 600, the same family's normal width, so headings and text share their shapes.
**Data Font:** JetBrains Mono 400, only for chart axes and dates.

All three load from Google Fonts (`display=swap`) with a preconnect, and only the weights listed here are requested.

**Character:** loud, narrow capitals for anything that should land like a headline on a match night, and a calm, open sans for reading. Mono is data, never decoration.

### Hierarchy
- **Display** (`display`): uppercase. The hero line and the closing line, plus the 404 title. Line height 0.9 because capitals have no descenders.
- **Headline** (`headline`): uppercase. Every section title ("Favorite team", "Statistics", "Gallery", "Resources & community") and the Privacy and Terms titles. One size for all of them, so the page reads as one system.
- **Title Large** (`title-lg`): featured resource cards and the slideshow caption (uppercase there).
- **Figure** (`figure`): stat numbers, tabular figures.
- **Title** (`title`): small card titles and legal sub-headings, normal case.
- **Figure Small** (`figure-sm`): counts inside a sentence (the follower count in the hero and closing), tabular figures.
- **Lead** (`lead`): the hero bio, the closing text and the 404 explanation, in Cool Gray.
- **Body** (`body`): descriptions, section intros and legal text. 16px floor; measure capped at 40–56ch.
- **UI** (`ui`): buttons and card links.
- **Small** (`small`): nav, captions, chart labels, the range switch, footer and secondary lines.
- **Meta** (`meta`): chart axes and dates, in Lifted Slate.

The creator name above the hero line is set in Barlow Condensed 700, 1.25rem, uppercase with 0.06em tracking, in Floodlight Cyan. It is part of the `h1`, not a separate label.

### Named Rules
**The Heavy Numbers Rule.** Real numbers (stats, counts) always use the heaviest weight (800) with tabular figures. They are proof, so they should look solid.

**The No Eyebrow Rule.** No small label sits above a heading. The heading carries its own weight; facts like the location live in a sentence (the hero's follower line).

## Layout

The site is a single centred column, `min(1100px, 100% - 32px)` wide, so it always keeps a 16px side gutter on phones. The legal pages narrow it to 820px for easier reading.

- **Header:** a floating pill, separate from the column, 12px from the top of the screen and sticky.
- **Hero:** a two-column card (1.2fr text, 0.8fr avatar, padded 44px × 48px). Below 860px it becomes one column, the avatar moves above the text and the padding drops to 30px × 24px.
- **Favorite team + Statistics:** two columns (1.1fr / 1fr, 28px gap). The slideshow stretches to match the height of the stats. Stats are a 2 × 2 grid with 12px gaps.
- **Gallery:** a strip that scrolls sideways and snaps card by card. Its edges fade out over 34px (24px on phones).
- **Contacts & resources:** centred icon row. The details list is a grid of cards at least 250px wide.
- **Contact:** two columns (1fr info / 1.4fr form), one column below 860px.
- **Rhythm:** sections sit 34–60px apart, getting more spacious further down the page. Gaps inside groups are 10–20px.
- **Breakpoints:** 860px is the main switch (header menu, single column). 420px tightens the stat tiles.

## Elevation & Depth

Depth comes from light and transparency. Panels are dark glass with a 10px background blur, so the faint pitch, dot grid and glows read through them as layers. Shadows split into two families. Dark ambient shadows lift things that float (the header island, gallery cards, dock icons). Cyan halos mark things you can act on (primary buttons, the active nav pill, hovered resource cards). Two large, soft cyan radial glows sit behind the hero and behind the contact section.

### Shadow Vocabulary
- **Island float** (`0 14px 38px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.05)`): the header island at rest. The inset line suggests a glass edge.
- **Gallery rest / lift** (`0 10px 26px rgba(0,0,0,.13)` → `0 26px 54px rgba(0,0,0,.28)`): gallery cards at rest and on hover.
- **Cyan halo** (`0 0 0 1px rgba(56,189,248,.25), 0 6px 20px rgba(14,165,233,.28)`): primary buttons at rest. On hover it strengthens to `.4` / `0 10px 30px rgba(14,165,233,.42)`.
- **Active pill glow** (`0 0 0 1px rgba(56,189,248,.35), 0 4px 16px rgba(14,165,233,.3)`): the sliding pill behind the current section in the header.
- **Focus ring** (`0 0 0 3px rgba(14,165,233,.18)`): inputs while typing.

### Named Rules
**The Light, Not Weight Rule.** An element feels raised because it glows or floats on a soft dark shadow, never because of a hard grey drop shadow. If something needs more emphasis, give it more cyan light, not a heavier shadow.

## Shapes

Everything is rounded and soft, and the radius grows with the size of the element: fields 12px, buttons 14px, tiles and gallery cards 18px, large cards 24px. Navigation and status bits are full pills, and the avatar and mobile menu button are circles. The mobile menu island uses 26–28px corners when it opens into a panel.

Gallery cards and dock icons are deliberately tilted (between -8° and 7°) at rest and straighten when hovered, like prints pinned to a studio wall. Panels use 1px hairline borders, never thicker.

## Components

### Buttons
Sleek and confident: a solid cyan action and a dark glass alternative.
- **Shape:** gently rounded (14px).
- **Primary:** Floodlight Cyan fill, Button Ink text, bold 0.9rem, padded 11px × 20px, with the cyan halo.
- **Hover / Focus:** lifts 2px and turns Floodlight Cyan Bright with a stronger halo. Pressing scales it to 97%. Keyboard focus shows a 2px Teal Spark outline 3px out.
- **Secondary:** 4% white glass fill, Glass Border, white text. On hover the fill rises to 7% and the border tints cyan.

### Cards / Containers
- **Corner Style:** 24px for large cards, 18px for stat tiles.
- **Background:** Charcoal Glass with a 10px background blur. The hero adds a Deep Tint wash from the left.
- **Shadow Strategy:** flat at rest. Resource cards lift 4px with a cyan glow on hover.
- **Border:** 1px Hairline Border.
- **Internal Padding:** 26px for content cards, 16–18px for tiles, 44–48px for the hero.

### Inputs / Fields
- **Label:** a visible label above every field (semi-bold 0.82rem, Cool Gray). Placeholders show an example, never the label.
- **Style:** 3% white fill, 1px Field Border, 12px corners, padded 12px × 14px, 16px text so phones don't zoom in. Placeholders are Cool Gray.
- **Hover / Focus:** hover lightens the border to Field Border Hover. Focus turns it Floodlight Cyan with a 3px soft cyan ring.
- **Error:** after the visitor has interacted, an invalid field's border turns Error Red and the browser's message explains the fix.
- **Hint:** a Lifted Slate line under the message field says that Send opens the visitor's email app.

### Navigation
- **Desktop:** a floating dark glass pill, 56px tall and up to 820px wide. "Mil" is white and "Studio" is cyan. Links are Cool Gray, semi-bold, 0.88rem, and turn white on hover. A cyan pill slides with a springy overshoot to the section being read, with Button Ink text.
- **Compact:** after 120px of scrolling, the island shrinks to 48px tall and up to 500px wide, "Studio" folds away, and the border picks up a faint cyan tint. Hovering expands it again.
- **Mobile:** brand plus a round two-line menu button that turns into an ✕. The island grows downward into a panel with 26px corners, and the links stack as full-width rows with the current one filled cyan.

### Slideshow
The Favorite team photos sit in a 24px-cornered frame that crossfades every 5 seconds. A round 28px glass pause/play button sits beside the slide dots at the top right. Autoplay waits while the slideshow is hovered or focused, stops for good once the visitor picks a slide or presses pause, and never starts under reduced motion. The active dot is a wider white pill.

### Skip Link
The first thing a keyboard user reaches on every page: a Floodlight Cyan "Skip to content" button with Button Ink text and the cyan halo. It slides in at the top left when focused and is hidden otherwise.

### Stat Tile
A small glass tile with an uppercase micro label at the top left, a thin cyan line icon at the top right, and the number in Stat Number style. The background has a faint cyan tint at the top-left corner. All numbers count up together the first time the section scrolls into view.

### Gallery Card
A 3:4 portrait edit cover in an 18px-cornered frame, tilted slightly at rest. On hover it lifts 10px, grows to 106%, straightens, and shows a white circular play badge at the top right. A dark gradient at the bottom carries a "by @m1l.aep" pill.

### Icon Dock
A row of square glass tiles (44–58px, corners 12–16px) with brand icons, alternately tilted. On hover a tile rises, grows, and fills with Floodlight Cyan.

### Browser Surfaces
The parts the browser draws are themed too: text selection is a 35% Floodlight Cyan wash with white text, the text caret is Floodlight Cyan, and scrollbars are a slim Graphite Scrollbar thumb (lighter Graphite Scrollbar Hover on hover) on the Obsidian Canvas track. Legal-page links are underlined in a half-strength cyan that turns solid on hover.

### Implementation
`style.css` declares every token above as a CSS custom property with the same name (`--floodlight-cyan`, `--rounded-card`, `--shadow-cyan-halo`, `--ease-spring`, and so on). Type roles are font shorthands (`--type-display`, `--type-title`, …). Change a value here first, then in the token block at the top of `style.css`.

## Do's and Don'ts

### Do:
- **Do** keep Floodlight Cyan for actions, the active state and at most one highlighted word per heading (The One Glow Rule).
- **Do** use Button Ink (#04121C) for any text on a cyan fill.
- **Do** build new panels from Charcoal Glass with a 1px Hairline Border and the radius that matches their size (12 / 14 / 18 / 24px).
- **Do** show depth with cyan glows or soft dark float shadows, as listed in the Shadow Vocabulary.
- **Do** use Lifted Slate (#748197) for the smallest labels so they keep about 5:1 contrast.
- **Do** give form fields a visible label and the Field Border, never the faint Glass Border.
- **Do** give anything that moves on its own a way to pause it.
- **Do** give every animation a reduced-motion fallback. The site already disables all animation and transitions under `prefers-reduced-motion`.
- **Do** let the real edit covers, the Real Madrid photos and the numbers supply the colour and energy.

### Don't:
- **Don't** add a light theme or light surfaces. The system is dark only.
- **Don't** put white text on Floodlight Cyan. It is only 2.8:1 contrast.
- **Don't** use the darker slate #475569 for text. It fails contrast on the near-black canvas.
- **Don't** bring back the old gold or Real Madrid navy accents as interface colours. The club identity lives in the photos and content, not in the palette.
- **Don't** add a cursor-following spotlight or a pulsing dot beside the brand name. Both were removed on purpose.
- **Don't** add a second saturated accent colour.
- **Don't** use text characters (✉ → ▶ ☰) as icons. Every icon is an inline SVG from `icons.js` or a drawn stroke chevron, in one consistent style.
- **Don't** use borders thicker than 1px or hard grey drop shadows.
