/**
 * ============================================================
 *  Café Myrtille — Image Downloader Script
 * ============================================================
 *
 *  HOW TO USE:
 *  1. Open Chrome and go to: http://www.cafe-myrtille.com/main/profile.html
 *  2. Press F12 to open DevTools
 *  3. Click the "Console" tab
 *  4. Paste this ENTIRE script and press Enter
 *  5. Chrome will download all images into your Downloads folder
 *     with the exact filenames needed for the new website.
 *  6. Move all downloaded files into your  cafe-myrtille/images/  folder.
 *
 *  Note: Chrome may ask you to "Allow" multiple downloads — click Allow.
 * ============================================================
 */

const images = [
  // --- Hero & About Section ---
  { url: 'http://www.cafe-myrtille.com/main/photo/profile004.jpg', save: 'hero.jpg' },
  { url: 'http://www.cafe-myrtille.com/main/photo/profile003.jpg', save: 'interior.jpg' },
  { url: 'http://www.cafe-myrtille.com/main/photo/profile005.jpg', save: 'terrace.jpg' },

  // --- Menu: Lunch ---
  { url: 'http://www.cafe-myrtille.com/main/photo/hamburg.jpeg',   save: 'curry.jpg' },
  { url: 'http://www.cafe-myrtille.com/main/photo/hamburg.jpeg',   save: 'hamburg.jpg' },

  // --- Menu: Sweets ---
  { url: 'http://www.cafe-myrtille.com/main/photo/menu003.jpg',    save: 'chiffon.jpg' },
  { url: 'http://www.cafe-myrtille.com/main/photo/menu002.jpg',    save: 'chocolate-cake.jpg' },
  { url: 'http://www.cafe-myrtille.com/main/photo/info005.jpg',    save: 'cookies.jpg' },

  // --- Menu: Tea Time ---
  { url: 'http://www.cafe-myrtille.com/main/photo/menu004.jpg',    save: 'tea.jpg' },

  // --- Dog Section ---
  { url: 'http://www.cafe-myrtille.com/main/images/img_dog/Dog_Photo_index_02.gif', save: 'moko.jpg' },

  // --- Gallery ---
  { url: 'http://www.cafe-myrtille.com/main/photo/profile003.jpg', save: 'gallery-1.jpg' },
  { url: 'http://www.cafe-myrtille.com/main/photo/profile002.jpg', save: 'gallery-2.jpg' },
  { url: 'http://www.cafe-myrtille.com/main/photo/profile006.jpg', save: 'gallery-3.jpg' },
  { url: 'http://www.cafe-myrtille.com/main/photo/menu004.jpg',    save: 'gallery-4.jpg' },
  { url: 'http://www.cafe-myrtille.com/main/photo/profile004.jpg', save: 'gallery-5.jpg' },
  { url: 'http://www.cafe-myrtille.com/main/photo/menu002.jpg',    save: 'gallery-6.jpg' },

  // --- Extras ---
  { url: 'http://www.cafe-myrtille.com/main/photo/info007.jpg',    save: 'concert.jpg' },
  { url: 'http://www.cafe-myrtille.com/main/photo/profile001.jpg', save: 'blueberry.jpg' },
  { url: 'http://www.cafe-myrtille.com/main/photo/profile002.jpg', save: 'cake.jpg' },
];

// Deduplicate by URL so we don't download the same file twice
const unique = [];
const seen = new Set();
for (const img of images) {
  if (!seen.has(img.url)) {
    seen.add(img.url);
    unique.push(img);
  }
}

// Download each image with a small delay between each
// to avoid triggering Chrome's popup blocker
let delay = 0;
let count = 0;

for (const { url, save } of unique) {
  setTimeout(() => {
    fetch(url)
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.blob();
      })
      .then(blob => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = save;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        count++;
        console.log(`✓ Downloaded: ${save}`);
      })
      .catch(err => console.error(`✗ Failed: ${save} — ${err.message}`));
  }, delay);
  delay += 600; // 600ms between each download
}

console.log(`Starting download of ${unique.length} images. Watch your Downloads folder!`);
