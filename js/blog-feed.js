/**
 * Café Myrtille — blog-feed.js
 * Fetches the latest posts from the exblog RSS feed via rss2json
 * and renders them as cards in the #blog-posts container.
 *
 * Why rss2json? Direct browser AJAX to RSS URLs is blocked by CORS.
 * rss2json is a free proxy that converts RSS → JSON with CORS headers.
 *
 * Blog URL:   https://trmyrtille.exblog.jp/
 * RSS URL:    https://trmyrtille.exblog.jp/index.xml
 * API URL:    https://api.rss2json.com/v1/api.json?rss_url=...
 */

(function ($) {
  'use strict';

  const BLOG_RSS_URL  = 'https://trmyrtille.exblog.jp/index.xml';
  const API_ENDPOINT  = 'https://api.rss2json.com/v1/api.json';
  const MAX_POSTS     = 4;   // number of posts to display
  const EXCERPT_LEN   = 120; // characters for the excerpt

  /**
   * Strip HTML tags from a string
   */
  function stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  }

  /**
   * Truncate a string to maxLen characters, appending "…" if cut
   */
  function truncate(str, maxLen) {
    const clean = stripHtml(str).trim();
    if (clean.length <= maxLen) return clean;
    return clean.slice(0, maxLen).trimEnd() + '…';
  }

  /**
   * Format a date string into a readable format
   * e.g. "2025-12-01 10:00:00" → "December 1, 2025" or "2025年12月1日"
   */
  function formatDate(dateStr) {
    const d = new Date(dateStr);
    if (isNaN(d)) return dateStr;
    // Use Japanese locale by default (matches the blog language)
    return d.toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  /**
   * Build a single blog card HTML string
   */
  function buildCard(item) {
    const title   = item.title   || '(タイトルなし)';
    const link    = item.link    || '#';
    const date    = formatDate(item.pubDate || '');
    const excerpt = truncate(item.description || item.content || '', EXCERPT_LEN);
    const img     = item.thumbnail || item.enclosure?.link || null;

    const imgHtml = img
      ? `<div class="blog-card-img-wrap"><img src="${img}" alt="" loading="lazy" /></div>`
      : '';

    return `
      <div class="col-sm-6 col-lg-3" data-aos="fade-up">
        <div class="blog-card">
          ${imgHtml}
          <div class="blog-card-body">
            <p class="blog-date">${date}</p>
            <h4 class="blog-title">${title}</h4>
            ${excerpt ? `<p class="blog-excerpt">${excerpt}</p>` : ''}
            <a href="${link}" target="_blank" rel="noopener" class="blog-read-more">
              続きを読む →
            </a>
          </div>
        </div>
      </div>`;
  }

  /**
   * Main: fetch and render posts
   */
  function loadBlogPosts() {
    $.ajax({
      url: API_ENDPOINT,
      method: 'GET',
      dataType: 'json',
      data: {
        rss_url: BLOG_RSS_URL,
        count:   MAX_POSTS,
        api_key: '',   // Free tier works without a key (up to 10 req/min)
      },
      success: function (data) {
        const $container = $('#blog-posts');

        if (!data || data.status !== 'ok' || !data.items || data.items.length === 0) {
          showError($container);
          return;
        }

        const posts = data.items.slice(0, MAX_POSTS);
        const html  = posts.map(buildCard).join('');

        $container.html(html);

        // Refresh AOS so newly injected elements animate
        AOS.refresh();
      },
      error: function () {
        showError($('#blog-posts'));
      },
    });
  }

  /**
   * Show a friendly error message if the feed fails to load
   */
  function showError($container) {
    $container.html(`
      <div class="col-12 blog-error">
        <p>ブログの読み込みに失敗しました。<br>
           <a href="https://trmyrtille.exblog.jp/" target="_blank" rel="noopener">
             ブログを直接ご覧ください →
           </a>
        </p>
      </div>
    `);
  }

  // Run when DOM is ready
  $(document).ready(function () {
    loadBlogPosts();
  });

})(jQuery);
