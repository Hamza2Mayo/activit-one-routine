# ACTIVIT ONE Routine — Chrome Extension

A small, honest utility for ACTIVIT ONE users: it shows today's step of the
monthly routine and lets the user tick it off. No account, no tracking, no
data leaves the device.

Privacy policy: [PRIVACY.md](PRIVACY.md)

## What it does (v1.1.0)
- Toolbar badge shows the routine day: **D1** on the 1st of the month, **D2+** after.
- Click the icon: today's step, with a checkbox.
  - **Day 1, once a month:** ACTIVIT-D — full 20 mL bottle, with a meal
    (vitamin D3 200,000 IU + vitamin K2 1,000 mcg MK-7).
  - **From Day 2:** ACTIVIT B12 — 1 chewable before breakfast
    (methylcobalamin 1,000 mcg); ACTIVIT Multivitamin — 1 tablet after
    breakfast (24 nutrients).
- **Daily reminder:** a notification every morning at a time the user
  picks (default 08:00, can be switched off) — the extension reminds the
  user instead of waiting to be opened.
- **Next Day 1 countdown:** shows the date of the next ACTIVIT-D day and
  how many days away it is, so the monthly dose is never missed.
- **Month progress:** "X of Y days done this month" bar, a streak count,
  and a 14-day history strip. A **Mark all done for today** button ticks
  the whole day off in one tap.
- Includes the 95 ng/mL caution line and links to the ACTIVIT ONE product
  page, the routine FAQs and the health blog.
- Checkboxes, the reminder time and the reminder switch are saved per date
  in `chrome.storage.local` only.

## Test it (load unpacked)
1. Open `chrome://extensions` in Chrome, switch on **Developer mode**.
2. Click **Load unpacked** and pick this folder.
3. Click the toolbar icon — the popup shows today's step.

## Publish it (Chrome Web Store)
1. Register as a Chrome Web Store developer at
   https://chrome.google.com/webstore/devconsole — one-time **$5 fee**,
   paid with a Google account.
2. In the dashboard, **Add new item** and upload
   `activit-one-routine-extension.zip` (built from this folder).
3. Fill the listing from `store-listing.md` (title, summary, description,
   category: Lifestyle, language: English).
4. Upload `store-screenshot-1280x800.png` as the store screenshot
   (1280x800; at least one screenshot is required).
5. Privacy policy: the listing asks for a privacy-policy URL. The text in
   `store-listing.md` is ready — it needs hosting as a page (e.g. a simple
   page on iamactivit.com) before submission.
6. Submit for review — usually takes a few days.

## The link this creates
The store listing has a website field. Set it to
`https://iamactivit.com` (or the product page) and the listing links back to
the ACTIVIT site. The extension itself also links to the product page, the
FAQ page and the blog. That is the backlink the reel's method is built on —
a real, useful extension listed on a Google property, not a hollow listing.
