---
name: Mil Studio
description: A dark, monochrome home base for Milaep's football edits, stats and free editing resources, in the colours of the home kit.
colors:
  kit-white: "#F2F2EE"
  kit-white-bright: "#FFFFFF"
  kit-gold: "#D4AF37"
  button-ink: "#0A0A0A"
  obsidian-canvas: "#0A0A0A"
  obsidian-canvas-low: "#070707"
  charcoal-glass: "rgba(20,20,20,.74)"
  charcoal-solid: "#141414"
  raised: "#1F1F1F"
  raised-hover: "#282828"
  hairline-border: "rgba(242,242,238,.08)"
  glass-border: "rgba(242,242,238,.12)"
  divider-line: "rgba(242,242,238,.08)"
  pure-white: "#F2F2EE"
  cool-gray: "#A3A3A0"
  lifted-slate: "#878782"
  field-border: "rgba(242,242,238,.16)"
  field-border-hover: "rgba(242,242,238,.28)"
  error-red: "#E5484D"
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
    backgroundColor: "{colors.kit-white}"
    textColor: "{colors.button-ink}"
    rounded: "{rounded.button}"
    padding: "11px 20px"
    typography: "{typography.title}"
  button-primary-hover:
    backgroundColor: "{colors.kit-white-bright}"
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
    backgroundColor: "rgba(10,10,10,.86)"
    textColor: "{colors.cool-gray}"
    rounded: "{rounded.pill}"
    height: "56px"
    width: "min(820px, 100% - 32px)"
  nav-island-compact:
    height: "48px"
    width: "min(500px, 100% - 32px)"
  nav-link-active:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.pure-white}"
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

Mil Studio looks like a late-night editing suite dressed in the home kit. The room is near black, the panels are dark glass, actions are solid white like the shirt, and a thread of gold picks out the numbers that matter. A faded monochrome stadium photo with light falling snow sits in the background, the way a club scarf hangs on a studio wall. They show who works here without competing with the edits.

The density is relaxed: one centred column up to 1100px wide, big rounded panels, and generous gaps between sections. Components are **sleek and confident**. They are dark see-through panels with crisp hairline borders and solid white only where you act. Depth comes from transparency and soft dark shadows, never coloured glows. Motion is short and springy: the header island resizes with a slight overshoot, cards lift on hover, and everything stops for people who prefer reduced motion.

The real content carries the look: the TikTok edit covers, the Real Madrid photos and the audience numbers. The interface frames them and stays out of the way.

**Key Characteristics:**
- Near-black canvas, white actions and a thread of kit gold on key figures
- Dark glass panels with hairline borders over a faded monochrome stadium photo
- Depth from soft dark shadows, never coloured glows
- A floating Dynamic Island header that shrinks into a compact pill
- Springy, short motion that switches off with reduced-motion settings
- Dark mode only

## Colors

Monochrome like the Real Madrid home shirt: a near-black room, white for everything you act on, and a thread of kit gold on the figures that matter. All neutrals are pure greys with no blue tint.

### Primary
- **Kit White** (`kit-white`): primary buttons and the skip link. It marks things you can act on.
- **Kit White, Bright** (`kit-white-bright`): hover state for primary buttons, links, chart lines and keyboard focus outlines.

### Secondary
- **Kit Gold** (`kit-gold`): the creator name above the hero line, the headline stat and the follower count. Like the gold trim on the shirt, it is a detail, never a fill or a button.

### Neutral
- **Obsidian Canvas** (`obsidian-canvas` → `obsidian-canvas-low`): the page background. Also the browser theme colour.
- **Background Photo** (`Images/bg2.webp`): a monochrome version of `Images/bg2.jpg`, faded to 60% under a dark wash so content stays readable.
- **Snow Overlay** (`Overlays/snow-web.mp4`, made from `Overlays/snow.mp4`): a looping silent snowfall video over the photo, screen-blended so only the flakes show, at 35% opacity (`--snow-opacity`). Hidden for visitors who prefer reduced motion.
- **Charcoal Glass** (`charcoal-glass`): every card, tile and panel. It is semi-transparent with a background blur, so the background photo shows faintly through.
- **Charcoal Solid** (`charcoal-solid`): opaque surfaces that sit over the page, such as the video preview dialog.
- **Raised** (`raised` → `raised-hover`): secondary buttons, the active nav pill, icon tiles and the scrollbar thumb.
- **Hairline Border** (`hairline-border`): the default 1px border on cards, tiles and gallery items.
- **Glass Border** (`glass-border`): the slightly stronger 1px border on things you can press or type into.
- **Divider Line** (`divider-line`): solid 1px dividers, such as the footer rule.
- **Pure White** (`pure-white`): headings and primary text. A soft off-white, matching Kit White.
- **Cool Gray** (`cool-gray`): body copy, bios, inactive nav links, contact rows.
- **Lifted Slate** (`lifted-slate`): micro labels, such as stat names, "Last updated" lines and the footer, at about 5:1 contrast.
- **Button Ink** (`button-ink`): text and icons on a Kit White fill.
- **Field Border** (`field-border` → `field-border-hover`): the outline of form fields, so controls have a visible edge.
- **Error Red** (`error-red`): only the border of a field the visitor has filled in wrongly. It is a state colour, never decoration.

### Named Rules
**The Home Kit Rule.** The interface is white on black. Kit Gold is the only colour, and only on key figures and the creator name. Photos and edit covers bring every other colour.

**The Ink-on-White Rule.** Text on a Kit White fill is always Button Ink, never grey.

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

The creator name above the hero line is set in Barlow Condensed 700, 1.25rem, uppercase with 0.06em tracking, in Kit Gold. It is part of the `h1`, not a separate label.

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

Depth comes from transparency and soft dark shadows. Panels are dark glass with a 10px background blur, so the monochrome stadium photo and the snow read through them as layers. Dark ambient shadows lift things that float (the header island, gallery cards, dock icons). There are no coloured glows.

### Shadow Vocabulary
- **Island float** (`0 14px 38px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.05)`): the header island at rest. The inset line suggests a glass edge.
- **Gallery rest / lift** (`0 10px 26px rgba(0,0,0,.13)` → `0 26px 54px rgba(0,0,0,.28)`): gallery cards at rest and on hover.
- **Focus outline** (`2px solid` Kit White Bright, 3px offset): every interactive element on keyboard focus.

### Named Rules
**The Light, Not Weight Rule.** An element feels raised because it floats on a soft dark shadow or sits on a lighter Raised fill, never because of a hard grey drop shadow or a coloured glow.

## Shapes

Everything is rounded and soft, and the radius grows with the size of the element: fields 12px, buttons 14px, tiles and gallery cards 18px, large cards 24px. Navigation and status bits are full pills, and the avatar and mobile menu button are circles. The mobile menu island uses 26–28px corners when it opens into a panel.

Gallery cards and dock icons are deliberately tilted (between -8° and 7°) at rest and straighten when hovered, like prints pinned to a studio wall. Panels use 1px hairline borders, never thicker.

## Components

### Buttons
Sleek and confident: a solid white action, like the home shirt, and a dark glass alternative.
- **Shape:** gently rounded (14px).
- **Primary:** Kit White fill, Button Ink text, semi-bold 0.94rem, padded 12px × 20px.
- **Hover / Focus:** turns Kit White Bright (pure white). Pressing scales it to 98%. Keyboard focus shows a 2px Kit White Bright outline 3px out.
- **Secondary:** Raised fill, Glass Border, white text. On hover the fill rises to Raised Hover.

### Cards / Containers
- **Corner Style:** 24px for large cards, 18px for stat tiles.
- **Background:** Charcoal Glass with a 10px background blur, so the monochrome stadium photo shows faintly through.
- **Shadow Strategy:** flat at rest. Resource cards lift on hover with a Raised fill.
- **Border:** 1px Hairline Border.
- **Internal Padding:** 26px for content cards, 16–18px for tiles, 44–48px for the hero.

### Inputs / Fields
- **Label:** a visible label above every field (semi-bold 0.82rem, Cool Gray). Placeholders show an example, never the label.
- **Style:** 3% white fill, 1px Field Border, 12px corners, padded 12px × 14px, 16px text so phones don't zoom in. Placeholders are Cool Gray.
- **Hover / Focus:** hover lightens the border to Field Border Hover. Keyboard focus shows a 2px Kit White Bright outline.
- **Error:** after the visitor has interacted, an invalid field's border turns Error Red and the browser's message explains the fix.
- **Hint:** a Lifted Slate line under the message field says that Send opens the visitor's email app.

### Navigation
- **Desktop:** a floating dark glass pill, 56px tall and up to 820px wide. "Mil" is white and "Studio" is Cool Gray. Links are Cool Gray, semi-bold, 0.88rem, and turn white on hover. A Raised pill slides with a springy overshoot to the section being read.
- **Compact:** after 120px of scrolling, the island shrinks to 48px tall and up to 500px wide and "Studio" folds away. Hovering expands it again.
- **Mobile:** brand plus a round two-line menu button that turns into an ✕. The island grows downward into a panel with 26px corners, and the links stack as full-width rows with the current one on a Raised fill.

### Slideshow
The Favorite team photos sit in a 24px-cornered frame that crossfades every 5 seconds. A round 28px glass pause/play button sits beside the slide dots at the top right. Autoplay waits while the slideshow is hovered or focused, stops for good once the visitor picks a slide or presses pause, and never starts under reduced motion. The active dot is a wider white pill.

### Skip Link
The first thing a keyboard user reaches on every page: a Kit White "Skip to content" button with Button Ink text. It slides in at the top left when focused and is hidden otherwise.

### Stat Tile
A small glass tile with an uppercase micro label at the top left and the number in Stat Number style. The headline figure is Kit Gold; the rest are Pure White. All numbers count up together the first time the section scrolls into view.

### Gallery Card
A 3:4 portrait edit cover in an 18px-cornered frame, tilted slightly at rest. On hover it lifts 10px, grows to 106%, straightens, and shows a white circular play badge at the top right. A dark gradient at the bottom carries a "by @m1l.aep" pill.

### Icon Dock
A row of square glass tiles (44–58px, corners 12–16px) with brand icons, alternately tilted. On hover a tile rises and grows.

### Browser Surfaces
The parts the browser draws are themed too: text selection is a 25% Kit White wash with white text, the text caret is Kit White, and scrollbars are a slim Raised thumb on the Obsidian Canvas track. Legal-page links are white, underlined at 40% strength, and the underline turns solid on hover.

### Implementation
`style.css` declares every colour token above as a CSS custom property with the same name (`--kit-white`, `--kit-gold`, `--obsidian-canvas`, and so on). Type roles are font shorthands (`--type-display`, `--type-title`, …). Change a value here first, then in the token block at the top of `style.css`.

## Do's and Don'ts

### Do:
- **Do** keep Kit White fills for actions and the active state, and Kit Gold for the figures that matter (The Home Kit Rule).
- **Do** use Button Ink (#0A0A0A) for any text on a Kit White fill.
- **Do** build new panels from Charcoal Glass with a 1px Hairline Border and the radius that matches their size (12 / 14 / 18 / 24px).
- **Do** show depth with soft dark float shadows, as listed in the Shadow Vocabulary. No coloured glows.
- **Do** use Lifted Slate (#878782) for the smallest labels so they keep about 5:1 contrast.
- **Do** give form fields a visible label and the Field Border, never the faint Glass Border.
- **Do** give anything that moves on its own a way to pause it.
- **Do** give every animation a reduced-motion fallback. The site already disables all animation and transitions under `prefers-reduced-motion`.
- **Do** let the real edit covers, the Real Madrid photos and the numbers supply the colour and energy.

### Don't:
- **Don't** add a light theme or light surfaces. The system is dark only.
- **Don't** put white or light text on a Kit White fill. Use Button Ink.
- **Don't** use the darker slate #475569 for text. It fails contrast on the near-black canvas.
- **Don't** use Kit Gold for buttons, links or fills. It is for key figures and the creator name only. Real Madrid navy stays out of the palette.
- **Don't** add a cursor-following spotlight or a pulsing dot beside the brand name. Both were removed on purpose.
- **Don't** add a saturated accent colour. Apart from Kit Gold on figures, colour comes from the photos and edit covers.
- **Don't** use text characters (✉ → ▶ ☰) as icons. Every icon is an inline SVG from `icons.js` or a drawn stroke chevron, in one consistent style.
- **Don't** use borders thicker than 1px or hard grey drop shadows.
