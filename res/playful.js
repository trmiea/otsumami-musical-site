(function () {
    'use strict';

    const prefersReducedMotion = () =>
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function injectStyles() {
        if (document.getElementById('otsumami-playful-style')) return;
        const style = document.createElement('style');
        style.id = 'otsumami-playful-style';
        style.textContent = `
            /* Top gold scroll progress bar */
            .otsu-scroll-progress {
                position: fixed;
                top: 0;
                left: 0;
                height: 2px;
                width: 0%;
                z-index: 10040;
                background: linear-gradient(90deg, #9a7018 0%, #e0bb43 55%, #fff0b3 100%);
                box-shadow: 0 0 10px rgba(243, 215, 120, 0.75);
                pointer-events: none;
                transition: width 0.08s linear;
            }
            /* Subtle theater spotlight following cursor on cards */
            .glass-card.has-spotlight,
            .archive-card.has-spotlight,
            .next-nav-card.has-spotlight {
                background-image: radial-gradient(360px circle at var(--spot-x, -999px) var(--spot-y, -999px), rgba(224, 187, 67, 0.085), transparent 62%);
            }
            @keyframes otsuStatBounce {
                0% { transform: translateY(-2px) scale(1); }
                40% { transform: translateY(-7px) scale(1.045); }
                72% { transform: translateY(-3px) scale(0.99); }
                100% { transform: translateY(-4px) scale(1); }
            }
            .stat-item.is-playful-bounce {
                animation: otsuStatBounce 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
                border-color: rgba(243, 215, 120, 0.85) !important;
                box-shadow: 0 12px 28px rgba(0, 0, 0, 0.5), 0 0 20px rgba(224, 187, 67, 0.25);
            }
            @keyframes otsuLogoPop {
                0% { transform: scale(1) rotate(0deg); }
                45% { transform: scale(1.18) rotate(-8deg); }
                100% { transform: scale(1) rotate(0deg); }
            }
            .unified-nav .logo img.is-logo-pop {
                animation: otsuLogoPop 0.34s cubic-bezier(0.34, 1.56, 0.64, 1);
            }
            .otsu-sparkle-pop {
                position: fixed;
                pointer-events: none;
                z-index: 10050;
                font-size: 0.92rem;
                color: #f3d778;
                text-shadow: 0 0 8px rgba(243, 215, 120, 0.8);
                animation: otsuSparkleBurst 0.72s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
            @keyframes otsuSparkleBurst {
                0% { transform: translate(-50%, -50%) scale(0.45); opacity: 1; }
                100% { transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(1.1) rotate(var(--rot)); opacity: 0; }
            }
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
            .otsu-applause-float {
                position: fixed;
                pointer-events: none;
                z-index: 10060;
                font-size: 1.05rem;
                color: #f3d778;
                text-shadow: 0 0 10px rgba(224, 187, 67, 0.7);
                animation: otsuApplauseRise 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
            @keyframes otsuApplauseRise {
                0% { transform: translate(-50%, 0) scale(0.6); opacity: 0; }
                20% { opacity: 1; }
                100% { transform: translate(calc(-50% + var(--drift, 0px)), -120px) scale(1.18) rotate(var(--rot, 0deg)); opacity: 0; }
            }
            .otsu-curtain-toast {
                position: fixed;
                left: 50%;
                bottom: 28px;
                transform: translate(-50%, 16px);
                z-index: 10070;
                padding: 11px 22px;
                border-radius: 999px;
                background: rgba(14, 12, 9, 0.92);
                border: 1px solid rgba(224, 187, 67, 0.65);
                color: #f6e1a0;
                font-family: 'Cinzel', 'Noto Sans JP', sans-serif;
                font-size: 0.84rem;
                letter-spacing: 0.1em;
                box-shadow: 0 12px 32px rgba(0, 0, 0, 0.7), 0 0 24px rgba(224, 187, 67, 0.25);
                backdrop-filter: blur(10px);
                -webkit-backdrop-filter: blur(10px);
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.35s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
                white-space: nowrap;
            }
            .otsu-curtain-toast.is-visible {
                opacity: 1;
                transform: translate(-50%, 0);
            }
            footer { cursor: pointer; }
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
        toast._hideTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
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
            const dist = 28 + Math.random() * 26;
            el.style.left = x + 'px';
            el.style.top = y + 'px';
            el.style.setProperty('--tx', (Math.cos(angle) * dist).toFixed(1) + 'px');
            el.style.setProperty('--ty', (Math.sin(angle) * dist - 14).toFixed(1) + 'px');
            el.style.setProperty('--rot', ((Math.random() - 0.5) * 50).toFixed(1) + 'deg');
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 760);
        }
    }

    function triggerCurtainCall(customMsg) {
        showToast(customMsg || '✦ Encore! Otsumami Musical 👌');

        if (prefersReducedMotion()) return;
        const glyphs = ['✦', '♪', '✨', '👌', '♫'];
        const count = 30;
        for (let i = 0; i < count; i++) {
            const petal = document.createElement('span');
            petal.className = 'otsu-curtain-petal';
            petal.textContent = glyphs[i % glyphs.length];
            petal.style.left = (Math.random() * 96 + 2).toFixed(1) + 'vw';
            petal.style.fontSize = (0.85 + Math.random() * 0.75).toFixed(2) + 'rem';
            const dur = 2.2 + Math.random() * 1.4;
            const delay = Math.random() * 0.65;
            petal.style.setProperty('--dur', dur.toFixed(2) + 's');
            petal.style.setProperty('--delay', delay.toFixed(2) + 's');
            petal.style.setProperty('--drift', ((Math.random() - 0.5) * 110).toFixed(1) + 'px');
            petal.style.setProperty('--spin', ((Math.random() - 0.5) * 320).toFixed(1) + 'deg');
            document.body.appendChild(petal);
            setTimeout(() => petal.remove(), (dur + delay) * 1000 + 200);
        }
    }

    function initScrollProgressBar() {
        const bar = document.createElement('div');
        bar.className = 'otsu-scroll-progress';
        bar.setAttribute('aria-hidden', 'true');
        document.body.appendChild(bar);

        let ticking = false;
        function update() {
            ticking = false;
            const doc = document.documentElement;
            const max = doc.scrollHeight - window.innerHeight;
            const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
            bar.style.width = pct.toFixed(2) + '%';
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

        let lastBurstAt = 0;
        function bounceCard(card, x, y) {
            const now = Date.now();
            card.classList.remove('is-playful-bounce');
            void card.offsetWidth;
            card.classList.add('is-playful-bounce');
            clearTimeout(card._bounceTimer);
            card._bounceTimer = setTimeout(() => card.classList.remove('is-playful-bounce'), 480);

            if (now - lastBurstAt > 180) {
                lastBurstAt = now;
                burstSparkles(x, y, 5);
            }
        }

        statsContainer.addEventListener('pointerdown', (e) => {
            const card = e.target.closest('.stat-item');
            if (!card) return;
            bounceCard(card, e.clientX, e.clientY);
        });

        statsContainer.addEventListener('mouseover', (e) => {
            if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;
            const card = e.target.closest('.stat-item');
            if (!card || card.contains(e.relatedTarget)) return;
            const rect = card.getBoundingClientRect();
            bounceCard(card, rect.left + rect.width / 2, rect.top + 22);
        });
    }

    function initLogoCurtainCall() {
        const logoLink = document.querySelector('nav.unified-nav .logo');
        if (!logoLink) return;
        const logoImg = logoLink.querySelector('img');

        const isHomePage = /(?:^|\/)(?:main\.html|index\.html)?$/i.test(window.location.pathname);
        let tapCount = 0;
        let resetTimer = null;
        let navTimer = null;

        function popLogo(x, y) {
            if (logoImg) {
                logoImg.classList.remove('is-logo-pop');
                void logoImg.offsetWidth;
                logoImg.classList.add('is-logo-pop');
            }
            burstSparkles(x, y, 3);
        }

        logoLink.addEventListener('click', (e) => {
            const clickedImg = logoImg && (e.target === logoImg || logoImg.contains(e.target));
            if (!isHomePage && !clickedImg) {
                return;
            }

            e.preventDefault();
            clearTimeout(navTimer);
            clearTimeout(resetTimer);
            tapCount += 1;

            const rect = (logoImg || logoLink).getBoundingClientRect();
            popLogo(rect.left + rect.width / 2, rect.top + rect.height / 2);

            if (tapCount >= 5) {
                tapCount = 0;
                triggerCurtainCall();
                return;
            }

            resetTimer = setTimeout(() => {
                tapCount = 0;
            }, 1800);

            if (isHomePage) {
                if (tapCount === 1) {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            } else if (tapCount === 1) {
                navTimer = setTimeout(() => {
                    window.location.href = logoLink.getAttribute('href') || 'main.html';
                }, 380);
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
                    setTimeout(() => el.remove(), 1250);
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
        initScrollProgressBar();
        initCardSpotlight();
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
