(function () {
    'use strict';

    const prefersReducedMotion = () =>
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function injectStyles() {
        if (document.getElementById('otsumami-playful-style')) return;
        const style = document.createElement('style');
        style.id = 'otsumami-playful-style';
        style.textContent = `
            /* Smooth stage curtain fade on page entry/exit */
            body {
                animation: otsuStageEnter 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
            }
            body.is-stage-leaving {
                opacity: 0;
                transition: opacity 0.22s ease;
            }
            @keyframes otsuStageEnter {
                from { opacity: 0; }
                to { opacity: 1; }
            }

            /* Subtle cinema vignette over background video */
            body::before {
                content: "";
                position: fixed;
                inset: 0;
                pointer-events: none;
                z-index: -1;
                background: radial-gradient(ellipse at 50% 35%, transparent 45%, rgba(0, 0, 0, 0.52) 100%);
            }

            /* Unified gold shimmer on hero titles across all pages */
            .hero-title {
                background: linear-gradient(110deg, #f3e6c8 18%, #fff6d6 45%, #d4af37 64%, #f3e6c8 88%) !important;
                background-size: 240% auto !important;
                -webkit-background-clip: text !important;
                -webkit-text-fill-color: transparent !important;
                animation: otsuHeroShimmer 7.5s linear infinite;
            }
            @keyframes otsuHeroShimmer {
                0% { background-position: 0% center; }
                100% { background-position: 240% center; }
            }

            /* Scrolled navbar refinement */
            nav.unified-nav {
                transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
            }
            nav.unified-nav.is-scrolled {
                background: rgba(6, 6, 6, 0.86);
                border-bottom-color: rgba(224, 187, 67, 0.36);
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.55);
            }

            /* Top gold scroll progress bar */
            .otsu-scroll-progress {
                position: fixed;
                top: 0;
                left: 0;
                height: 2px;
                width: 0%;
                z-index: 10040;
                background: linear-gradient(90deg, #9a7018 0%, #e0bb43 55%, #fff0b3 100%);
                box-shadow: 0 0 10px rgba(243, 215, 120, 0.7);
                pointer-events: none;
                transition: width 0.08s linear;
            }

            /* Subtle theater spotlight following cursor on cards */
            .glass-card.has-spotlight,
            .archive-card.has-spotlight,
            .next-nav-card.has-spotlight {
                background-image: radial-gradient(380px circle at var(--spot-x, -999px) var(--spot-y, -999px), rgba(224, 187, 67, 0.075), transparent 64%);
            }

            /* Refined horizontal rail edge mask (subtle cue that more songs exist) */
            .song-list,
            .song-rail {
                -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 10px, #000 calc(100% - 26px), transparent 100%);
                mask-image: linear-gradient(to right, transparent 0%, #000 10px, #000 calc(100% - 26px), transparent 100%);
            }

            /* Pulsing live dot for next-stage pill */
            .otsu-live-dot {
                display: inline-block;
                width: 7px;
                height: 7px;
                border-radius: 50%;
                background: #ffe58f;
                box-shadow: 0 0 8px rgba(255, 229, 143, 0.9);
                animation: otsuLivePulse 2.2s ease-in-out infinite;
                flex-shrink: 0;
            }
            @keyframes otsuLivePulse {
                0%, 100% { opacity: 1; transform: scale(1); }
                50% { opacity: 0.45; transform: scale(0.78); }
            }

            /* Stat card bounce */
            @keyframes otsuStatBounce {
                0% { transform: translateY(-2px) scale(1); }
                40% { transform: translateY(-7px) scale(1.04); }
                72% { transform: translateY(-3px) scale(0.99); }
                100% { transform: translateY(-4px) scale(1); }
            }
            .stat-item.is-playful-bounce {
                animation: otsuStatBounce 0.42s cubic-bezier(0.34, 1.56, 0.64, 1);
                border-color: rgba(243, 215, 120, 0.85) !important;
                box-shadow: 0 12px 28px rgba(0, 0, 0, 0.5), 0 0 20px rgba(224, 187, 67, 0.22);
            }

            /* Logo pop */
            @keyframes otsuLogoPop {
                0% { transform: scale(1) rotate(0deg); }
                45% { transform: scale(1.16) rotate(-8deg); }
                100% { transform: scale(1) rotate(0deg); }
            }
            .unified-nav .logo img.is-logo-pop {
                animation: otsuLogoPop 0.34s cubic-bezier(0.34, 1.56, 0.64, 1);
            }

            /* Tactile sparkles (only on click/tap) */
            .otsu-sparkle-pop {
                position: fixed;
                pointer-events: none;
                z-index: 10050;
                font-size: 0.9rem;
                color: #f3d778;
                text-shadow: 0 0 8px rgba(243, 215, 120, 0.8);
                animation: otsuSparkleBurst 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
            @keyframes otsuSparkleBurst {
                0% { transform: translate(-50%, -50%) scale(0.45); opacity: 1; }
                100% { transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(1.08) rotate(var(--rot)); opacity: 0; }
            }

            /* Curtain call petals */
            .otsu-curtain-petal {
                position: fixed;
                top: -32px;
                pointer-events: none;
                z-index: 10060;
                color: #f3d778;
                text-shadow: 0 0 10px rgba(224, 187, 67, 0.75);
                animation: otsuCurtainFall var(--dur, 2.8s) cubic-bezier(0.22, 0.61, 0.36, 1) var(--delay, 0s) forwards;
            }
            @keyframes otsuCurtainFall {
                0% { transform: translate3d(0, 0, 0) rotate(0deg) scale(0.8); opacity: 0; }
                12% { opacity: 1; }
                85% { opacity: 0.9; }
                100% { transform: translate3d(var(--drift, 30px), 108vh, 0) rotate(var(--spin, 220deg)) scale(1.05); opacity: 0; }
            }

            /* Footer applause particles */
            .otsu-applause-float {
                position: fixed;
                pointer-events: none;
                z-index: 10060;
                font-size: 1.02rem;
                color: #f3d778;
                text-shadow: 0 0 10px rgba(224, 187, 67, 0.7);
                animation: otsuApplauseRise 1.15s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
            @keyframes otsuApplauseRise {
                0% { transform: translate(-50%, 0) scale(0.6); opacity: 0; }
                20% { opacity: 1; }
                100% { transform: translate(calc(-50% + var(--drift, 0px)), -110px) scale(1.15) rotate(var(--rot, 0deg)); opacity: 0; }
            }

            /* Refined floating toast */
            .otsu-curtain-toast {
                position: fixed;
                left: 50%;
                bottom: 28px;
                transform: translate(-50%, 16px);
                z-index: 10070;
                padding: 10px 22px;
                border-radius: 999px;
                background: rgba(12, 10, 8, 0.92);
                border: 1px solid rgba(224, 187, 67, 0.62);
                color: #f6e1a0;
                font-family: 'Cinzel', 'Noto Sans JP', sans-serif;
                font-size: 0.82rem;
                letter-spacing: 0.1em;
                box-shadow: 0 12px 32px rgba(0, 0, 0, 0.72), 0 0 22px rgba(224, 187, 67, 0.22);
                backdrop-filter: blur(12px);
                -webkit-backdrop-filter: blur(12px);
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.32s ease, transform 0.32s cubic-bezier(0.16, 1, 0.3, 1);
                white-space: nowrap;
            }
            .otsu-curtain-toast.is-visible {
                opacity: 1;
                transform: translate(-50%, 0);
            }
            footer {
                cursor: pointer;
                transition: color 0.25s ease;
            }
            footer:hover { color: #b5a37f; }

            @media (prefers-reduced-motion: reduce) {
                body, .hero-title, .otsu-live-dot { animation: none !important; }
                .otsu-scroll-progress { transition: none; }
            }
        `;
        document.head.appendChild(style);
    }

    function showToast(message) {
        let toast = document.getElementById('otsu-curtain-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'otsu-curtain-toast';
            toast.className = 'otsu-curtain-toast';
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        requestAnimationFrame(() => toast.classList.add('is-visible'));
        clearTimeout(toast._hideTimer);
        toast._hideTimer = setTimeout(() => toast.classList.remove('is-visible'), 2500);
    }

    function burstSparkles(x, y, count) {
        if (prefersReducedMotion()) return;
        const glyphs = ['✦', '♪', '✨', '👌'];
        const total = count || 5;
        for (let i = 0; i < total; i++) {
            const el = document.createElement('span');
            el.className = 'otsu-sparkle-pop';
            el.textContent = glyphs[i % glyphs.length];
            const angle = (Math.PI * 2 * i) / total + (Math.random() - 0.5) * 0.45;
            const dist = 26 + Math.random() * 24;
            el.style.left = x + 'px';
            el.style.top = y + 'px';
            el.style.setProperty('--tx', (Math.cos(angle) * dist).toFixed(1) + 'px');
            el.style.setProperty('--ty', (Math.sin(angle) * dist - 12).toFixed(1) + 'px');
            el.style.setProperty('--rot', ((Math.random() - 0.5) * 48).toFixed(1) + 'deg');
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 740);
        }
    }

    function triggerCurtainCall(customMsg) {
        showToast(customMsg || '✦ Encore! Otsumami Musical 👌');

        if (prefersReducedMotion()) return;
        const glyphs = ['✦', '♪', '✨', '👌', '♫'];
        const count = 28;
        for (let i = 0; i < count; i++) {
            const petal = document.createElement('span');
            petal.className = 'otsu-curtain-petal';
            petal.textContent = glyphs[i % glyphs.length];
            petal.style.left = (Math.random() * 96 + 2).toFixed(1) + 'vw';
            petal.style.fontSize = (0.84 + Math.random() * 0.72).toFixed(2) + 'rem';
            const dur = 2.2 + Math.random() * 1.3;
            const delay = Math.random() * 0.6;
            petal.style.setProperty('--dur', dur.toFixed(2) + 's');
            petal.style.setProperty('--delay', delay.toFixed(2) + 's');
            petal.style.setProperty('--drift', ((Math.random() - 0.5) * 100).toFixed(1) + 'px');
            petal.style.setProperty('--spin', ((Math.random() - 0.5) * 300).toFixed(1) + 'deg');
            document.body.appendChild(petal);
            setTimeout(() => petal.remove(), (dur + delay) * 1000 + 200);
        }
    }

    function initPageTransitions() {
        if (prefersReducedMotion()) return;
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href]');
            if (!link) return;
            if (link.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            if (link.closest('nav.unified-nav .logo')) return;
            const href = link.getAttribute('href') || '';
            if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:')) return;
            if (!/\.html(?:$|[?#])/i.test(href)) return;

            e.preventDefault();
            document.body.classList.add('is-stage-leaving');
            setTimeout(() => {
                window.location.href = href;
            }, 200);
        });
        window.addEventListener('pageshow', () => {
            document.body.classList.remove('is-stage-leaving');
        });
    }

    function initScrollProgressAndNav() {
        const bar = document.createElement('div');
        bar.className = 'otsu-scroll-progress';
        bar.setAttribute('aria-hidden', 'true');
        document.body.appendChild(bar);
        const nav = document.querySelector('nav.unified-nav');

        let ticking = false;
        function update() {
            ticking = false;
            const doc = document.documentElement;
            const max = doc.scrollHeight - window.innerHeight;
            const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
            bar.style.width = pct.toFixed(2) + '%';
            if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 24);
        }
        window.addEventListener('scroll', () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        }, { passive: true });
        update();
    }

    function initCardSpotlight() {
        if (prefersReducedMotion()) return;
        if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;

        document.addEventListener('pointermove', (e) => {
            const card = e.target.closest('.glass-card, .archive-card, .next-nav-card');
            if (!card) return;
            const rect = card.getBoundingClientRect();
            card.classList.add('has-spotlight');
            card.style.setProperty('--spot-x', (e.clientX - rect.left).toFixed(1) + 'px');
            card.style.setProperty('--spot-y', (e.clientY - rect.top).toFixed(1) + 'px');
        }, { passive: true });
    }

    function initMagneticButtons() {
        if (prefersReducedMotion()) return;
        if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;

        const selector = '.btn-gold, .btn-gold-outline, .hero-quick-pill';
        let activeBtn = null;

        document.addEventListener('pointermove', (e) => {
            const btn = e.target.closest(selector);
            if (activeBtn && activeBtn !== btn) {
                activeBtn.style.transform = '';
                activeBtn = null;
            }
            if (!btn) return;
            activeBtn = btn;
            const rect = btn.getBoundingClientRect();
            const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 4;
            const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 3;
            btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px, 0)`;
        }, { passive: true });

        document.addEventListener('pointerleave', () => {
            if (activeBtn) {
                activeBtn.style.transform = '';
                activeBtn = null;
            }
        });
    }

    function initMicroTiltCards() {
        if (prefersReducedMotion()) return;
        if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;

        let tilted = null;
        document.addEventListener('pointermove', (e) => {
            const card = e.target.closest('#vol9-song-list .song-item, #stats-container .stat-item');
            if (tilted && tilted !== card) {
                tilted.style.transform = '';
                tilted = null;
            }
            if (!card) return;
            tilted = card;
            const rect = card.getBoundingClientRect();
            const rx = (((e.clientY - rect.top) / rect.height) - 0.5) * -5;
            const ry = (((e.clientX - rect.left) / rect.width) - 0.5) * 5;
            card.style.transform = `perspective(700px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        }, { passive: true });

        document.addEventListener('pointerout', (e) => {
            if (tilted && !tilted.contains(e.relatedTarget)) {
                tilted.style.transform = '';
                tilted = null;
            }
        });
    }

    function initCtaSparkles() {
        document.addEventListener('pointerdown', (e) => {
            const btn = e.target.closest('.btn-gold, .btn-gold-outline, .hero-quick-pill');
            if (!btn) return;
            burstSparkles(e.clientX, e.clientY, 4);
        });
    }

    function initHomeStatsPlayfulness() {
        const statsContainer = document.getElementById('stats-container');
        if (!statsContainer) return;

        statsContainer.addEventListener('pointerdown', (e) => {
            const card = e.target.closest('.stat-item');
            if (!card) return;
            card.classList.remove('is-playful-bounce');
            void card.offsetWidth;
            card.classList.add('is-playful-bounce');
            clearTimeout(card._bounceTimer);
            card._bounceTimer = setTimeout(() => card.classList.remove('is-playful-bounce'), 450);
            burstSparkles(e.clientX, e.clientY, 5);
        });
    }

    function initLogoCurtainCall() {
        const logoLink = document.querySelector('nav.unified-nav .logo');
        if (!logoLink) return;
        const logoImg = logoLink.querySelector('img');

        const isHomePage = /(?:^|\/)(?:main\.html|index\.html)?$/i.test(window.location.pathname);

        function popLogo(x, y) {
            if (logoImg) {
                logoImg.classList.remove('is-logo-pop');
                void logoImg.offsetWidth;
                logoImg.classList.add('is-logo-pop');
            }
            burstSparkles(x, y, 5);
        }

        logoLink.addEventListener('click', (e) => {
            const clickedImg = logoImg && (e.target === logoImg || logoImg.contains(e.target));
            if (!isHomePage && !clickedImg) {
                return;
            }

            e.preventDefault();
            const rect = (logoImg || logoLink).getBoundingClientRect();
            popLogo(rect.left + rect.width / 2, rect.top + rect.height / 2);
            triggerCurtainCall();

            if (isHomePage && window.scrollY > 40) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }

    function initFooterApplause() {
        const footer = document.querySelector('footer');
        if (!footer) return;
        let claps = 0;
        footer.addEventListener('click', (e) => {
            claps += 1;
            const glyphs = ['👏', '✦', '♪', '👌'];
            if (!prefersReducedMotion()) {
                for (let i = 0; i < 6; i++) {
                    const el = document.createElement('span');
                    el.className = 'otsu-applause-float';
                    el.textContent = glyphs[i % glyphs.length];
                    el.style.left = (e.clientX + (Math.random() - 0.5) * 90).toFixed(1) + 'px';
                    el.style.top = (e.clientY - 10).toFixed(1) + 'px';
                    el.style.setProperty('--drift', ((Math.random() - 0.5) * 60).toFixed(1) + 'px');
                    el.style.setProperty('--rot', ((Math.random() - 0.5) * 35).toFixed(1) + 'deg');
                    document.body.appendChild(el);
                    setTimeout(() => el.remove(), 1200);
                }
            }
            if (claps >= 3) {
                claps = 0;
                triggerCurtainCall('👏 Standing Ovation! 👌');
            } else {
                showToast('👏 Bravo!');
            }
        });
    }

    function initSecretKeyword() {
        let buffer = '';
        document.addEventListener('keydown', (e) => {
            if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
            if (e.key && e.key.length === 1) {
                buffer = (buffer + e.key.toLowerCase()).slice(-8);
                if (buffer === 'otsumami') {
                    buffer = '';
                    triggerCurtainCall('✦ Secret Encore! Otsumami Musical 👌');
                }
            }
        });
    }

    function init() {
        injectStyles();
        initPageTransitions();
        initScrollProgressAndNav();
        initCardSpotlight();
        initMagneticButtons();
        initMicroTiltCards();
        initCtaSparkles();
        initHomeStatsPlayfulness();
        initLogoCurtainCall();
        initFooterApplause();
        initSecretKeyword();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
