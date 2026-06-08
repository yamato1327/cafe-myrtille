/**
 * Café Myrtille — main.js
 * Handles: navbar scroll, mobile menu, language toggle (JP/EN), AOS init, year.
 */
(function ($) {
  'use strict';

  $(document).ready(function () {

    /* ── Copyright year ──────────────────────────────────────── */
    $('#year').text(new Date().getFullYear());

    /* ── AOS (scroll animations) ─────────────────────────────── */
    AOS.init({
      duration: 700,
      once: true,
      offset: 60,
    });

    /* ── Navbar: become solid on scroll ──────────────────────── */
    var $nav = $('#mainNav');

    function updateNav() {
      if ($(window).scrollTop() > 60) {
        $nav.addClass('scrolled');
      } else {
        $nav.removeClass('scrolled');
      }
    }

    $(window).on('scroll.nav', updateNav);
    updateNav();

    /* ── Mobile menu: close when a nav link is clicked ───────── */
    $(document).on('click', '#navMenu .nav-link', function () {
      var $menu = $('#navMenu');
      if ($menu.hasClass('show')) {
        $menu.collapse('hide');
      }
    });

    /* ── Language toggle (JP ↔ EN) ───────────────────────────── */
    var lang = 'jp';
    var $toggle = $('#langToggle');

    $toggle.on('click', function () {
      lang = (lang === 'jp') ? 'en' : 'jp';

      // Update button label: show the language you can switch TO
      $toggle.text(lang === 'en' ? 'JP' : 'EN');
      $toggle.toggleClass('active', lang === 'en');

      // Swap all bilingual text nodes
      $('[data-jp][data-en]').each(function () {
        var $el  = $(this);
        var text = (lang === 'en') ? $el.data('en') : $el.data('jp');
        if (text !== undefined && text !== '') {
          $el.text(text);
        }
      });
    });

  });

})(jQuery);
