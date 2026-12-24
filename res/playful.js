(function () {
    'use strict';

    const prefersReducedMotion = () =>
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function injectStyles() {
        if (document.getElementById('otsumami-playful-style')) return;
        const style = document.createElement('style');
        style.id = 'otsumami-playful-style';
        style.textContent = `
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
        `;
        document.head.appendChild(style);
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

    function triggerCurtainCall() {
        let toast = document.getElementById('otsu-curtain-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'otsu-curtain-toast';
            toast.className = 'otsu-curtain-toast';
            document.body.appendChild(toast);
        }
        toast.textContent = '✦ Encore! Otsumami Musical 👌';
        requestAnimationFrame(() => toast.classList.add('is-visible'));
        clearTimeout(toast._hideTimer);
        toast._hideTimer = setTimeout(() => toast.classList.remove('is-visible'), 2800);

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

    function init() {
        injectStyles();
        initHomeStatsPlayfulness();
        initLogoCurtainCall();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
