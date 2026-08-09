# Editing Your Website — The Automotive Healer

This guide walks you through updating your own website. You don't need to know any coding — you just need a text editor, which your computer already has.

## 1. Opening the file

Your website is one file: **`index.html`**. To edit it:

- **Windows:** Right-click `index.html` → "Open With" → **Notepad**.
- **Mac:** Right-click `index.html` → "Open With" → **TextEdit**. In TextEdit, go to Format → Make Plain Text first, or things may not save correctly.

Do **not** double-click the file to edit it — double-clicking opens it in your web browser so you can *view* it, not edit it. To view your changes, open the file in your browser separately (double-click it, or drag it into a Chrome/Safari window) and refresh after each save.

## 2. The three rules

1. **Only change the text between quotation marks**, like `"this"`. Never touch anything outside the quotes.
2. **Don't delete commas, quotes, or curly brackets `{ }`.** They hold the file together. If you're not sure, just replace the words inside the quotes and leave everything else exactly as it is.
3. **Save the file, then refresh your browser tab** to see the change.

Everything you'll ever want to change lives near the top of the file, inside a section that starts with `const CONFIG = {` and is wrapped in a banner that says "EDIT YOUR WEBSITE HERE."

## 3. Common edits

### Change your phone number
Find:
```
phoneDisplay: "(671) 687-7597",
phoneLink: "+16716877597",
```
Change **both** — `phoneDisplay` is what visitors see, `phoneLink` is what gets dialed when they tap it (country code `+1`, then the 10 digits, no spaces or dashes).

### Change your hours
Find the `hours:` section:
```
hours: {
  Monday: "8:00am – 5:00pm",
  Tuesday: "8:00am – 5:00pm",
  ...
  Saturday: "Closed",
  Sunday: "Closed",
},
```
Just replace the text in quotes after each day. To close on a day, change it to `"Closed"`.

### Add or edit a service
Your list of services now lives entirely on the **All Services** page (`services.html`), not on the home page — see "The All Services page" section below for how to edit it. The home page's job is just to introduce your business and get people to that page or the appointment form.

The `icon` field (used on `services.html` and elsewhere on the site) picks a small picture from a built-in set — leave it as one of these words: `activity`, `disc`, `settings`, `wrench`, `car`, `map-pin`, `shield-check`, `badge`, `clipboard`, `calendar-check`, or `search`. If you're not sure which one to use, `wrench` is a safe default.

### Edit your "Our Story" section
Find `aboutHeading`, `aboutText`, and `aboutImage` near the top of CONFIG. Change the heading or story text between the quotes, or swap `aboutImage` to a different filename in `/images` the same way you'd swap a gallery photo.

### Update the "Family Owned & Operated" badge
Find `yearsInBusiness: "5"` and change the number each year — it powers the little count-up badge above your story.

### Add or edit a family member card
Find `familyMembers:`. Each person looks like this:
```
{ name: "Mitz", role: "Co-Owner", bio: "Ray's partner in the business...", photo: "" },
```
Change the name, role, or bio text the same way you would a service. To add a photo, put the file in `/images` and set `photo: "images/yourfile.jpg"` — leave it as `""` (empty quotes) to keep the placeholder until you have one.

### Add or edit an FAQ
Find `faqs:`. Each question looks like this:
```
{ question: "How do I schedule an appointment?", answer: "Call or text us at (671) 687-7597..." },
```
Copy a line, paste it below, and swap in your own question and answer. The first question shows open by default — the rest are collapsed until a visitor taps them.

### Change your WhatsApp number
Find `whatsappNumber: "16716877597"`. It must be digits only — country code first (1 for the US/Guam), then the 10-digit number, no spaces, dashes, or plus sign. `whatsappMessage` is the pre-filled text a visitor sees when they tap the WhatsApp button. This same number powers the WhatsApp button in the page header, the green button in the sticky bar at the bottom of the screen on mobile, the mobile menu, and the Contact section — change it once here and all four update.

### Add or edit a review
Find `reviews:`. Each review looks like:
```
{ quote: "Hands down the best car service we've ever experienced...", name: "Andrew B." },
```
Copy a line, paste it below, and swap in the new quote and name (first name + last initial is standard for privacy). Reviews display as a rotating carousel — visitors can also click the arrows or dots below it to browse manually. Add as many as you like; the carousel handles any number automatically.

### Swap a photo
1. Put your new photo file inside the `images` folder (next to `index.html`).
2. Give it a simple name with no spaces, e.g. `brake-job-before-after.jpg`.
3. Find that photo's entry under `photoGallery:` and change the `src` value to match, e.g.:
   ```
   { src: "images/brake-job-before-after.jpg", caption: "Brake job, before & after" },
   ```
4. If a gallery slot currently says `src: ""` (empty quotes), that's a placeholder — filling in the filename turns it into a real photo automatically.

### Make a photo clickable (e.g. link it to your Instagram or Facebook)
Add `link` and `platform` to any photo entry:
```
{ src: "images/shop-exterior.jpg", caption: "Our shop in Tamuning", link: "https://www.instagram.com/theautomotivehealer/", platform: "Instagram" },
```
Visitors will see a small "View on Instagram ↗" tag on the photo, and tapping it opens that link in a new tab. Leave `link` off entirely for a photo that shouldn't be clickable.

### Make one photo bigger (a "featured" photo)
Add `featured: true` to a photo entry to make it display larger than the others — currently used on the mobile-mechanic photo to call out that you come to customers. Only use this on one photo at a time for the best look.

### Highlight a certification with a link
Find `certifications:`. Any certification can have an optional `link` field. For example, the CARFAX certification links out to CARFAX's site:
```
{ icon: "clipboard", name: "CARFAX Service Network", detail: "Every repair reported to CARFAX — tap to learn more", link: "https://www.carfax.com/Service/" },
```
Remove the whole `link: "..."` line (and the comma right before it) to make that certification plain text again instead of clickable.

### The appointment form — already working
The "Request an Appointment" form works right out of the box: every submission is emailed straight to you. No setup needed.

- To change where it's sent, find `formEmail:` near the top of the CONFIG section and update the email address.
- **Important — one-time step:** the very first time the form is submitted (for example, your first test), you'll get an email asking you to click "Activate Form." Click that link once and every submission after that — including that first one, if the visitor tries again — will land straight in your inbox.
- The email arrives formatted as a simple table with the visitor's name, phone, email, vehicle, service needed, date, and message, and you can hit "Reply" on it to respond directly to the visitor.

**Optional, for later:** if you'd rather also keep a running spreadsheet of every request (in addition to the email), see **SETUP-GOOGLE-SHEET.md** in this same folder. It's a one-time, ~5 minute setup and isn't required — the form works fine without it.

### The "All Services" page
Your website is now two files: **`index.html`** (the main page) and **`services.html`** (a full list of every bookable service — tapping any service on that page jumps straight to the appointment form with that service already selected).

- To edit a service, open `services.html` and find `services:` inside its own CONFIG section near the top — change the `description` text the same way you'd edit anything else in quotes.
- **Important:** each service's `name` must exactly match one of the entries in `index.html`'s `serviceOptions` list (used by the appointment form's dropdown). If you rename a service in one file, rename it to match in the other — otherwise that service's "Book This Service" button won't pre-select correctly (it'll still work, it just won't come in pre-selected).
- To add a photo to a service, put the file in `/images` and set that service's `image` to the filename, e.g. `image: "images/oil-change.jpg"`. Leave `image: ""` for the "PHOTO: ..." placeholder.
- `services.html` has its own copy of your business name, phone, address, and WhatsApp number at the top of its CONFIG (separate from `index.html`'s, since it's a separate file). **If you ever change your phone number, hours, or WhatsApp number, update it in both files** — there's a comment in `services.html` reminding you of this.
- Getting it back online works the same way as `index.html` — just make sure you upload both `index.html` AND `services.html` (and the `images` folder) together; the pages link to each other by filename.

### One thing to set once you have a web address
Near the very top of `index.html` (just below the `<title>` line) there are two lines that say `PASTE_YOUR_LIVE_WEBSITE_URL_HERE`. Once your site has a real address (like `https://theautomotivehealer.com/`), replace both with that address. This helps Google understand your site has one official home, especially useful if it's ever briefly reachable at more than one address.

## 4. Getting it back online after editing

If your site is already hosted somewhere (Netlify, GoDaddy, etc.), re-upload the edited `index.html` the same way it was uploaded the first time — usually by dragging the file (and the `images` folder) into your hosting dashboard, or through your host's file manager / FTP.

If it's not hosted yet, the fastest free option is **Netlify Drop** (app.netlify.com/drop) — just drag your whole website folder onto the page and it goes live with a link you can share immediately.

## 5. If something breaks

Don't panic. A copy of your website exactly as delivered is saved as **`index-BACKUP.html`** in this same folder. If your edited `index.html` stops working correctly:

1. Make a copy of the broken file somewhere else (in case you want to recover a change later).
2. Copy `index-BACKUP.html`, rename the copy to `index.html`, and replace the broken one.
3. Start your edit again, more slowly, changing one thing at a time.

**Never edit `index-BACKUP.html` directly** — keep it untouched as your safety net.

## Questions?

Reach out to whoever built this site for you — they can usually fix a broken edit in a couple of minutes.
