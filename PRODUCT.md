# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

A mix of visitors, served about equally:

- **Fans of the edits:** TikTok and Instagram viewers who liked a video and want to see more work from Milaep.
- **Fellow football editors:** people who come for free comps, editing presets and the community servers.
- **Collaborators (a bonus audience):** people who might want to work with Milaep, reaching out through the contact form or email.

Most visitors arrive from a TikTok or Instagram profile link, so they are usually on a phone.

## Product Purpose

Mil Studio is the personal hub of Milaep, a football editor and creator from Indonesia. It gathers the edits, the free resources, the communities and the contact details in one place.

Success means visitors **follow Milaep on TikTok**. That is the main action. Joining the community, getting presets, donating and making contact come second.

## Positioning

It is a working editor's own home base, not an agency or template portfolio. The content is real football edits from the @m1l.aep TikTok, the real audience numbers, and free resources given back to other editors. The identity is tied to Milaep's love of Real Madrid.

## Operating Context

- Gallery cards open each edit on TikTok in a new tab (no embedded player).
- Resources link out to Telegram (free comps), Payhip (presets), two Discord servers (Hana, Haru) and PayPal (donations).
- The contact form does not send to a server. It opens the visitor's own email app with a prefilled message.
- Milaep updates the content by hand in `config.js`, including the stats, which carry an "Updated" month.

## Capabilities and Constraints

- Sections: hero (name, location, bio, avatar), Favorite team slideshow, Statistics (followers, following, likes, videos), Gallery strip of TikTok edits, Contacts & resources dock with a details list, contact card and form, Privacy and Terms pages, 404 page.
- Current build: static HTML/CSS/JS with no build step, hosted on GitHub Pages (repo `milaep/milstudio`) at the custom domain `milaep.my.id`. All content lives in `config.js`. The user did not mark this stack as binding for future work.
- The site is currently dark mode only, at the user's request (Nov 2026). The user did not list it as a must-keep for future redesigns.
- Stats are entered by hand. `scripts/tiktok.mjs` is an optional, unfinished starting point for syncing them automatically.

## Brand Commitments

- Name: **Mil Studio**. Creator name: **Milaep**. Handle: **@m1l.aep** on TikTok and Instagram.
- **Real Madrid identity must be kept:** the Favorite team slides, the line "Hala Madrid y nada más.", and the football identity.
- **The stats must stay on the page:** followers, following, likes and video counts.
- Voice: first person, casual and friendly ("Support my edits :)"), written in English.

## Evidence on Hand

- Avatar: `Images/avatar.jpeg`.
- Real Madrid photos: `Images/real-madrid.webp`, `real-madrid-2.webp`, `real-madrid-3.webp`.
- Gallery covers for five real TikTok edits: `Images/1.webp` to `Images/5.webp`, with their video links in `config.js`.
- Real audience numbers (Nov 2026): 334.8K followers, 21.5M likes, 957 videos.
- Links that already exist: Telegram channel, Payhip store, Hana and Haru Discord servers, PayPal, Instagram, and the email address in `config.js`.
- **Absent:** there are no testimonials, client list, press mentions, paid-work case studies or prices. Do not invent any of these.

## Product Principles

1. **Lead toward the TikTok follow.** Every surface should make following @m1l.aep the easiest next step.
2. **Let the edits speak.** The real videos and real numbers are the proof, so show them instead of describing them.
3. **Give back to editors.** Free resources and the community stay easy to find. They are part of who Milaep is, not an afterthought.
4. **Football and Real Madrid at heart.** The identity comes from Milaep's own club passion, not a generic creator template.
5. **Easy for one person to keep current.** Milaep must be able to update the content without touching the layout code.
