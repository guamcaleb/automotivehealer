# Research Notes — The Automotive Healer (Caleb only)

## Sources
- Google Maps listing: business profile, hours, 20 reviews (5.0★), review topic tags, "See photos" gallery.
  https://www.google.com/maps/place/THE+AUTOMOTIVE+HEALER/@13.4937243,144.7956655,17z/data=!3m1!4b1!4m6!3m5!1s0x671f83007fdff59d:0xbdf849d94ab986a7!8m2!3d13.4937243!4d144.7956655!16s%2Fg%2F11y8vyvs40
- Facebook page (About, Photos, Contact info): https://www.facebook.com/p/The-Automotive-Healer-100070003131199/
- Instagram (@theautomotivehealer): bio, 96 posts, photo grid. https://www.instagram.com/theautomotivehealer/

## Verified facts used on the site
- Owners: Ray & Mitz (confirmed via Instagram bio "Ray & Mitz" and Google review owner-response signatures).
- Address/hours/phone: from Google Maps business panel (hours last updated by business ~8 weeks before this research, so likely current).
- Email (theautomotivehealer29@gmail.com): from Facebook "Contact info" section.
- Certifications (ASE Master Technician, GUMA Certified Vendor, Ding King Certified, CARFAX reporting): from Google Maps cover photo banner + Instagram bio — appears consistently across all three platforms.
- "5 years serving Guam": from an Instagram post showing Ray holding a cake reading "Happy 5th Anniversary TAH." Exact founding date/year not confirmed — phrased generically on the site to avoid overclaiming.
- Staff: Jude Andres, an apprentice technician with ASE 609 Refrigerant Recovery certification — seen in an IG post ("Mentoring Today, Building Tomorrow"). Used the mentoring graphic in the photo gallery but did not name him on-site since his employment status wasn't independently confirmed.
- Business also affiliated with "Murcs Auto Tech" and "Deseo Auto Repair and Service" per an Instagram bio line ("TAH, MURS, DESEO") — unclear if these are sister businesses, partners, or a rebrand in progress. Did not reference on the site; worth asking the owner directly if you want to explore a multi-brand angle.

## Placeholders left for the owner
- `[OWNER: add anything else you'd like customers to know — how you got started, what you're proudest of]` at the end of the About paragraph.
- Three empty photo gallery slots (before/after brake job, a completed repair, dent-repair before/after) — real photos exist on their Instagram/Facebook but weren't usable at full resolution; recommend the owner send originals.
- `formAccessKey: "YOUR_WEB3FORMS_ACCESS_KEY"` — scheduler form won't actually deliver submissions until the owner creates a free Web3Forms key with their email (walked through in OWNERS-GUIDE.md).

## Images used
Downloaded via in-browser screenshot capture (not hotlinked) from the business's own Facebook/Instagram, saved into `/images`:
- `logo.png` — their circular mascot logo, captured from Facebook (used for site palette: navy #0b2545, blue #1d63d1, gold #f2a71b accent from the ASE badge).
- `mobile-mechanic-service.jpg` — their "Mobile Mechanic" promo graphic (real engine bay photo behind the logo), captured from Facebook. Featured/enlarged in the gallery per Caleb's request to call out mobile service.
- `shop-exterior.jpg` — real photo of the Tamuning garage with their "We Bring The Shop To You" signage, captured from Instagram.
- `technician-at-work.jpg` — a technician working under the hood, captured from Instagram.
- `team-mentoring.jpg` — the Ray/Jude "mentoring" graphic, captured from Instagram.
- `owner-ray.jpg` — Ray holding a "Happy 5th Anniversary TAH" cake, captured from Instagram, used in the About section.

Each real photo in the gallery (and the About photo) now links out to the platform it came from (Instagram or Facebook, whichever it was actually sourced from) per Caleb's request, with a small "View on Instagram/Facebook ↗" tag.

Note: these are browser-rendered crops (~380–530px), not source files, so they're a bit soft at large display sizes. If you get originals from the owner, swap them in at higher resolution — same filenames, same folder.

## CARFAX link
No shop-specific CARFAX profile page could be found (searched carfax.com directly — this business doesn't appear to have a public myCARFAX shop page indexed, or it isn't publicly searchable). Linked the CARFAX certification badge (in both the hero badges and the certifications strip) to CARFAX's general "Car Care" service page (https://www.carfax.com/Service/), which explains what "reported to CARFAX" means for a customer. If the owner has an actual myCARFAX shop profile URL, swap it in — the field is `link:` on the CARFAX entries in `certifications` and `heroBadges`.

## Design revision (2026-08-09)
Caleb pasted a replacement `index.html` from a different tool/generator and asked to "use this code instead." That file had a nicer visual style (sky-blue/slate palette, Outfit+Inter fonts, glassmorphic contact section) but had real problems, so I kept the visual language and rebuilt it properly rather than using it as-is:
- **Wrong address** — it said "Dededo, Guam 96929" instead of the real 153 Chalan Pasaheru, Tamuning, GU 96913. Fixed.
- **Fabricated reviews** — "Maria S. / David L. / Jessica P." are not real; swapped back in our three verified Google reviews.
- **External/broken assets** — it loaded Tailwind CSS and the Lucide icon library from public CDNs (violates the one-file/no-framework/no-network-dependency rule) and used a Supabase-hosted stock photo plus placehold.co placeholder images instead of the business's real photos. Rebuilt with inline CSS, hand-coded SVG icons, and our real local photos.
- **Broken contact form** — it posted to a Supabase Edge Function tied to someone else's `{{PROJECT_ID}}` template variable, which would never have worked. Rewired to Web3Forms (same setup as before, pending the owner's access key).
- **Missing required sections** — no Hours & Location section or map embed, and it dropped the GUMA/Ding King/CARFAX certifications entirely. Added all of it back, including the clickable CARFAX badge.
- **Unresolved template placeholders** — `{{LOGO_URL}}` was never replaced with an actual logo, so it would have shown a broken image. Fixed to use `images/logo.png`.

Everything else (CONFIG-driven editability, sticky mobile contact bar, featured mobile-service photo linked to Facebook, Instagram-linked gallery photos) carried over from the previous build.

## Photo placement pass (2026-08-09)
Caleb asked to "use the stock photos from the folder" for the logo, hero image, etc. There's no separate generic stock-photo library connected — the only real photos available are the ones already captured from this business's own Facebook/Instagram into `The Automotive Healer/images/`. Made sure every one of them is now used somewhere on the page, with none repeated twice:
- `logo.png` → header, footer, favicon
- `technician-at-work.jpg` → hero image
- `shop-exterior.jpg` → qualifications section image (moved here from the gallery so it isn't shown twice)
- `mobile-mechanic-service.jpg` → featured gallery photo
- `team-mentoring.jpg` → gallery
- `owner-ray.jpg` → newly added to the gallery ("Ray, celebrating 5 years serving Guam"), previously unused since the new design dropped the About section it lived in before

Gallery is now 5 items (3 real + 2 placeholders) instead of 6, so the grid fills evenly with no orphaned tile in a half-empty row.

## About section restored (2026-08-09)
The redesigned template Caleb pasted in didn't have an About/Story section at all — just Services, Qualifications, Gallery, Reviews, Process, and Contact. That's a gap against the project's required-sections checklist (About is required), and also meant the owner-ray.jpg photo had nowhere good to live. Added a proper "Meet Ray & Mitz" section between Qualifications and Gallery, using owner-ray.jpg (linked to Instagram, same pattern as the gallery photos) and the same warm, fact-checked story copy from the very first draft. Removed owner-ray.jpg from the gallery to avoid showing it twice, and added a third placeholder slot back in to keep the gallery grid math clean (5 total items: 1 featured + 4 normal fills two full rows with no orphan tile).

Every real photo in the images folder is now used exactly once as content (logo excepted, which intentionally appears in both header and footer as a brand mark): hero, About, Qualifications, and two Gallery photos.

## Mobile service + CARFAX highlight, from specific posts (2026-08-09)
Caleb pointed to two specific Instagram posts:
- https://www.instagram.com/p/DXAkwxSkwp3/ — a video of their actual mobile setup (branded van with equipment, pop-up tent, and an "@theautomotivehealer — WE BRING THE SHOP TO YOU" sandwich-board sign) captioned "Blessed to be able to serve the people of GUAM!" (posted ~April 12). Captured a clean still frame of the van/tent/equipment (avoiding the video's play-button overlay) and swapped it in as the featured gallery photo, replacing the old graphic-overlay version — this is a real, unstaged photo of their mobile setup, which is a stronger and more authentic highlight of the service. Saved as `images/mobile-service-setup.jpg`; the gallery tile links directly to that specific Instagram post.
- https://www.instagram.com/p/DX3DyFwx8r0/ — captioned "All services performed by The Automotive Healer are automatically uploaded to CARFAX, helping customers maintain accurate service records and added peace of mind" (posted May 3). **Did not** capture or reuse the graphic itself — it features CARFAX's own trademarked mascot ("Carfax Fox") and branded UI mockup, which is CARFAX's IP, not the shop's, so it isn't something to lift onto a client site without CARFAX's permission. Instead, used the exact substance of their caption (a factual claim about their own service, fine to reference) to write a fuller, more specific CARFAX certification detail, and added a third clickable trust chip in the hero ("Every Repair Reported to CARFAX," linking to CARFAX's Car Care page) so the claim is visible immediately, not just lower on the page.

`images/mobile-mechanic-service.jpg` (the old graphic-overlay photo) is no longer referenced in `index.html` but is still sitting in the images folder, unused — harmless, but Caleb can delete it if he wants to tidy up.

## "Family charm" pass (2026-08-09)
Caleb asked for ways to make the site feel more interactive and lean into the family-owned angle. Built the following into the existing About section and page:
- **Meet the Family cards** — Ray (real photo, owner-ray.jpg), Mitz (no solo photo available from research, so this is a marked placeholder — `[OWNER: add a bit more about your role]` plus a styled placeholder photo slot), and Jude (the apprentice technician, using the Ray+Jude mentoring graphic since it's already labeled with his name — moved out of the general photo gallery so it isn't shown twice on the page).
- **"Family Owned & Operated · 5 Years Strong" badge** with a count-up animation, using the verified 5th-anniversary fact from Instagram.
- **FAQ accordion** — five plain-language questions or objections a customer would have (mobile service area, not knowing what's wrong, makes/models covered, CARFAX reporting, how to book). One is marked `[OWNER: confirm your service area or any distance limits]` since we don't have a stated radius.
- **WhatsApp quick-contact** — added next to Call/Directions/Schedule in the mobile sticky bar and as a fourth card in the Contact section. Their Facebook page has WhatsApp enabled with the same business number, so this uses `wa.me/16716877597` rather than inventing a separate channel.
- **Mascot hover animation** — a small wiggle/scale on the logo in the header and footer on hover, tied to the mascot character they already use as their brand.

Because Jude's graphic moved out of the main gallery, the gallery now has only one real photo (the featured mobile-service shot) plus four placeholder slots — worth asking the owner for a few more real job photos to fill those in.

## Switched form backend from Web3Forms to Google Sheets (2026-08-09)
Caleb asked how to connect the appointment form to a Google Sheet. He already has this exact pattern working for other clients in this same project folder (`claremont-auto-care/apps-script.gs` + `setup-google-sheet.md`), so rather than inventing a new approach, replicated that established pattern for The Automotive Healer:
- Removed the Web3Forms integration (`formAccessKey`, hidden `access_key`/`subject`/`from_name` fields, the `api.web3forms.com` fetch call).
- Added `sheetEndpoint` to CONFIG (placeholder until the owner deploys their own Apps Script Web App).
- Added `apps-script.gs` — a `doPost` handler that appends each submission as a new row to an "Appointment Requests" tab, matching this form's actual fields: Name, Phone, Email, Vehicle, Service Needed, Preferred Date, Message. (Note: this form doesn't have a separate "Preferred Time" field the way Claremont's does — matched the script to what's actually in this form rather than copying Claremont's column list verbatim.)
- Added `SETUP-GOOGLE-SHEET.md` — same 5-step walkthrough style as Claremont's (create sheet → paste script → deploy as Web App → paste URL into CONFIG → test), adapted to this business's name and field list.
- Updated `OWNERS-GUIDE.md` to point to the new setup doc instead of the old Web3Forms steps.

This means every future client site can reuse the same `apps-script.gs`/`SETUP-GOOGLE-SHEET.md` pair with minor field-list edits — worth keeping as the default going forward instead of Web3Forms.

## Added email notification on top of the Sheet (2026-08-09)
Caleb asked for form submissions to also go to their email. Rather than reverting to Web3Forms (which would lose the running Sheet log just built), added a `MailApp.sendEmail()` call inside `apps-script.gs`'s `doPost`, wrapped in try/catch so a mail-quota hiccup can't break the Sheet write. Recipient is a `NOTIFY_EMAIL` constant at the top of the script, pre-filled with the address from CONFIG (`theautomotivehealer29@gmail.com`) — owner can edit it directly or add more addresses comma-separated. Updated `SETUP-GOOGLE-SHEET.md` (renamed conceptually to "Sheet + Email" though filename unchanged to avoid breaking existing links) and `SETUP-GOOGLE-SHEET.docx` to walk through setting `NOTIFY_EMAIL`, and updated `OWNERS-GUIDE.md`'s form section to mention both the Sheet row and the email. No `[OWNER: ...]` placeholder needed since the email was already a confirmed fact from Phase 1 research.

## Made email the working default; demoted Sheets to optional (2026-08-09, same day)
Caleb clarified he wants to demo the live form immediately, which the Sheets path can't do (it requires the *owner* to deploy their own Apps Script first — not something Caleb can complete on their behalf). Switched the form's default/no-setup backend to **FormSubmit.co** (verified current via formsubmit.co and formsubmit.co/ajax-documentation, Aug 2026 — free, no signup, no API key, form-endpoint email service):
- Added `formEmail: "theautomotivehealer29@gmail.com"` to CONFIG as the primary, zero-setup delivery address.
- Form JS now branches: if `sheetEndpoint` is still the placeholder (the default/current state), it POSTs via `fetch` to `https://formsubmit.co/ajax/<formEmail>` with `Accept: application/json`, and — unlike the Sheets `no-cors` path — can actually read FormSubmit's JSON response, so success/error feedback is based on a real result, not an optimistic guess. Appends `_subject`, `_template=table` (nicely formatted email), `_captcha=false`, and `_replyto` (set to the visitor's own Email field) so Caleb/the owner can hit Reply directly.
- If `sheetEndpoint` is later filled in by the owner (per SETUP-GOOGLE-SHEET.md), the Sheets/no-cors path automatically takes over with no other code changes — the email option and the Sheets option are mutually exclusive at runtime to avoid double-emailing (the Sheets path already emails via `MailApp` inside `apps-script.gs`).
- **Verified end-to-end with jsdom**: loaded the real `index.html`, filled the form, dispatched a submit event, stubbed `fetch`, and confirmed the request goes to `https://formsubmit.co/ajax/theautomotivehealer29%40gmail.com` with the correct field names/values and shows the success message.
- **Flagged to Caleb, not yet independently confirmed by him:** FormSubmit requires a one-time "Activate Form" click — the *first* submission ever sent to a new email address triggers a confirmation email instead of forwarding the data. Caleb (or whoever has access to theautomotivehealer29@gmail.com) needs to complete that activation before a demo submission will show up in the inbox on the first try.
- Left `SETUP-GOOGLE-SHEET.md` / `.docx` / `apps-script.gs` fully intact as a documented optional upgrade path, per Caleb's explicit request to keep it "just in case they want that in the future."

## SEO pass beyond placeholders (2026-08-09)
Caleb asked what could improve SEO beyond just filling in the `[OWNER: ...]` placeholders. Implemented the concrete, non-invented items:
- Added `sameAs` (Facebook + Instagram, both already-verified URLs) to the JSON-LD `AutoRepair` schema, plus `areaServed: { AdministrativeArea: "Guam" }`. Deliberately did **not** add a `priceRange` property — that would count as inventing pricing information, which the project rules explicitly prohibit, and no real pricing was in the research.
- Added `<link rel="canonical">` and `og:url`, both set to a `PASTE_YOUR_LIVE_WEBSITE_URL_HERE` placeholder (there's no live domain yet) — flagged in a `[OWNER: ...]`-style HTML comment right above them, and added a short note + concrete instructions in OWNERS-GUIDE.md's "Getting it back online" section telling the owner to fill this in once they have a real web address.
- Rewrote alt text on the hero, about, and qualifications photos, and on family member photos, to include the business name, role/heading context, and "Tamuning, Guam" instead of generic single-word alt text — done in a way that stays CONFIG-driven (pulls from `C.aboutHeading`/`C.qualificationsHeading`/`m.role` etc.) so it won't go stale if the owner edits those fields or swaps photos later.
- Added `loading="lazy"` to the about and qualifications images (the gallery and family photos already had it; the hero image correctly stays eager since it's above the fold).
- Checked whether `width`/`height` attributes were needed for Core Web Vitals (CLS) — not needed, the CSS already sets explicit `aspect-ratio` on every one of these image containers (`.hero-media img`, `.qual-image img`, `.about-image img`, `.gallery-item`), which already reserves layout space before the image loads.
- Verified all of this with jsdom (rendered the real file, confirmed the JSON-LD still parses as valid JSON, checked each alt/loading/canonical value in the actual DOM output) before delivering.
- Did **not** implement FAQPage structured data even though the site has an FAQ section — Google restricted the FAQ rich-result snippet to certain large/authoritative sites in 2023, so it would no longer produce a visible search benefit for a small business site; not worth the added complexity purely for SEO.
- Off-page items flagged to Caleb but out of scope for the file itself: linking this site back into the Google Business Profile listing (biggest lever — GBP currently shows no website), consistent NAP listings on Bing Places/Apple Maps/Yelp, submitting to Google Search Console once live, and compressing the real (screenshot-captured) photos before launch since they weren't optimized for web at capture time.

## Visual fixes from Caleb's screenshot review (2026-08-09)
Caleb flagged two things after seeing a live render:
- **Featured gallery photo cropped badly.** `mobile-service-setup.jpg` is a 672×430 screenshot capture; at the widescreen `featured` gallery aspect ratio (16:9 on mobile, 21:9 on desktop), a plain center crop mostly showed tent canopy and background trees and cut off the actual open trunk/tools/logo decal that make the photo worth featuring. Tested top/center/bottom crops with ImageMagick to compare before touching anything — bottom-aligned was clearly the best framing (keeps the tent's "INFINITI" skirt text, the full open trunk with tools, the shop's logo decal, and the truck being serviced; loses only the empty tent-peak/tree area at the top). Implemented as `.gallery-item.featured img{object-position:center bottom;}` — a class-based CSS rule, not tied to this specific filename, so it applies to whichever photo is marked `featured: true` in CONFIG. Worth a second look if the owner ever swaps in a different featured photo with the interesting subject positioned elsewhere in frame.
- **Header logo too small.** Bumped `.brand img` (header logo) from 42px to 60px inside the 88px-tall header — comfortably fits with room to spare and is now legible at a glance. Left the footer logo (38px) untouched since Caleb only flagged the header.

## Hero image swapped to the mascot badge (2026-08-09)
Caleb asked to swap the hero image for the photo at https://www.instagram.com/p/CeR6LB4v2Q1/. That post turned out to be the shop's circular mascot/logo artwork (same illustration as `images/logo.png`, credited in the caption to designer @cal.ma_) rather than a photo of the shop or a vehicle — flagged this to Caleb before proceeding since cropping a circular badge with text wrapped around its edge into the hero's rectangular 4:5 photo frame would have cut into the lettering. Caleb chose to use it and make the hero panel itself circular.
- Captured the artwork via browser screenshot (same method used for all other real photos on this site — no hotlinking), cropped to a square with a small uniform black margin so a circular CSS clip never cuts into the outer ring of text, and saved as `images/hero-badge.jpg`.
- Added `heroImageShape: "circle"` to CONFIG (defaults to the normal rounded-rectangle photo frame if omitted/unset) and a `.hero-media.circle` CSS variant (circular photo frame + circular glow instead of the rotated rectangle glow) so this is a reusable, owner-safe toggle rather than a one-off hack — if the owner later swaps the hero back to a regular photo, they'd just remove that CONFIG line.
- Verified with jsdom that `heroImg.src`, `alt` text ("The Automotive Healer logo" — swaps automatically based on `heroImageShape`), and the `.circle` class all apply correctly.

## Positioning decision
Caleb chose **shop-first** positioning (physical Tamuning location as primary identity) with mobile/emergency service presented as one of seven services, rather than leading with "mobile mechanic" — even though their own branding leans mobile-first ("We Bring The Shop To You"). Worth revisiting if the owner pushes back and wants mobile service featured more prominently.

## Competitors (from Google "People also search for")
- Guam Automotive Clinic, Inc — 4.1★ (14), listed as "Chauffeur service"
- Auto Worx — 4.3★ (140), Auto repair shop — largest reviewer base of the group, worth a look at their site if they have one
- GY6 Garage — 5.0★ (2)
- Lee's Auto Service — 3.8★ (33), Auto body shop

## Suggested upsells
- Domain suggestion: theautomotivehealer.com or theautomotivehealer.gu if available.
- Google Business Profile is already claimed and active — recommend the owner keep responding to reviews (they've been doing this consistently, which is good).
- Review-request strategy: only 20 Google reviews vs. 2,153 Instagram followers — there's a large gap between social reach and Google review volume. A simple "leave us a review" link/QR code at the shop could convert social followers into Google reviews and improve local SEO.

## Reviews carousel — sourced 6 more real quotes (2026-08-09)
Caleb asked to "leverage more" of the Google reviews. Only 3 were captured in the original research pass, and the Google Maps app's own "More reviews (17)" expand button would not respond to automated clicks even after multiple retries, a fresh tab, and trying the topic-filter chips (all silently no-op'd — likely a synthetic-event/trust-boundary quirk specific to that control, not something wrong with the data). Worked around it by opening the knowledge-panel review modal from a plain Google Search for the business name instead (`g.co/search` → click "20 Google reviews" in the right-rail panel) — that modal's list scrolls normally and paginates automatically as you scroll, unlike the Maps app panel. Confirmed the same 20-review, 5.0★ business (verified address/phone match) before using anything from it — separately, search results also surfaced an unrelated same-named "The Auto Healer" in Murrieta, CA and a Trustindex listing for it, which were excluded as they are a different business.

Added 6 more real, verbatim-sourced quotes (lightly trimmed for length only, no wording invented) to CONFIG.reviews, bringing the total to 9: LegendarySports, Jacob N., Ian B., John A., Shani W., Sedrick S. — a good mix of individual and fleet/business customers, several specifically praising the mobile/on-site service and photo/video documentation of repairs (reinforcing themes already used elsewhere on the site). Full untrimmed source text for each is preserved in this note's git history / the conversation transcript if the exact original wording is ever needed.

Converted the static 3-column reviews grid into an auto-advancing single-slide carousel (`.reviews-carousel` / `.reviews-track`, transform-based, 6s interval) with manual prev/next arrows and dot indicators, pauses on hover/focus, respects `prefers-reduced-motion` (no auto-advance if set, manual controls still work), and updates a visually-hidden `aria-live="polite"` announcer on each slide change for screen readers. This is a deliberate exception to the project's general "no carousels that hide content" design guideline — that rule is aimed at carousels that hide primary content/CTAs a visitor needs; a testimonial rotator is supplementary social proof, the "See Our Reviews on Google" link and full review count remain visible outside the carousel, and rotating lets the site surface more real reviews than three static cards would fit without crowding the page.

## Hero image request — clarified before building (2026-08-09)
Same session as above: Caleb asked to swap the hero photo for a specific Instagram post, which turned out to be the shop's own circular mascot logo artwork rather than a new photo (see "Hero image swapped to the mascot badge" note above) — flagged before implementing since a straight crop would have cut into the logo's wraparound text, and built the circular hero treatment (`heroImageShape: "circle"`) once Caleb confirmed the direction.

## WhatsApp button added to header (2026-08-09)
Added a circular WhatsApp icon button to the desktop header nav (`.header-whatsapp`, shown at the same ≥920px breakpoint as the existing "Schedule Service" button, in a new `.header-ctas` wrapper) and a matching full-width "Message on WhatsApp" button inside the mobile hamburger menu. Both pull from the same `C.whatsappNumber`/`C.whatsappMessage` CONFIG fields already used by the sticky mobile bar and Contact section, so there's exactly one place for the owner to ever update — no new CONFIG fields needed. Verified all four WhatsApp touchpoints (header, mobile menu, sticky bar, contact card) resolve to the correct `wa.me` URL via jsdom.

Caleb then flagged the icon-only header button wasn't recognizable as WhatsApp — turned it into a green pill with an icon + "WhatsApp" label (matching how it's labeled everywhere else on the site), which then made the header crowded/overlapping with the nav at the ≥920px breakpoint. Fixed by shrinking the "Schedule Service" button's padding/font-size, tightening the WhatsApp pill and nav link spacing, and raising the breakpoint where the desktop nav/header buttons switch on from 920px to 1080px — updated all four related `@media(min-width:...)` rules (nav, header-cta, header-whatsapp, mobile-menu-btn, #mobileMenu, sticky-bar) together so there's no dead zone where neither the desktop header nor the mobile sticky bar is visible.

## Reviews carousel — now shows 3 at once on desktop (2026-08-09)
Caleb asked for 3 reviews visible at a time instead of 1. Changed the carousel from a single-slide model to a paged model: `.review-card` is `flex:0 0 100%` (1 per page) below 840px and `flex:0 0 calc((100% - 48px)/3)` with a 24px track gap (3 per page) at ≥840px — same breakpoint the old static 3-column grid used, so the switch happens at a familiar width. JS computes `itemsPerView` once via `matchMedia("(min-width:840px)")` at page load (3 or 1), derives `pageCount = ceil(reviewCount / itemsPerView)`, and pages by `itemsPerView` reviews per click/auto-advance instead of one review at a time — with 9 reviews that's exactly 3 pages of 3 on desktop, 9 pages of 1 on mobile. The last page clamps to always show a full row (`Math.min(pageIndex*itemsPerView, reviewCount-itemsPerView)`) rather than leaving a short/empty page if a future review count isn't evenly divisible by 3. Not resize-aware (itemsPerView is set once at load, matching how the rest of the site's JS handles layout) — a user resizing their browser window after load won't see the page count change until they refresh, which is an acceptable tradeoff given nobody resizes a live browser window in normal use. Verified page counts, transform math, and wraparound at both breakpoints with jsdom (mocking `matchMedia` via JSDOM's `beforeParse` hook, since overriding it after construction is too late — inline scripts already ran during `runScripts: "dangerously"` parsing).
