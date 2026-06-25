/* SaPS Static Site — main.js
   Handles: navbar mobile toggle, dropdown menus, hero carousel */

(function () {
  'use strict';

  /* ── Navbar ── */
  document.addEventListener('DOMContentLoaded', function () {

    // Mobile menu
    var toggle   = document.getElementById('nav-toggle');
    var mobileNav = document.getElementById('mobile-nav');
    var iconOpen  = document.getElementById('icon-menu');
    var iconClose = document.getElementById('icon-x');

    if (toggle && mobileNav) {
      toggle.addEventListener('click', function () {
        var open = mobileNav.classList.toggle('open');
        if (iconOpen)  iconOpen.style.display  = open ? 'none'  : 'block';
        if (iconClose) iconClose.style.display = open ? 'block' : 'none';
      });
    }

    // Dropdown menus
    document.querySelectorAll('.nav-dropdown').forEach(function (wrap) {
      var btn  = wrap.querySelector('.nav-dropdown-btn');
      var menu = wrap.querySelector('.dropdown-menu');
      if (!btn || !menu) return;

      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var isOpen = menu.classList.contains('open');
        closeAllDropdowns();
        if (!isOpen) {
          menu.classList.add('open');
          btn.classList.add('open');
        }
      });
    });

    document.addEventListener('click', closeAllDropdowns);

    function closeAllDropdowns() {
      document.querySelectorAll('.dropdown-menu').forEach(function (m) { m.classList.remove('open'); });
      document.querySelectorAll('.nav-dropdown-btn').forEach(function (b) { b.classList.remove('open'); });
    }

    // Active link highlighting
    var path = window.location.pathname.replace(/\/index\.html$/, '/');
    document.querySelectorAll('[data-nav-href]').forEach(function (el) {
      var href = el.getAttribute('data-nav-href');
      if (!href) return;
      var norm = href.replace(/\/index\.html$/, '/');
      if (norm === '/' && (path === '/' || path === '' || path.endsWith('/index.html'))) {
        el.classList.add('active');
      } else if (norm !== '/' && path.indexOf(norm) === 0) {
        el.classList.add('active');
      }
    });

    // Hero carousel
    initHero();

    // Contact form
    initContactForm();

    // Smooth-scroll for in-page hash links
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href').slice(1);
        var target = document.getElementById(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  });

  /* ── Hero Carousel ── */
  function initHero() {
    var slides = document.querySelectorAll('.hero-bg-slide');
    var dots   = document.querySelectorAll('.hero-dot');
    var badge  = document.getElementById('hero-badge-text');
    var title  = document.getElementById('hero-title');
    var desc   = document.getElementById('hero-desc');
    var ctaBtn = document.getElementById('hero-cta-btn');

    if (!slides.length) return;

    var heroData = [
      {
        badge: "Sierra Leone's National Payment Infrastructure",
        title: "Connecting Sierra Leone's Financial Ecosystem",
        desc:  "SaPS enables seamless interbank transfers, mobile wallet interoperability, and secure payment processing for all financial institutions in Sierra Leone.",
        cta: { label: "Learn About SaPS", href: "about.html" }
      },
      {
        badge: "Real-Time, Nationwide, Always On",
        title: "Empowering Every Sierra Leonean with Instant Payments",
        desc:  "From alias-based transfers to QR payments and bulk disbursements, SaPS powers the rails that move money instantly across banks and wallets nationwide.",
        cta: { label: "Explore Our Services", href: "services.html" }
      }
    ];

    var current = 0;

    function goTo(index) {
      slides.forEach(function (s, i) {
        s.classList.toggle('active', i === index);
      });
      dots.forEach(function (d, i) {
        d.classList.toggle('active', i === index);
      });
      if (badge)  badge.textContent  = heroData[index].badge;
      if (title)  title.textContent  = heroData[index].title;
      if (desc)   desc.textContent   = heroData[index].desc;
      if (ctaBtn) {
        ctaBtn.textContent = heroData[index].cta.label;
        ctaBtn.href        = heroData[index].cta.href;
      }
      current = index;
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () { goTo(i); });
    });

    var interval = setInterval(function () {
      goTo((current + 1) % heroData.length);
    }, 6000);

    goTo(0);
  }

  /* ── Contact Form ── */
  function initContactForm() {
    var form       = document.getElementById('contact-form');
    var successBox = document.getElementById('contact-success');
    var resetBtn   = document.getElementById('contact-reset');
    var submitBtn  = document.getElementById('contact-submit');

    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Sending…'; }
      setTimeout(function () {
        form.style.display = 'none';
        if (successBox) successBox.classList.add('show');
      }, 900);
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        form.style.display = 'block';
        if (successBox) successBox.classList.remove('show');
        if (submitBtn)  { submitBtn.disabled = false; submitBtn.textContent = 'Send Message'; }
      });
    }
  }

})();
