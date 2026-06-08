# Café Myrtille — Website Redesign

## Project Overview
Redesign of cafe-myrtille.com for a small, family-run house-cafe in Hachioji, suburban Tokyo.
The owner is non-technical — the site must be easy for them to understand and for us to maintain.
The aesthetic should feel warm, rustic, European-Japanese, and personal — NOT corporate or generic.

---

## Cafe Details (from original site)

| Info | Details |
|------|---------|
| Name (JP) | カフェ・ミルティーユ |
| Name (EN) | Café Myrtille |
| Meaning | "Myrtille" = blueberry (French) |
| Address | 東京都八王子市大和田町1-14-17 |
| TEL/FAX | 042-642-7821 |
| Hours | AM11:30 〜 PM5:00 |
| Closed | 日曜・月曜・祝日 (Sun, Mon, Public Holidays) |
| Blog | https://trmyrtille.exblog.jp/ |

### Menu
**Lunch Time: 11:30〜15:00**
- スパイシーチキンカレー (Spicy Chicken Curry) — with salad & drink
- 焼きハンバーグカレー (Grilled Hamburg Curry) — with salad & drink
- Seasonal specials posted on the blog

**Sweets:**
- 旬の素材を使った手作りスイーツ (Seasonal handmade sweets)
- メイプルシフォンケーキ (Maple Chiffon Cake)
- スノーボウル cookies

**Tea Time: 14:00〜17:00**
- Coffee: Specialty Horiguchi Coffee (堀口氏/珈琲工房ホリグチ) — new-crop beans from global farms
- Tea: Sri Lankan pot-service tea — Dimbula (ディンブラ) & Ruhuna (ルフナ)

### Special Features
- **Dog-friendly terrace/deck** — dogs welcome during walks!
- **Mascot dog:** Moko (看板犬・モコ) — toy poodle
- **Concerts:** Violin concerts and events on the anniversary and at Christmas
- **Anniversary cakes:** Previously offered, currently discontinued (※現在は承っておりません)

### Access
**By car:** Exit Hachioji IC (Chuo Expressway) → Route 16 bypass toward Yokohama → Turn left at Toyota dealership
**By bus:** JR Hachioji Station North Exit or Keio Hachioji Station West Exit → Bus toward Toyota/Hino → Get off at 大和田2丁目 bus stop → 2-minute walk

---

## Tech Stack (CITS3403-aligned — strictly follow this)

| Layer | Choice |
|-------|--------|
| Markup | HTML5 |
| Styling | CSS3 + Bootstrap 5 (CDN) |
| Scripting | Vanilla JavaScript (ES6+) + jQuery (CDN) |
| Data fetching | AJAX (for blog RSS feed) |
| Backend | **None** — 100% static, hosted on GitHub Pages |
| Database | None needed |
| Fonts | Google Fonts (Playfair Display, Lato, Noto Serif JP) |

**Do NOT use:** React, Angular, Vue, MySQL, SASS/SCSS compiler, Flask (not needed), or any backend framework.
**You MAY use:** Any JS/CSS library for non-core features (e.g., lightbox for gallery, AOS for scroll animations).

---

## Design Direction

### Colour Palette
```css
--cream:       #F9F6F0;   /* main background */
--warm-white:  #FFFDF9;   /* cards, sections */
--espresso:    #2A1F14;   /* headings, dark text */
--latte:       #8B6B3D;   /* primary accent (warm brown) */
--sage:        #7A9B7F;   /* secondary accent (soft green) */
--gold:        #C4964A;   /* highlights, borders */
--light-cream: #F2EDE3;   /* alternating section backgrounds */
```

### Typography
- **English headings:** Playfair Display (serif, elegant)
- **English body:** Lato (clean, readable)
- **Japanese:** Noto Serif JP (warm, traditional feel)
- Mix both scripts naturally — this is a bilingual site

### Overall Feel
- Warm, natural, homey — like walking into a European-style Japanese house
- Soft shadows, rounded corners, natural textures
- Avoid anything that feels cold, techy, or corporate
- Subtle scroll animations (AOS library is fine)
- Responsive — mobile-first

---

## Site Structure (Single Page with Anchor Links)

```
index.html
├── #hero          — Full-height hero with cafe photo + name + hours badge
├── #about         — Story of the cafe, bilingual, "myrtille = blueberry"
├── #menu          — Lunch / Sweets / Tea Time sections
├── #dog           — Dog-friendly deck, Moko the mascot
├── #info          — Events (concerts), special notes
├── #blog          — Latest posts from exblog (AJAX RSS feed)
├── #access        — Address, directions, embedded Google Map
└── footer         — Hours, phone, copyright
```

---

## File Structure

```
cafe-myrtille/
├── CLAUDE.md          ← This file — always read before making changes
├── index.html         ← Main (and only) HTML file
├── CNAME              ← For GitHub Pages custom domain
├── css/
│   └── style.css      ← All custom styles
├── js/
│   ├── main.js        ← Language toggle, navbar, scroll effects
│   └── blog-feed.js   ← AJAX fetcher for exblog RSS
└── images/
    └── (cafe photos — replace placeholder filenames when real images are provided)
```

---

## Language (Bilingual JP/EN)

- Default language: **Japanese** (primary audience)
- A toggle button in the navbar switches all text to English
- Implement using `data-jp` and `data-en` attributes on all text elements
- jQuery reads the toggle state and swaps text accordingly
- Example pattern:
```html
<p data-jp="ゆっくりしたお時間をお過ごしください。"
   data-en="Please enjoy your time here."></p>
```
```js
$('[data-jp]').text(function() { return $(this).data('jp'); }); // default
// On toggle:
$('[data-jp]').text(function() { return $(this).data(lang); });
```

---

## Blog RSS Feed (AJAX)

The blog lives at: https://trmyrtille.exblog.jp/
The RSS feed URL is likely: https://trmyrtille.exblog.jp/index.xml

**Important:** Direct browser AJAX requests to RSS feeds are blocked by CORS.
Use the free RSS-to-JSON proxy: `https://api.rss2json.com/v1/api.json?rss_url=FEED_URL`

See `js/blog-feed.js` for the implementation. Displays the 4 most recent posts as cards
with the post title, date, and a short excerpt.

---

## Hosting: GitHub Pages

### Setup Steps
1. Create a public GitHub repo (suggested name: `cafe-myrtille`)
2. Push all files to the `main` branch
3. Go to repo **Settings → Pages → Source → Deploy from branch → main / root**
4. Site goes live at: `https://YOUR-USERNAME.github.io/cafe-myrtille`

### Connecting the Custom Domain (cafe-myrtille.com)
If they keep the domain registration (RECOMMENDED — only ~$10-15/year):
1. In the `CNAME` file (already in this repo), write: `cafe-myrtille.com`
2. In repo Settings → Pages → Custom domain: enter `cafe-myrtille.com`
3. Log in to their domain registrar (whoever they pay each month)
4. In DNS settings, add/update these **A records** pointing to GitHub Pages:
   ```
   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153
   ```
5. Also add a **CNAME record**: `www` → `YOUR-USERNAME.github.io`
6. DNS propagation takes up to 48 hours
7. In GitHub Pages settings, check "Enforce HTTPS"

Result: cafe-myrtille.com still works, but is now hosted for FREE on GitHub Pages.
They only pay for the domain registration (~$10-15/year), not hosting.

---

## Domain Redirect: If They Let the Domain Expire

> ⚠️ Once a domain expires and is not renewed, you lose all control over it.
> There is NO automatic way to redirect traffic from an expired domain.
> The domain may be purchased by someone else (domain squatters).

**If they decide to let cafe-myrtille.com expire, do this BEFORE it expires:**

### Step 1 — While you still have server/domain access
If they still have FTP/file access to the old server, upload a simple redirect page:
```html
<!DOCTYPE html>
<html>
<head>
  <meta http-equiv="refresh" content="0; url=https://YOUR-USERNAME.github.io/cafe-myrtille">
  <title>Café Myrtille — Redirecting...</title>
</head>
<body>
  <p>This page has moved. <a href="https://YOUR-USERNAME.github.io/cafe-myrtille">Click here</a>.</p>
</body>
</html>
```
This buys time while Google re-indexes the new URL.

### Step 2 — Notify customers through the blog
Post on https://trmyrtille.exblog.jp/ with the new website URL at least 1 month before the domain expires.

### Step 3 — Google Search Console
If the site is registered in Google Search Console, submit the new URL and request re-indexing.
If not registered, skip this step — it will naturally re-index within weeks/months.

### Step 4 — Social media / word of mouth
Update any social profiles, Google Maps listing (if they have one), and restaurant review sites (Tabelog, etc.)
with the new URL.

### Strongly Recommended Alternative
**Keep the domain, cancel the hosting.** Domain registration is cheap (~1,500円/year).
Hosting costs are what they're really paying for. GitHub Pages = free hosting. Best of both worlds.

---

## Notes for Future Claude Sessions
- The owner does NOT need to touch code to keep the site fresh — the blog section auto-updates via AJAX
- If adding new photos: replace placeholder `<img>` src attributes in index.html with real image paths in `images/`
- Menu items may change seasonally — update the menu section in index.html
- The anniversary cake section was discontinued — it's included as a historical note in the Info section only if it fits; otherwise omit
- Always test the language toggle after any text changes
- Run `python3 -m http.server 8000` in the project folder to preview locally before pushing to GitHub
