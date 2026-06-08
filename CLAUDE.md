# Café Myrtille — Website Redesign

## Project Overview
Redesign of cafe-myrtille.com for a small, family-run house-cafe in Hachioji, suburban Tokyo.
The owner is non-technical — the site must be easy for them to understand and for us to maintain.
The aesthetic should feel warm, rustic, European-Japanese, and personal — NOT corporate or generic.

---

## Cafe Details

| Info | Details |
|------|---------|
| Name (JP) | カフェ・ミルティーユ |
| Name (EN) | Café Myrtille |
| Meaning | "Myrtille" = blueberry (French) |
| Address | 東京都八王子市大和田町1-14-17 |
| TEL/FAX | 042-642-7821 |
| Email | CafeMyrtille@outlook.jp |
| Hours | AM11:30 〜 PM5:00 (17:00) |
| Closed | 日曜・月曜・祝日 (Sun, Mon, Public Holidays) |
| Parking | 1台分 (1 space available) |
| Blog | https://trmyrtille.exblog.jp/ |
| Instagram | Not yet active — placeholder to be added when ready |

---

## Menu

### LUNCH (11:30〜15:00)
All lunch items include a drink.

**定番メニュー (Regular menu):**
- スパイシーチキンカレー (Spicy Chicken Curry)
- 焼きハンバーグカレー (Grilled Hamburg Curry)

**期間限定メニュー (Seasonal/limited menu):**
- タコライス (Taco Rice)
- ホタテの軽いクリームライス (Light Scallop Cream Rice)
- ロールキャベツ (Cabbage Roll)

※ 最新のメニューはブログをご覧ください → **must link to blog**

### CAKE
- 季節に応じた自家製ケーキやデザートをご用意しております
- Handmade seasonal cakes and desserts — changes with the season
- Wide variety shown in the PDF: parfaits, roll cakes, chiffon cake, tarts, etc.

### DRINK
- **コーヒー:** 生豆のスペシャリストとして有名な堀口氏のお店（堀口珈琲工房）の豆を使用。
  世界中の農園から収穫されたばかりのニュークロップ（新豆）を買い付けたコーヒーです。
- **紅茶:** 味わい深く飽きのこないスリランカの紅茶。ポットサービスでたっぷりお飲みいただけます。

### Special Features
- **Dog-friendly terrace/deck** — デッキはワンちゃんOKです。お散歩の途中にティータイムはいかがですか？
- **Mascot dog:** Moko (看板犬・モコ) — toy poodle
- **Events:** Concerts, flea markets, and various events — コンサートやフリーマーケットなど、色々なイベントを開催しております。
  ※ 過去のイベントはブログをご覧ください → **must link to blog**

### Access Note
- 臨時休業する事がありますのでブログをご覧ください (Temporary closures announced on blog) → **must link to blog**

---

## Owner's Layout Specification (from PDF, April 2026)

This is the owner's own wireframe — follow this structure closely.

### Navigation (top right or sticky top):
MENU | DOG | EVENT | ACCESS | CONTACT | BLOG

### Page Sections (in order, single-page scroll):

**1. HERO**
- Large full-width hero photo (the terrace view through arched windows is preferred by owner)
- Café Myrtille title + カフェ・ミルティーユ subtitle below the hero image
- Below the title: a horizontal strip of **5 sliding photos** (see slideshow spec below)

**2. ABOUT (intro text)**
- はじめまして。「カフェミルティーユ」です。小さなお店ですが、
  緑に囲まれて、のんびり過ごしていただけるお店です。
  ランチや自家製ケーキで心地良いひと時をお過ごしください。

**3. LUNCH**
- Section heading: LUNCH
- Horizontal photo strip of lunch dishes (5 photos)
- Two columns: 定番メニュー | 期間限定メニュー
- Note: ※すべてのメニューにドリンクが付きます。
- Blog link: ※ 最新のメニューはブログをご覧ください。

**4. CAKE**
- Section heading: CAKE
- Horizontal photo strip of cakes/desserts (9 photos shown in PDF)
- Note: ※ 季節に応じた自家製ケーキやデザートをご用意しております。

**5. DRINK**
- Section heading: DRINK
- Coffee description (Horiguchi Coffee)
- Tea description (Sri Lankan, pot service)

**6. DOG**
- Section heading: DOG
- Moko photo (centered, with rough/vintage frame effect matching PDF)
- Text: デッキはワンちゃんOKです / お散歩の途中にティータイムはいかがですか？

**7. EVENT**
- Section heading: EVENT
- Horizontal photo strip of event photos (6 shown in PDF: concerts, belly dance, flea market, Christmas events)
- Text: コンサートやフリーマーケットなど、色々なイベントを開催しております。
- Blog link: ※ 過去のイベントはブログをご覧ください。

**8. ACCESS**
- Section heading: ACCESS
- Embedded Google Maps (owner specifically requested this — see email request ②)
- Their custom illustrated map image (from original site) alongside Google Maps
- Address details

**9. CONTACT**
- Section heading: CONTACT
- 営業時間: 11:30〜17:00
- 住所: 東京都八王子市大和田町１－１４－１７
- TEL: 042-642-7821
- EMAIL: CafeMyrtille@outlook.jp
- 駐車場: 1台分
- 定休日: 日・月・祝日
- Note: 臨時休業する事がありますのでブログをご覧ください → link to blog

**10. BLOG**
- Section heading: BLOG
- Live RSS feed from https://trmyrtille.exblog.jp/
- Link to full blog

---

## Owner's Specific Requests (from email, April 2026)

### ① Hero Slideshow / Carousel
The owner wants the homepage photos to **slide one by one** — a full auto-playing image carousel/slideshow.
- Use Bootstrap 5's built-in Carousel component (data-bs-ride="carousel")
- Auto-advance with a cross-fade or slide transition
- The 5 photos in the bottom strip on the hero page should be the slides
- Manual prev/next controls and dot indicators
- Suggested hero slideshow images: interior, terrace, food, cake, exterior

### ② Google Maps Embed
- Embed a real Google Maps iframe in the ACCESS section
- Address: 東京都八王子市大和田町1-14-17, Hachioji, Tokyo
- To get the correct embed URL: search the address on Google Maps → Share → Embed a map → copy the iframe src
- Replace the placeholder iframe src in the ACCESS section of index.html with the real embed URL

### ③ All "See Blog" Links Must Actually Link to the Blog
Every place on the site that says "ブログをご覧ください" MUST be a clickable link to:
https://trmyrtille.exblog.jp/
These appear in: Lunch section, Event section, Access/Contact section (临时休業 note)
Use `target="_blank" rel="noopener"` so it opens in a new tab.

### ④ Email Forwarding to Smartphone
**This is NOT a website code task.** The owner wants emails sent to CafeMyrtille@outlook.jp
to also arrive on their smartphone.
**Instructions for the owner:**
1. Open Outlook.jp (or the Outlook app) and sign in to CafeMyrtille@outlook.jp
2. Go to Settings (gear icon) → View all Outlook settings → Mail → Forwarding
3. Enable forwarding and enter their personal smartphone email address
4. Save — all future emails will automatically arrive on both their computer and phone
Alternatively: install the **Microsoft Outlook app** on their iPhone/Android and sign in
with CafeMyrtille@outlook.jp — emails will push directly to the phone.

### ⑤ Instagram (Future)
The owner has not started Instagram yet. When they do, add an Instagram link/icon to the navbar
and footer. Leave a placeholder comment in the code for now.
```html
<!-- Instagram: add link here when account is created -->
<!-- <a href="https://www.instagram.com/HANDLE" target="_blank">Instagram</a> -->
```

---

## Tech Stack (CITS3403-aligned — strictly follow this)

| Layer | Choice |
|-------|--------|
| Markup | HTML5 |
| Styling | CSS3 + Bootstrap 5 (CDN) |
| Scripting | Vanilla JavaScript (ES6+) + jQuery (CDN) |
| Data fetching | AJAX (for blog RSS feed) |
| Carousel/Slideshow | Bootstrap 5 Carousel (built-in, no extra library needed) |
| Backend | **None** — 100% static, hosted on GitHub Pages |
| Database | None needed |
| Fonts | Google Fonts (Playfair Display, Lato, Noto Serif JP) |

**Do NOT use:** React, Angular, Vue, MySQL, SASS/SCSS compiler, Flask, or any backend framework.
**You MAY use:** AOS for scroll animations, lightbox for gallery, any non-core JS/CSS library.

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
├── #hero          — Full-height hero with slideshow carousel + cafe name
├── #about         — Intro text (はじめまして paragraph)
├── #menu          — LUNCH (regular + seasonal) with photo strip
├── #cake          — CAKE section with photo strip
├── #drink         — DRINK section (coffee + tea)
├── #dog           — Dog-friendly deck, Moko the mascot
├── #event         — Events (concerts, flea markets, etc.) + blog link
├── #access        — Google Maps embed + illustrated map + directions
├── #contact       — Address, hours, email, parking, closed days
├── #blog          — Latest posts from exblog (AJAX RSS feed)
└── footer         — Hours, phone, copyright, Instagram placeholder
```

---

## File Structure

```
cafe-myrtille/
├── CLAUDE.md              ← This file — always read before making changes
├── index.html             ← Main (and only) HTML file
├── CNAME                  ← For GitHub Pages custom domain (cafe-myrtille.com)
├── download-images.js     ← Script to download images from old site via browser DevTools
├── css/
│   └── style.css          ← All custom styles
├── js/
│   ├── main.js            ← Language toggle, navbar, scroll effects
│   └── blog-feed.js       ← AJAX fetcher for exblog RSS
└── images/                ← All images live flat in this folder (no subfolders)
    ├── interior1.jpg      ← Interior shot 1 — use in hero slideshow + about section
    ├── interior2.jpg      ← Interior shot 2 — use in hero slideshow
    ├── patio.jpg          ← Terrace/patio view — use in hero slideshow
    ├── outdoorseating.jpg ← Outdoor seating — use in hero slideshow / dog section
    ├── tablesetting.jpg   ← Table setting / tea — use in hero slideshow / drink section
    ├── house.jpg          ← Exterior of building — use in hero slideshow
    ├── lunch1.jpg         ← Lunch photo 1 (use in LUNCH photo strip)
    ├── lunch2.jpg         ← Lunch photo 2
    ├── lunch3.jpg         ← Lunch photo 3
    ├── lunch4.jpg         ← Lunch photo 4
    ├── lunch5.jpg         ← Lunch photo 5
    ├── desert1.jpg        ← Cake/dessert photo 1 (use in CAKE photo strip)
    ├── desert2.jpg        ← Cake/dessert photo 2
    ├── desert3.jpg        ← Cake/dessert photo 3
    ├── desert4.jpg        ← Cake/dessert photo 4
    ├── desert5.jpg        ← Cake/dessert photo 5
    ├── desert6.jpg        ← Cake/dessert photo 6
    ├── drink1.jpg         ← Drink photo 1 (use in DRINK section)
    ├── drink2.jpg         ← Drink photo 2
    ├── dog.jpg            ← Moko the mascot dog (use in DOG section)
    ├── event1.jpg         ← Event photo 1 (use in EVENT photo strip)
    ├── event2.jpg         ← Event photo 2
    ├── event3.jpg         ← Event photo 3
    ├── event4.jpg         ← Event photo 4
    ├── event5.jpg         ← Event photo 5
    └── event6.jpg         ← Event photo 6
```

**Hero slideshow image order (5 slides):**
1. `images/interior1.jpg`
2. `images/patio.jpg`
3. `images/tablesetting.jpg`
4. `images/lunch1.jpg`
5. `images/house.jpg`

---

## Language (Bilingual JP/EN)

- Default language: **Japanese** (primary audience)
- A toggle button in the navbar switches all text to English
- Implement using `data-jp` and `data-en` attributes on all text elements
- jQuery reads the toggle state and swaps text accordingly

---

## Blog RSS Feed (AJAX)

The blog lives at: https://trmyrtille.exblog.jp/
The RSS feed URL is: https://trmyrtille.exblog.jp/index.xml

**Important:** Direct browser AJAX requests to RSS feeds are blocked by CORS.
Use the free RSS-to-JSON proxy: `https://api.rss2json.com/v1/api.json?rss_url=FEED_URL`

See `js/blog-feed.js` for the implementation. Displays the 4 most recent posts as cards.

**All "see blog" links throughout the site must use:**
```html
<a href="https://trmyrtille.exblog.jp/" target="_blank" rel="noopener">ブログをご覧ください</a>
```

---

## Hosting: GitHub Pages

### Setup Steps
1. Create a public GitHub repo (suggested name: `cafe-myrtille`)
2. Push all files to the `main` branch
3. Go to repo **Settings → Pages → Source → Deploy from branch → main / root**
4. Site goes live at: `https://YOUR-USERNAME.github.io/cafe-myrtille`

### Connecting the Custom Domain (cafe-myrtille.com)
If they keep the domain registration (RECOMMENDED — only ~$10-15/year):
1. In the `CNAME` file (already in this repo), it contains: `cafe-myrtille.com`
2. In repo Settings → Pages → Custom domain: enter `cafe-myrtille.com`
3. Log in to their domain registrar and add these **A records**:
   ```
   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153
   ```
4. Also add a **CNAME record**: `www` → `YOUR-USERNAME.github.io`
5. DNS propagation takes up to 48 hours
6. In GitHub Pages settings, check "Enforce HTTPS"

---

## Domain Redirect: If They Let the Domain Expire

> ⚠️ Once a domain expires, you lose all control over it. There is NO automatic redirect.

**If they let cafe-myrtille.com expire, do this BEFORE it expires:**

### Step 1 — Upload a redirect page to the old server (while still accessible)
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

### Step 2 — Post a notice on the blog (at least 1 month before expiry)
Post on https://trmyrtille.exblog.jp/ with the new website URL.

### Step 3 — Google Search Console
If registered, submit the new URL and request re-indexing.

### Step 4 — Update listings
Update Google Maps listing, Tabelog, and any other restaurant review sites with the new URL.

### Strongly Recommended
**Keep the domain, cancel the hosting.** Domain ≈ ¥1,500/year. Hosting = free on GitHub Pages.

---

## Notes for Future Claude Sessions

- The owner does NOT need to touch code to keep the site fresh — the blog section auto-updates via AJAX
- All "ブログをご覧ください" text must be clickable links to https://trmyrtille.exblog.jp/
- Slideshow images go in `images/hero/` folder, named `slide-1.jpg` through `slide-5.jpg`
- Lunch photos go in `images/lunch/`, cake photos in `images/cake/`, event photos in `images/event/`
- When real photos arrive from the owner (via LINE), sort them into the correct subfolders
- Google Maps iframe: search address on Google Maps → Share → Embed a map → copy iframe src → paste into #access section
- Instagram: when account is created, add link in navbar and footer (placeholder comment already in code)
- Email forwarding (CafeMyrtille@outlook.jp → smartphone): Outlook Settings → Mail → Forwarding, OR install Outlook app on phone
- Run `python3 -m http.server 8000` in the project folder to preview locally before pushing to GitHub
- Always test the language toggle after any text changes
