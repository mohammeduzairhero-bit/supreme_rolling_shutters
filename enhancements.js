/* Supreme Rolling Shutters — progressive enhancements
   Safe DOM decorations that do not depend on the main app logic.
   Loaded before script.js (both deferred). */
(function () {
    'use strict';

    /* ── failsafe: never trap visitors behind the preloader ── */
    var failSafe = setTimeout(function () {
        var p = document.getElementById('preloader');
        if (p && p.style.display !== 'none' && !p.classList.contains('pl-done')) {
            p.style.display = 'none';
            document.querySelectorAll('.hero-year,.hero-h1,.hero-sub,.hero-cta-row,.hero-stats').forEach(function (e) {
                e.style.opacity = 1; e.style.transform = 'none';
            });
            if (typeof window.__startHero === 'function') window.__startHero();
        }
    }, 5000);
    window.addEventListener('supreme:ready', function () { clearTimeout(failSafe); });

    /* ── lazy-load images ── */
    document.querySelectorAll('img').forEach(function (i) {
        if (!i.hasAttribute('loading') && !i.closest('#hero')) i.loading = 'lazy';
        i.decoding = 'async';
    });

    /* ── tel: links for phone numbers ── */
    var callTel = document.querySelector('.callout-tel');
    if (callTel) callTel.innerHTML = '<a href="tel:+919894861777">📞 98948 61777</a>';
    var fp = document.querySelector('.footer-phone');
    if (fp) fp.innerHTML = '<a href="tel:+919894861777">98948 61777</a> &nbsp;|&nbsp; <a href="tel:+919486321681">94863 21681</a>';

    /* ── floating call button ── */
    var call = document.createElement('a');
    call.id = 'call-float'; call.href = 'tel:+919894861777'; call.title = 'Call us';
    call.setAttribute('aria-label', 'Call Supreme Rolling Shutters');
    call.innerHTML = '<i class="fas fa-phone-alt" aria-hidden="true"></i>';
    document.body.appendChild(call);

    /* ── custom cursor class (fine pointer, motion allowed) ── */
    try {
        var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (fine && !calm) document.body.classList.add('has-cursor');
    } catch (e) { /* ignore */ }

    /* ── mobile menu ── */
    var nav = document.getElementById('navbar') || document.querySelector('nav');
    var menu = document.createElement('div');
    menu.id = 'mobile-menu';
    menu.setAttribute('aria-hidden', 'true');
    document.body.appendChild(menu);

    var burger = document.createElement('button');
    burger.type = 'button'; burger.className = 'nav-burger';
    burger.setAttribute('aria-label', 'Open menu');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-controls', 'mobile-menu');
    burger.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';
    if (nav) nav.appendChild(burger);

    function buildMenu() {
        menu.innerHTML = '';
        var links = document.querySelectorAll('.nav-links a');
        links.forEach(function (a) {
            var l = document.createElement('a');
            l.href = a.getAttribute('href');
            l.textContent = a.textContent.trim();
            if (a.classList.contains('nav-cta')) l.className = 'nav-cta';
            l.addEventListener('click', function () { setMenu(false); });
            menu.appendChild(l);
        });
        /* language switch inside the mobile menu */
        var row = document.createElement('div');
        row.className = 'mobile-lang';
        row.setAttribute('role', 'group');
        row.setAttribute('aria-label', 'Language');
        [['en', 'English'], ['ta', 'தமிழ்']].forEach(function (pair) {
            var b = document.createElement('button');
            b.type = 'button'; b.className = 'lang-btn'; b.dataset.lang = pair[0]; b.textContent = pair[1];
            b.addEventListener('click', function () {
                if (typeof window.switchLang === 'function') window.switchLang(pair[0]);
                buildMenu();
                setMenu(true);
            });
            row.appendChild(b);
        });
        menu.appendChild(row);
        syncLangButtons();
    }
    function syncLangButtons() {
        var lang = 'en';
        try { lang = localStorage.getItem('supreme-lang') || 'en'; } catch (e) { }
        menu.querySelectorAll('.lang-btn').forEach(function (b) {
            b.classList.toggle('active', b.dataset.lang === lang);
        });
    }
    function setMenu(open) {
        if (open) { buildMenu(); }
        menu.classList.toggle('open', open);
        menu.setAttribute('aria-hidden', open ? 'false' : 'true');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        burger.innerHTML = open ? '<i class="fas fa-times" aria-hidden="true"></i>' : '<i class="fas fa-bars" aria-hidden="true"></i>';
        document.body.style.overflow = open ? 'hidden' : '';
        if (open) { var first = menu.querySelector('a'); if (first) first.focus(); }
    }
    burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth > 1080 && menu.classList.contains('open')) setMenu(false); });

    /* ── accessible FAQ (keyboard + aria) ── */
    document.querySelectorAll('.faq-q').forEach(function (q) {
        q.setAttribute('role', 'button');
        q.setAttribute('tabindex', '0');
        q.setAttribute('aria-expanded', 'false');
        q.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); q.click(); }
        });
    });
    /* keep aria-expanded in sync whenever an item opens/closes */
    document.querySelectorAll('.faq-item').forEach(function (item) {
        new MutationObserver(function () {
            var q = item.querySelector('.faq-q');
            if (q) q.setAttribute('aria-expanded', item.classList.contains('open') ? 'true' : 'false');
        }).observe(item, { attributes: true, attributeFilter: ['class'] });
    });

    /* ── keyboard support for district nodes on the service map ── */
    document.querySelectorAll('.map-node').forEach(function (node) {
        node.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); node.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
        });
    });

    /* ── SUPREME SHUTTER MOTION SYSTEM (inline SVG stage) ── */
    function bootMotion() {
        var stage = document.getElementById('main-shutter-img');
        if (!stage || stage.dataset.motionReady === '1') return;
        stage.dataset.motionReady = '1';
        var curtain = stage.querySelector('.shutter-curtain');
        var label = document.getElementById('shutter-motion-label');
        var buttons = stage.querySelectorAll('[data-motion]');
        if (!curtain) return;

        function setMotion(mode) {
            stage.classList.remove('is-auto', 'is-open', 'is-closed');
            stage.classList.add(mode === 'open' ? 'is-open' : mode === 'close' ? 'is-closed' : 'is-auto');
            buttons.forEach(function (btn) {
                var active = btn.dataset.motion === mode;
                btn.classList.toggle('active', active);
                btn.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
            var ta = window.SupremeI18n && window.SupremeI18n.lang === 'ta';
            var txt = mode === 'open' ? (ta ? 'ஷட்டர் திறந்தது' : 'SHUTTER OPEN')
                : mode === 'close' ? (ta ? 'ஷட்டர் மூடப்பட்டது' : 'SHUTTER CLOSED')
                    : (ta ? 'தானியங்கி காட்சி' : 'AUTO DEMONSTRATION');
            if (label) label.textContent = txt;
        }
        window.SupremeStage = { setMotion: setMotion };
        buttons.forEach(function (btn) { btn.addEventListener('click', function () { setMotion(btn.dataset.motion); }); });
        setMotion('auto');
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootMotion, { once: true });
    else bootMotion();

    window.SupremeEnhance = { setMenu: setMenu, buildMenu: buildMenu };
})();
