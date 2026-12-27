(function () {
    'use strict';

    const prefersReducedMotion = () =>
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const VOL9_SONGS = [
        { title: "It's Only", work: "Back to the Future", url: "https://www.youtube.com/watch?v=mIOTupHeqIk" },
        { title: "スパカリ", work: "メリー・ポピンズ", url: "https://www.youtube.com/watch?v=2Yq9Ebipbb8" },
        { title: "我ら息絶えし者ども", work: "エリザベート", url: "https://www.youtube.com/watch?v=3tn7jBJHf9I" },
        { title: "(合唱)方舟", work: "木下牧子", url: "https://www.youtube.com/watch?v=j8sdVBHYtK8" },
        { title: "Welcome to the rock", work: "Come From Away", url: "https://www.youtube.com/watch?v=iM_V7jxY1zI" },
        { title: "Wand Dance", work: "ハリー・ポッターと呪いの子", url: "https://www.youtube.com/watch?v=jViplYpkKwc" },
        { title: "ちいかわ映画メドレー", work: "ちいかわ", url: "https://www.youtube.com/watch?v=Tz7hdJ5wsyY" },
        { title: "ニホンノミカタ", work: "矢島美容室", url: "https://www.youtube.com/watch?v=-tYi4cNhQZw" },
        { title: "私じゃダメかしら？", work: "マドモアゼル・モーツァルト", url: "https://www.youtube.com/watch?v=XFYEaV12D8g" },
        { title: "私は何も譲らない", work: "ミュージカル『黒執事』", url: "https://www.youtube.com/watch?v=agH1ivswCFg" },
        { title: "ゾクゾク", work: "ファントムシータ", url: "https://www.youtube.com/watch?v=H-1oG5U0NAo" },
        { title: "恋してる", work: "ヘラクレス", url: "https://www.youtube.com/watch?v=LDT--4pqtqs" },
        { title: "popular", work: "ウィキッド", url: "https://www.youtube.com/watch?v=vDuBWmYBCwE" },
        { title: "ダンシング・クイーン", work: "マンマ・ミーア！", url: "https://www.youtube.com/watch?v=QRoWiTcO7dk" },
        { title: "MoonNightのせいにして", work: "アイドルマスター SideM", url: "https://www.youtube.com/watch?v=2cxrGQ1q7ZU" },
        { title: "今を生きる", work: "Play a Life", url: "https://www.youtube.com/watch?v=7HIMyuK_WNQ" },
        { title: "カフェ樂園", work: "≠ME", url: "https://www.youtube.com/watch?v=vA5O8Pq9j44" },
        { title: "That's Life", work: "Frank Sinatra", url: "https://www.youtube.com/watch?v=avU2aarQUiU" },
        { title: "Bop to Top", work: "ハイスクール・ミュージカル", url: "https://www.youtube.com/watch?v=5gnZIwJJrEM" },
        { title: "扉開けて", work: "アナと雪の女王", url: "https://www.youtube.com/watch?v=I2zZkpJ30TM" },
        { title: "Take a hint", work: "Victorious", url: "https://www.youtube.com/watch?v=2ps7pKBv6WY" },
        { title: "ナッシング", work: "コーラスライン", url: "https://www.youtube.com/watch?v=t1RkYJaG9bo" }
    ];

    function extractYouTubeId(url) {
        if (!url) return null;
        if (/youtube\.com\/(results|playlist|channel|@)/i.test(url)) return null;
        const m = String(url).match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|shorts\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
        return m ? m[1] : null;
    }

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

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

            /* Lightbox modal controls (site buttons are unified in res/tokens.css) */
            .otsu-lb-btn {
                background: rgba(14, 12, 9, 0.82);
                color: #fff3cc;
                border: 1px solid rgba(235, 198, 96, 0.65);
                font-weight: 600;
            }
            .otsu-lb-btn:hover:not(:disabled) {
                background: linear-gradient(135deg, #fff1ba 0%, #e8be4a 100%);
                color: #141008;
                border-color: #fff5d1;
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

            /* Nav search button (desktop & mobile) */
            .otsu-nav-right-controls {
                display: flex;
                align-items: center;
                gap: 14px;
            }
            .otsu-search-trigger {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                height: 34px;
                padding: 0 11px;
                border-radius: 999px;
                border: 1px solid rgba(194, 154, 91, 0.4);
                background: rgba(18, 16, 12, 0.55);
                color: #e8d099;
                cursor: pointer;
                font-family: 'Noto Sans JP', sans-serif;
                font-size: 0.78rem;
                transition: all 0.22s ease;
            }
            .otsu-search-trigger:hover {
                border-color: #f3d778;
                background: rgba(194, 154, 91, 0.2);
                color: #fff;
            }
            .otsu-search-trigger svg {
                width: 15px;
                height: 15px;
                stroke: currentColor;
                fill: none;
                stroke-width: 2;
                stroke-linecap: round;
                stroke-linejoin: round;
            }
            .otsu-search-kbd {
                font-family: 'Cinzel', sans-serif;
                font-size: 0.65rem;
                color: #a89778;
                border: 1px solid rgba(194, 154, 91, 0.3);
                border-radius: 4px;
                padding: 1px 5px;
                letter-spacing: 0.04em;
            }
            @media (max-width: 768px) {
                .otsu-search-kbd { display: none; }
                .otsu-search-trigger { padding: 0 9px; height: 32px; }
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

            /* Refined horizontal rail edge mask */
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

            /* Theater Lightbox Modal */
            .otsu-modal-backdrop {
                position: fixed;
                inset: 0;
                z-index: 10100;
                background: rgba(4, 4, 4, 0.84);
                backdrop-filter: blur(14px);
                -webkit-backdrop-filter: blur(14px);
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 18px;
                box-sizing: border-box;
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.25s ease;
            }
            .otsu-modal-backdrop.is-open {
                opacity: 1;
                pointer-events: auto;
            }
            .otsu-lightbox-panel {
                width: 100%;
                max-width: 920px;
                background: rgba(14, 12, 10, 0.96);
                border: 1px solid rgba(224, 187, 67, 0.42);
                border-radius: 18px;
                overflow: hidden;
                box-shadow: 0 24px 64px rgba(0, 0, 0, 0.85), 0 0 36px rgba(194, 154, 91, 0.16);
                transform: translateY(14px) scale(0.98);
                transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .otsu-modal-backdrop.is-open .otsu-lightbox-panel {
                transform: translateY(0) scale(1);
            }
            .otsu-lightbox-head {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 12px;
                padding: 14px 18px;
                border-bottom: 1px solid rgba(194, 154, 91, 0.22);
            }
            .otsu-lightbox-meta {
                min-width: 0;
                display: flex;
                flex-direction: column;
                gap: 2px;
            }
            .otsu-lightbox-vol {
                font-family: 'Cinzel', serif;
                font-size: 0.72rem;
                color: #c29a5b;
                letter-spacing: 0.12em;
                text-transform: uppercase;
            }
            .otsu-lightbox-title {
                font-size: 1rem;
                font-weight: 700;
                color: #fff;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .otsu-lightbox-close {
                width: 34px;
                height: 34px;
                border-radius: 50%;
                border: 1px solid rgba(255, 255, 255, 0.18);
                background: rgba(255, 255, 255, 0.06);
                color: #ddd;
                font-size: 0.95rem;
                cursor: pointer;
                flex-shrink: 0;
                transition: all 0.2s ease;
            }
            .otsu-lightbox-close:hover {
                background: rgba(224, 187, 67, 0.25);
                border-color: #f3d778;
                color: #fff;
            }
            .otsu-lightbox-video {
                position: relative;
                width: 100%;
                padding-bottom: 56.25%;
                background: #000;
            }
            .otsu-lightbox-video iframe {
                position: absolute;
                inset: 0;
                width: 100%;
                height: 100%;
                border: none;
            }
            .otsu-lightbox-foot {
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 10px;
                padding: 12px 18px;
                border-top: 1px solid rgba(194, 154, 91, 0.2);
            }
            .otsu-lb-nav {
                display: inline-flex;
                align-items: center;
                gap: 8px;
            }
            .otsu-lb-btn {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                padding: 6px 14px;
                border-radius: 999px;
                border: 1px solid rgba(194, 154, 91, 0.45);
                background: rgba(194, 154, 91, 0.12);
                color: #f3d778 !important;
                font-size: 0.8rem;
                font-weight: 600;
                text-decoration: none;
                cursor: pointer;
                transition: all 0.2s ease;
            }
            .otsu-lb-btn:hover:not(:disabled) {
                background: linear-gradient(135deg, #e0bb43, #c29a5b);
                color: #0a0a0a !important;
                border-color: #f3d778;
                opacity: 1;
            }
            .otsu-lb-btn:disabled {
                opacity: 0.35;
                cursor: not-allowed;
            }

            /* Global Song Search Modal (Vol.1-9) */
            .otsu-search-panel {
                width: 100%;
                max-width: 640px;
                max-height: 82vh;
                display: flex;
                flex-direction: column;
                background: rgba(14, 12, 10, 0.96);
                border: 1px solid rgba(224, 187, 67, 0.45);
                border-radius: 18px;
                overflow: hidden;
                box-shadow: 0 24px 64px rgba(0, 0, 0, 0.88), 0 0 36px rgba(194, 154, 91, 0.16);
                transform: translateY(-10px) scale(0.98);
                transition: transform 0.26s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .otsu-modal-backdrop.is-open .otsu-search-panel {
                transform: translateY(0) scale(1);
            }
            .otsu-search-head {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 14px 18px;
                border-bottom: 1px solid rgba(194, 154, 91, 0.24);
                transition: border-bottom-color 0.25s ease;
            }
            .otsu-search-head:focus-within {
                border-bottom-color: rgba(243, 215, 120, 0.75);
            }
            .otsu-search-input {
                flex: 1;
                min-width: 0;
                width: 100%;
                background: transparent;
                border: none;
                outline: none !important;
                color: #fff;
                font-family: 'Noto Sans JP', sans-serif;
                font-size: 1rem;
                letter-spacing: 0.03em;
            }
            .otsu-search-input:focus,
            .otsu-search-input:focus-visible,
            .archive-search-input:focus,
            .archive-search-input:focus-visible {
                outline: none !important;
            }
            .otsu-search-input::placeholder { color: #8c7e65; }
            .otsu-search-body {
                overflow-y: auto;
                padding: 12px 14px 16px;
                flex: 1;
            }
            .otsu-search-chips {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
                padding: 6px 4px 10px;
            }
            .otsu-search-chip {
                padding: 5px 12px;
                border-radius: 999px;
                border: 1px solid rgba(194, 154, 91, 0.4);
                background: rgba(194, 154, 91, 0.1);
                color: #e8d099;
                font-size: 0.78rem;
                cursor: pointer;
                transition: all 0.2s ease;
            }
            .otsu-search-chip:hover,
            .otsu-search-chip.is-active {
                background: #e0bb43;
                color: #0a0a0a;
                border-color: #f3d778;
                font-weight: 700;
            }
            .otsu-search-status {
                font-size: 0.74rem;
                color: #9e8f75;
                padding: 0 6px 8px;
                letter-spacing: 0.05em;
            }
            .otsu-search-item {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 12px;
                padding: 10px 12px;
                border-radius: 10px;
                color: inherit;
                text-decoration: none;
                cursor: pointer;
                transition: background 0.18s ease, transform 0.18s ease;
            }
            .otsu-search-item:hover {
                background: rgba(194, 154, 91, 0.15);
                transform: translateX(3px);
                opacity: 1;
            }
            .otsu-search-item-main {
                min-width: 0;
                display: flex;
                flex-direction: column;
                gap: 2px;
            }
            .otsu-search-item-title {
                color: #fff;
                font-size: 0.92rem;
                font-weight: 600;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .otsu-search-item-sub {
                color: #bfa97a;
                font-size: 0.76rem;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .otsu-search-badge {
                font-family: 'Cinzel', serif;
                font-size: 0.68rem;
                font-weight: 700;
                color: #f3d778;
                border: 1px solid rgba(194, 154, 91, 0.45);
                background: rgba(194, 154, 91, 0.12);
                border-radius: 999px;
                padding: 2px 9px;
                flex-shrink: 0;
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
                z-index: 10150;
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
                z-index: 10160;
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
                z-index: 10160;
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
                z-index: 10170;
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

            /* Refined horizontal scroll rails: edge fade blur + slim gold scrollbar */
            .yt-grid,
            #vol9-song-list,
            .song-rail,
            .special-album-rail,
            .ranking-rail,
            .cat-video-rail,
            .awards-grid,
            .chart-scroll {
                --rail-fade-size: 44px;
                scroll-padding-inline: 12px;
                scrollbar-width: thin;
                scrollbar-color: rgba(194, 154, 91, 0.38) transparent;
            }
            .yt-grid::-webkit-scrollbar,
            #vol9-song-list::-webkit-scrollbar,
            .song-rail::-webkit-scrollbar,
            .special-album-rail::-webkit-scrollbar,
            .ranking-rail::-webkit-scrollbar,
            .cat-video-rail::-webkit-scrollbar,
            .awards-grid::-webkit-scrollbar,
            .chart-scroll::-webkit-scrollbar {
                height: 4px;
            }
            .yt-grid::-webkit-scrollbar-track,
            #vol9-song-list::-webkit-scrollbar-track,
            .song-rail::-webkit-scrollbar-track,
            .special-album-rail::-webkit-scrollbar-track,
            .ranking-rail::-webkit-scrollbar-track,
            .cat-video-rail::-webkit-scrollbar-track,
            .awards-grid::-webkit-scrollbar-track,
            .chart-scroll::-webkit-scrollbar-track {
                background: rgba(255, 255, 255, 0.04);
                border-radius: 99px;
            }
            .yt-grid::-webkit-scrollbar-thumb,
            #vol9-song-list::-webkit-scrollbar-thumb,
            .song-rail::-webkit-scrollbar-thumb,
            .special-album-rail::-webkit-scrollbar-thumb,
            .ranking-rail::-webkit-scrollbar-thumb,
            .cat-video-rail::-webkit-scrollbar-thumb,
            .awards-grid::-webkit-scrollbar-thumb,
            .chart-scroll::-webkit-scrollbar-thumb {
                background: rgba(194, 154, 91, 0.42);
                border-radius: 99px;
            }
            .yt-grid::-webkit-scrollbar-thumb:hover,
            #vol9-song-list::-webkit-scrollbar-thumb:hover,
            .song-rail::-webkit-scrollbar-thumb:hover,
            .special-album-rail::-webkit-scrollbar-thumb:hover,
            .ranking-rail::-webkit-scrollbar-thumb:hover,
            .cat-video-rail::-webkit-scrollbar-thumb:hover,
            .awards-grid::-webkit-scrollbar-thumb:hover,
            .chart-scroll::-webkit-scrollbar-thumb:hover {
                background: #e0bb43;
            }
            [data-rail-fade="right"] {
                -webkit-mask-image: linear-gradient(to right, #000 0, #000 calc(100% - var(--rail-fade-size)), transparent 100%);
                mask-image: linear-gradient(to right, #000 0, #000 calc(100% - var(--rail-fade-size)), transparent 100%);
            }
            [data-rail-fade="left"] {
                -webkit-mask-image: linear-gradient(to right, transparent 0, #000 var(--rail-fade-size), #000 100%);
                mask-image: linear-gradient(to right, transparent 0, #000 var(--rail-fade-size), #000 100%);
            }
            [data-rail-fade="both"] {
                -webkit-mask-image: linear-gradient(to right, transparent 0, #000 var(--rail-fade-size), #000 calc(100% - var(--rail-fade-size)), transparent 100%);
                mask-image: linear-gradient(to right, transparent 0, #000 var(--rail-fade-size), #000 calc(100% - var(--rail-fade-size)), transparent 100%);
            }
            [data-rail-fade="none"] {
                -webkit-mask-image: none;
                mask-image: none;
            }
            @media (max-width: 640px) {
                .yt-grid,
                #vol9-song-list,
                .song-rail,
                .special-album-rail,
                .ranking-rail,
                .cat-video-rail,
                .awards-grid,
                .chart-scroll {
                    --rail-fade-size: 32px;
                }
                footer {
                    padding: 36px 16px !important;
                    line-height: 1.7;
                }
            }

            /* Global tactile & visual refinement */
            a, button {
                -webkit-tap-highlight-color: rgba(224, 187, 67, 0.18);
            }
            ::selection {
                background: rgba(224, 187, 67, 0.32);
                color: #fff;
            }
            a:focus-visible,
            button:focus-visible {
                outline: 2px solid rgba(243, 215, 120, 0.72);
                outline-offset: 2px;
            }
            #archive-floating-bar,
            #report-floating-bar,
            #vol9-floating-bar {
                bottom: calc(18px + env(safe-area-inset-bottom, 0px));
            }

            /* Subtle stage footlight highlight on cards & tactile tap */
            .glass-card,
            .archive-card,
            .next-nav-card {
                box-shadow: inset 0 1px 0 rgba(255, 244, 214, 0.14);
            }
            .next-nav-card:active,
            .archive-pill-btn:active,
            .otsu-search-chip:active,
            .search-chip:active,
            .jump-pill:active,
            .otsu-lb-btn:active {
                transform: scale(0.96);
            }

            /* Random Encore chip accent */
            .otsu-search-chip.is-random,
            .search-chip.is-random {
                background: linear-gradient(135deg, rgba(224, 187, 67, 0.22), rgba(194, 154, 91, 0.08));
                border-color: rgba(243, 215, 120, 0.62);
                color: #f3d778;
                font-weight: 700;
            }
            .otsu-search-chip.is-random:hover,
            .search-chip.is-random:hover {
                background: linear-gradient(135deg, #f3d778, #c29a5b);
                color: #0a0a0a;
            }

            /* Subtle one-shot gold shimmer on section headings */
            @keyframes otsuHeadingShimmer {
                0% { filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.55)); }
                45% { filter: drop-shadow(0 0 14px rgba(243, 215, 120, 0.55)); }
                100% { filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.55)); }
            }
            .otsu-heading-glint {
                animation: otsuHeadingShimmer 1.15s cubic-bezier(0.22, 1, 0.36, 1) 1;
            }

            /* Ambient floating golden stage dust (subtle theater atmosphere) */
            .otsu-stage-dust {
                position: fixed;
                inset: 0;
                pointer-events: none;
                z-index: 0;
                overflow: hidden;
            }
            .otsu-dust-mote {
                position: absolute;
                bottom: -16px;
                width: var(--sz, 3px);
                height: var(--sz, 3px);
                border-radius: 50%;
                background: radial-gradient(circle, rgba(255, 240, 185, 0.95) 0%, rgba(224, 187, 67, 0.25) 60%, transparent 100%);
                box-shadow: 0 0 8px rgba(243, 215, 120, 0.45);
                opacity: 0;
                animation: otsuDustFloat var(--dur, 14s) linear infinite;
                animation-delay: var(--del, 0s);
            }
            @keyframes otsuDustFloat {
                0% { transform: translate3d(0, 0, 0) scale(0.7); opacity: 0; }
                15% { opacity: var(--op, 0.38); }
                85% { opacity: var(--op, 0.32); }
                100% { transform: translate3d(var(--dx, 24px), -105vh, 0) scale(1.1); opacity: 0; }
            }

            /* Glossy sheen sweep on video/song thumbnails on hover */
            .song-card-thumb,
            .thumb-wrap,
            .yt-card-media {
                position: relative;
            }
            .song-item:hover .song-card-thumb img,
            .award-card:hover .award-thumb,
            .rank-card:hover .rank-thumb {
                filter: brightness(1.06);
            }

            /* Cinematic subpage Hero cue & caption (matching Home) */
            .hero-sub-caption {
                font-family: 'Cinzel', serif;
                font-size: clamp(0.66rem, 2.6vw, 0.82rem);
                letter-spacing: 0.2em;
                color: #c9b280;
                text-transform: uppercase;
                margin: -4px 0 22px;
                opacity: 0.9;
                line-height: 1.5;
            }
            @media (max-width: 640px) {
                .hero-sub-caption { letter-spacing: 0.12em; margin: -2px 0 18px; }
            }
            .subpage-scroll-cue {
                position: absolute;
                bottom: calc(20px + env(safe-area-inset-bottom, 0px));
                left: 50%;
                transform: translateX(-50%);
                display: inline-flex;
                flex-direction: column;
                align-items: center;
                gap: 8px;
                color: #c9b280 !important;
                text-decoration: none;
                font-family: 'Cinzel', serif;
                font-size: 0.68rem;
                letter-spacing: 0.24em;
                text-transform: uppercase;
                opacity: 0.82;
                transition: opacity 0.35s ease, color 0.25s ease, transform 0.35s ease;
                z-index: 2;
            }
            .subpage-scroll-cue.is-hidden,
            .scroll-indicator.is-hidden {
                opacity: 0 !important;
                pointer-events: none;
            }
            .subpage-scroll-cue:hover { opacity: 1; color: #f3d778 !important; }
            .subpage-scroll-cue::after {
                content: "";
                width: 1px;
                height: 28px;
                background: linear-gradient(180deg, #f3d778, transparent);
                animation: subScrollLine 2s ease-in-out infinite;
            }
            @keyframes subScrollLine {
                0%, 100% { transform: scaleY(0.65); opacity: 0.45; transform-origin: top; }
                50% { transform: scaleY(1); opacity: 1; transform-origin: top; }
            }

            /* Final luxury polish: living hero gold sheen, nav hairline, next-nav shimmer, KPI stagger */
            header .hero-title {
                background-image: linear-gradient(120deg, #f8f2e4 0%, #e0bb43 32%, #fff8dc 50%, #c29a5b 72%, #f8f2e4 100%) !important;
                background-size: 220% auto !important;
                animation: otsuHeroGoldSheen 8.5s ease-in-out infinite;
            }
            @keyframes otsuHeroGoldSheen {
                0%, 100% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
            }

            nav.unified-nav.is-scrolled::after {
                content: "";
                position: absolute;
                left: 0;
                right: 0;
                bottom: 0;
                height: 1px;
                background: linear-gradient(90deg, transparent, rgba(243, 215, 120, 0.52), transparent);
                pointer-events: none;
            }

            .next-nav-card {
                position: relative;
                overflow: hidden;
            }
            .next-nav-card::before {
                content: "";
                position: absolute;
                inset: 0;
                background: linear-gradient(115deg, transparent 32%, rgba(255, 240, 185, 0.14) 50%, transparent 68%);
                transform: translateX(-115%);
                transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
                pointer-events: none;
            }
            .next-nav-card:hover::before {
                transform: translateX(115%);
            }

            .kpi-card {
                animation: otsuKpiRise 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
            }
            .kpi-card:nth-child(1) { animation-delay: 0.04s; }
            .kpi-card:nth-child(2) { animation-delay: 0.1s; }
            .kpi-card:nth-child(3) { animation-delay: 0.16s; }
            .kpi-card:nth-child(4) { animation-delay: 0.22s; }
            @keyframes otsuKpiRise {
                from { opacity: 0; transform: translateY(14px) scale(0.97); }
                to { opacity: 1; transform: translateY(0) scale(1); }
            }

            @media (prefers-reduced-motion: reduce) {
                header .hero-title, .kpi-card { animation: none !important; }
                .otsu-stage-dust { display: none !important; }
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

    /* ==========================================
       THEATER LIGHTBOX PLAYER
    ========================================== */
    let lightboxState = { items: [], index: 0 };
    let lightboxEl = null;

    function ensureLightbox() {
        if (lightboxEl) return lightboxEl;
        const wrap = document.createElement('div');
        wrap.className = 'otsu-modal-backdrop';
        wrap.id = 'otsu-theater-lightbox';
        wrap.innerHTML = `
            <div class="otsu-lightbox-panel" role="dialog" aria-modal="true" aria-label="動画プレイヤー">
                <div class="otsu-lightbox-head">
                    <div class="otsu-lightbox-meta">
                        <span class="otsu-lightbox-vol" id="otsu-lb-vol"></span>
                        <span class="otsu-lightbox-title" id="otsu-lb-title"></span>
                    </div>
                    <button type="button" class="otsu-lightbox-close" id="otsu-lb-close" aria-label="閉じる">✕</button>
                </div>
                <div class="otsu-lightbox-video" id="otsu-lb-video"></div>
                <div class="otsu-lightbox-foot">
                    <div class="otsu-lb-nav">
                        <button type="button" class="otsu-lb-btn" id="otsu-lb-prev">‹ 前の曲</button>
                        <button type="button" class="otsu-lb-btn" id="otsu-lb-next">次の曲 ›</button>
                        <button type="button" class="otsu-lb-btn" id="otsu-lb-random" title="ランダムで別の曲へ">🎲</button>
                    </div>
                    <a class="otsu-lb-btn" id="otsu-lb-yt" href="#" target="_blank" rel="noopener noreferrer">YouTube で開く ↗</a>
                </div>
            </div>
        `;
        document.body.appendChild(wrap);

        wrap.addEventListener('click', (e) => {
            if (e.target === wrap) closeLightbox();
        });
        wrap.querySelector('#otsu-lb-close').addEventListener('click', closeLightbox);
        wrap.querySelector('#otsu-lb-prev').addEventListener('click', () => stepLightbox(-1));
        wrap.querySelector('#otsu-lb-next').addEventListener('click', () => stepLightbox(1));
        wrap.querySelector('#otsu-lb-random').addEventListener('click', (e) => playRandomEncore(e.currentTarget));

        lightboxEl = wrap;
        return wrap;
    }

    function renderLightboxCurrent() {
        if (!lightboxEl || !lightboxState.items.length) return;
        const item = lightboxState.items[lightboxState.index];
        if (!item) return;
        lightboxEl.querySelector('#otsu-lb-vol').textContent = item.sub || 'Otsumami Musical';
        lightboxEl.querySelector('#otsu-lb-title').textContent = item.title || 'Performance Video';
        lightboxEl.querySelector('#otsu-lb-yt').href = item.url || `https://youtu.be/${item.ytId}`;
        lightboxEl.querySelector('#otsu-lb-video').innerHTML =
            `<iframe src="https://www.youtube.com/embed/${item.ytId}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;

        const prevBtn = lightboxEl.querySelector('#otsu-lb-prev');
        const nextBtn = lightboxEl.querySelector('#otsu-lb-next');
        const hasMulti = lightboxState.items.length > 1;
        prevBtn.style.display = hasMulti ? 'inline-flex' : 'none';
        nextBtn.style.display = hasMulti ? 'inline-flex' : 'none';
        prevBtn.disabled = lightboxState.index <= 0;
        nextBtn.disabled = lightboxState.index >= lightboxState.items.length - 1;
    }

    function openLightbox(items, startIndex) {
        if (!items || !items.length) return;
        ensureLightbox();
        lightboxState = { items, index: Math.max(0, Math.min(startIndex || 0, items.length - 1)) };
        renderLightboxCurrent();
        document.body.style.overflow = 'hidden';
        requestAnimationFrame(() => lightboxEl.classList.add('is-open'));
    }

    function stepLightbox(delta) {
        const nextIdx = lightboxState.index + delta;
        if (nextIdx < 0 || nextIdx >= lightboxState.items.length) return;
        lightboxState.index = nextIdx;
        renderLightboxCurrent();
    }

    function closeLightbox() {
        if (!lightboxEl || !lightboxEl.classList.contains('is-open')) return;
        lightboxEl.classList.remove('is-open');
        lightboxEl.querySelector('#otsu-lb-video').innerHTML = '';
        document.body.style.overflow = '';
    }

    function initLightboxInterceptor() {
        document.addEventListener('click', (e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            if (e.target.closest('.pick-btn, .wish-btn, #otsu-theater-lightbox, #otsu-global-search')) return;
            const link = e.target.closest('a[href]');
            if (!link) return;
            const ytId = extractYouTubeId(link.href);
            if (!ytId) return;

            e.preventDefault();

            // Build sibling playlist from closest rail/grid container if available
            const scope = link.closest('.song-rail, .song-grid, .ranking-rail, .cat-grid, .archive-card') || document;
            const anchors = Array.from(scope.querySelectorAll('a[href]')).filter(a => extractYouTubeId(a.href));
            const seen = new Set();
            const items = [];
            let startIndex = 0;

            anchors.forEach(a => {
                const id = extractYouTubeId(a.href);
                if (!id || seen.has(id)) return;
                seen.add(id);
                const cardTitle =
                    a.querySelector('.song-title, .rank-title, .cat-video-title, .award-video-title')?.textContent?.trim() ||
                    a.getAttribute('title') ||
                    a.textContent.trim().slice(0, 60) ||
                    'Performance Video';
                const cardWork = a.querySelector('.song-work')?.textContent?.trim() || '';
                const volLabel = a.closest('.archive-card')?.querySelector('.vol-corner-label')?.textContent?.trim() || '';
                const sub = [volLabel, cardWork].filter(Boolean).join(' · ') || 'Otsumami Musical';
                if (a === link || id === ytId) startIndex = items.length;
                items.push({ ytId: id, title: cardTitle, sub, url: a.href });
            });

            if (!items.length) {
                items.push({ ytId, title: link.textContent.trim() || 'Performance Video', sub: 'Otsumami Musical', url: link.href });
            }
            openLightbox(items, startIndex);
        });
    }

    /* ==========================================
       GLOBAL SONG SEARCH MODAL (Vol.1 - Vol.9)
    ========================================== */
    let searchEl = null;
    let searchIndex = null;
    let searchLoading = false;

    async function loadSearchIndex() {
        if (searchIndex) return searchIndex;
        if (searchLoading) return [];
        searchLoading = true;
        const list = VOL9_SONGS.map((s, i) => ({
            vol: 'Vol.9',
            date: '2027/04/24',
            title: s.title,
            work: s.work,
            url: s.url,
            ytId: extractYouTubeId(s.url),
            isNext: true,
            num: String(i + 1).padStart(2, '0')
        }));
        try {
            const res = await fetch(`./res/input/archive.json?v=${Date.now()}`, { cache: 'no-store' });
            const vols = await res.json();
            if (Array.isArray(vols)) {
                vols.forEach(v => {
                    const volLabel = String(v.id || '').replace(/^vol/i, 'Vol.');
                    (v.songs || []).forEach(song => {
                        const ytId = extractYouTubeId(song.youtube_url);
                        list.push({
                            vol: volLabel,
                            date: v.date || '',
                            title: song.title || '',
                            work: song.work || '',
                            url: song.youtube_url || `archive.html#${v.id}`,
                            ytId,
                            isNext: false
                        });
                    });
                });
            }
        } catch (_) {}
        searchIndex = list;
        searchLoading = false;
        return searchIndex;
    }

    async function playRandomEncore(originEl) {
        const index = await loadSearchIndex();
        // Vol.9（isNext: true）は除外し、過去の発表映像（Vol.1〜Vol.8）のみからランダム選曲
        const playable = (index || []).filter(m => m.ytId && !m.isNext);
        if (!playable.length) return;
        const currentYtId = lightboxState.items[lightboxState.index]?.ytId;
        const pool = playable.length > 1 ? playable.filter(m => m.ytId !== currentYtId) : playable;
        const pick = pool[Math.floor(Math.random() * pool.length)];
        if (!pick) return;
        if (originEl) {
            const rect = originEl.getBoundingClientRect();
            burstSparkles(rect.left + rect.width / 2, rect.top + rect.height / 2, 8);
        }
        closeSearchModal();
        const shuffled = [pick, ...pool.filter(m => m !== pick).sort(() => Math.random() - 0.5).slice(0, 14)].map(m => ({
            ytId: m.ytId,
            title: m.title,
            sub: [m.vol, m.work].filter(Boolean).join(' · '),
            url: m.url
        }));
        openLightbox(shuffled, 0);
        showToast(`🎲 Encore: ${pick.title}`);
    }

    function ensureSearchModal() {
        if (searchEl) return searchEl;
        const wrap = document.createElement('div');
        wrap.className = 'otsu-modal-backdrop';
        wrap.id = 'otsu-global-search';
        wrap.innerHTML = `
            <div class="otsu-search-panel" role="dialog" aria-modal="true" aria-label="全曲検索">
                <div class="otsu-search-head">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e0bb43" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                    <input type="search" class="otsu-search-input" id="otsu-search-input" placeholder="キーワードで検索" autocomplete="off">
                    <button type="button" class="otsu-lightbox-close" id="otsu-search-close" aria-label="閉じる">✕</button>
                </div>
                <div class="otsu-search-body">
                    <div class="otsu-search-chips" id="otsu-search-chips">
                        <button type="button" class="otsu-search-chip is-random" id="otsu-random-encore">🎲 おまかせ1曲</button>
                        <button type="button" class="otsu-search-chip" data-q="ダイジェスト">ダイジェスト</button>
                        <button type="button" class="otsu-search-chip" data-q="Vol.9">Vol.9</button>
                        <button type="button" class="otsu-search-chip" data-q="ディズニー">ディズニー</button>
                        <button type="button" class="otsu-search-chip" data-q="Showman">Showman</button>
                        <button type="button" class="otsu-search-chip" data-q="CHICAGO">CHICAGO</button>
                        <button type="button" class="otsu-search-chip" data-q="踊ってみた">踊ってみた</button>
                        <button type="button" class="otsu-search-chip" data-q="Hazbin">Hazbin</button>
                    </div>
                    <div class="otsu-search-status" id="otsu-search-status"></div>
                    <div id="otsu-search-results"></div>
                </div>
            </div>
        `;
        document.body.appendChild(wrap);

        const input = wrap.querySelector('#otsu-search-input');
        wrap.addEventListener('click', (e) => {
            if (e.target === wrap) closeSearchModal();
            const randomBtn = e.target.closest('#otsu-random-encore');
            if (randomBtn) {
                playRandomEncore(randomBtn);
                return;
            }
            const chip = e.target.closest('.otsu-search-chip[data-q]');
            if (chip) {
                const targetQ = chip.dataset.q || '';
                input.value = (input.value.trim().toLowerCase() === targetQ.toLowerCase()) ? '' : targetQ;
                renderSearchResults(input.value);
                input.blur();
                return;
            }
            const row = e.target.closest('.otsu-search-item');
            if (row) {
                const idx = parseInt(row.dataset.idx, 10);
                const matches = wrap._lastMatches || [];
                const item = matches[idx];
                if (!item) return;
                if (item.ytId) {
                    e.preventDefault();
                    closeSearchModal();
                    const playable = matches.filter(m => m.ytId).map(m => ({
                        ytId: m.ytId,
                        title: m.title,
                        sub: [m.vol, m.work].filter(Boolean).join(' · '),
                        url: m.url
                    }));
                    const start = playable.findIndex(p => p.ytId === item.ytId);
                    openLightbox(playable, Math.max(0, start));
                }
            }
        });
        wrap.querySelector('#otsu-search-close').addEventListener('click', closeSearchModal);
        input.addEventListener('input', () => renderSearchResults(input.value));

        searchEl = wrap;
        return wrap;
    }

    const SEARCH_CATEGORY_SYNONYMS = [
        {
            triggers: ['ディズニー', 'disney'],
            targets: ['ディズニー', 'disney', 'アラジン', 'aladdin', 'アナと雪の女王', 'アナ雪', 'frozen', 'ヘラクレス', 'hercules', 'ライオンキング', 'lionking', 'モアナ', 'moana', 'リトルマーメイド', 'littlemermaid', 'モンスターズインク', 'ラプンツェル', 'tangled', 'メリーポピンズ', 'marypoppins', 'スパカリ', 'ハイスクールミュージカル', 'highschoolmusical', '魔法にかけられて', 'ハーモニーインカラー', 'ハモカラ', 'フレンジー', 'frenzy', 'ヴィランズ', 'ミラベル', 'プリンセスと魔法のキス', 'リメンバーミー', 'ノートルダムの鐘']
        }
    ];

    const SEARCH_SYNONYM_GROUPS = [
        ['アラジン', 'aladdin', 'arabiannights', '行こうよどこまでも', 'millionmilesaway'],
        ['シカゴ', 'chicago', 'nowadays', 'roxie', 'cellblocktango', 'reachforthegun'],
        ['ウィキッド', 'wicked', 'popular', 'oneshortday', 'wizardandi'],
        ['グレイテストショーマン', 'ショーマン', 'greatestshowman', 'showman', 'thisisme', 'fromnowon', 'comealive', 'rewritethestars', 'greatestshow'],
        ['ハズビン', 'ハズビンホテル', 'hazbin', 'hazbinhotel', 'poison', 'loserbaby', 'gravity', 'readyforthis'],
        ['ハリポタ', 'ハリーポッター', 'harrypotter', '呪いの子', 'hogwarts', 'wanddance'],
        ['アナ雪', 'アナと雪の女王', 'frozen', '扉開けて', 'イントゥジアンノウン'],
        ['ヘラクレス', 'hercules', 'zerotohero', '恋してる'],
        ['ララランド', 'lalaland', 'someoneinthecrowd'],
        ['シックス', 'six', 'megasix', 'exwives'],
        ['ジブリ', 'ghibli'],
        ['エリザベート', 'elisabeth', '皇后の務め', '我ら息絶えし者ども'],
        ['オペラ座', 'オペラ座の怪人', 'phantom', 'pointofnoreturn'],
        ['デスノート', 'deathnote', '残酷な夢'],
        ['キンキーブーツ', 'kinkyboots', 'landoflola'],
        ['レント', 'rent', 'takemeorleaveme'],
        ['キャッツ', 'cats', 'mungojerrie'],
        ['マンマミーア', 'mammamia', 'ダンシングクイーン', 'dancingqueen'],
        ['チャーリー', 'charlie', 'chocolatefactory', 'queenofpop', 'goldenticket', 'ウォンカ'],
        ['ミーンガールズ', 'meangirls', 'apexpredator'],
        ['シスターアクト', 'sisteract', '天使にラブソングを'],
        ['ボニー', 'bonnie', 'bonnieclyde', 'worldwillrememberus'],
        ['ロボットインザガーデン', 'ラストリゾート', 'freefree'],
        ['ゴーストアンドレディ', 'ゴースト＆レディ', '偽善者と呼ばれても', '俺は違う'],
        ['ディアエヴァンハンセン', 'dearevanhansen', 'sincerelyme'],
        ['バックトゥザフューチャー', 'backtothefuture', 'bttf', 'itsonly'],
        ['カムフロムアウェイ', 'comefromaway', 'welcometotherock'],
        ['コーラスライン', 'chorusline', 'ナッシング'],
        ['ヒプマイ', 'ヒプノシスマイク', 'queenssanctuary', 'queensprecepts'],
        ['踊ってみた', 'dance', 'ダンス', 'newkawaii', 'bluejeans', 'frenzy', '革命のdancingnight', '革命のdancinnight', 'addiction', 'エミリー'],
        ['カラオケ', 'karaoke'],
        ['ワークショップ', 'ws', 'workshop', 'ボイトレ'],
        ['合唱', 'chorus', '方舟', '言葉にすれば'],
        ['限定公開', 'private']
    ];

    function normalizeSearchStr(str) {
        return String(str || '')
            .normalize('NFKC')
            .replace(/[\u30a1-\u30f6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60))
            .toLowerCase()
            .replace(/[\s・･\-_'"「」『』【】()（）!！?？~〜,、.。&＆/／]/g, '');
    }

    const NORMALIZED_SEARCH_CATEGORIES = SEARCH_CATEGORY_SYNONYMS.map(c => ({
        triggers: c.triggers.map(normalizeSearchStr),
        targets: c.targets.map(normalizeSearchStr)
    }));
    const NORMALIZED_SEARCH_SYNONYMS = SEARCH_SYNONYM_GROUPS.map(g => g.map(normalizeSearchStr));

    function levenshteinBounded(a, b, maxDist) {
        const la = a.length, lb = b.length;
        if (Math.abs(la - lb) > maxDist) return maxDist + 1;
        let prev = new Array(lb + 1);
        let curr = new Array(lb + 1);
        for (let j = 0; j <= lb; j++) prev[j] = j;
        for (let i = 1; i <= la; i++) {
            curr[0] = i;
            let rowMin = i;
            const ca = a.charCodeAt(i - 1);
            for (let j = 1; j <= lb; j++) {
                const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
                const val = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
                curr[j] = val;
                if (val < rowMin) rowMin = val;
            }
            if (rowMin > maxDist) return maxDist + 1;
            const tmp = prev; prev = curr; curr = tmp;
        }
        return prev[lb];
    }

    function fuzzyContains(haystack, needle) {
        if (!needle) return true;
        if (haystack.includes(needle)) return true;
        if (/\d/.test(needle)) return false;
        const len = needle.length;
        if (len < 3) return false;
        const maxDist = len >= 7 ? 2 : 1;
        if (haystack.length < len - maxDist) return false;
        const minW = Math.max(2, len - maxDist);
        const maxW = Math.min(haystack.length, len + maxDist);
        for (let w = minW; w <= maxW; w++) {
            for (let i = 0; i <= haystack.length - w; i++) {
                if (levenshteinBounded(haystack.slice(i, i + w), needle, maxDist) <= maxDist) {
                    return true;
                }
            }
        }
        return false;
    }

    function expandSearchSynonyms(normToken) {
        const alts = new Set([normToken]);
        if (normToken.length < 2) return [...alts];
        for (const cat of NORMALIZED_SEARCH_CATEGORIES) {
            if (cat.triggers.some(t => t === normToken || (normToken.length >= 3 && (t.includes(normToken) || normToken.includes(t))))) {
                cat.targets.forEach(t => alts.add(t));
            }
        }
        for (const group of NORMALIZED_SEARCH_SYNONYMS) {
            const matched = group.some(term =>
                term === normToken ||
                (normToken.length >= 3 && (term.includes(normToken) || normToken.includes(term)))
            );
            if (matched) group.forEach(t => alts.add(t));
        }
        return [...alts];
    }

    function scoreFuzzyMatch(rawHaystack, rawQuery) {
        const trimmed = String(rawQuery || '').trim();
        if (!trimmed) return 1;
        const haystack = normalizeSearchStr(rawHaystack);
        const tokens = trimmed.split(/[\s　]+/).map(normalizeSearchStr).filter(Boolean);
        if (!tokens.length) return 1;

        let totalScore = 0;
        for (const tok of tokens) {
            if (haystack.includes(tok)) {
                totalScore += 3;
                continue;
            }
            const alts = expandSearchSynonyms(tok);
            if (alts.some(alt => haystack.includes(alt))) {
                totalScore += 2;
                continue;
            }
            if (fuzzyContains(haystack, tok)) {
                totalScore += 1;
                continue;
            }
            return 0;
        }
        return totalScore;
    }

    function renderSearchResults(query) {
        if (!searchEl) return;
        const q = String(query || '').trim();
        const normQ = normalizeSearchStr(q);
        const statusEl = searchEl.querySelector('#otsu-search-status');
        const resultsEl = searchEl.querySelector('#otsu-search-results');
        const list = searchIndex || [];

        searchEl.querySelectorAll('.otsu-search-chip').forEach(btn => {
            btn.classList.toggle('is-active', !!normQ && normalizeSearchStr(btn.dataset.q) === normQ);
        });

        let matches;
        if (q) {
            matches = list
                .map(item => ({
                    item,
                    score: scoreFuzzyMatch(`${item.vol} ${item.title} ${item.work} ${item.date}`, q)
                }))
                .filter(entry => entry.score > 0)
                .sort((a, b) => b.score - a.score)
                .map(entry => entry.item);
        } else {
            matches = list.slice(0, 12);
        }

        searchEl._lastMatches = matches;
        statusEl.textContent = q
            ? `${matches.length} 件ヒット${matches.length > 0 ? '（動画付きはクリックでその場再生）' : ''}`
            : `全 ${list.length} 曲からあいまい検索（ひらがな・英語・略称OK）`;

        if (!matches.length) {
            resultsEl.innerHTML = `<div style="padding:20px 8px; text-align:center; color:#888; font-size:0.86rem;">該当する曲が見つかりませんでした（上の候補チップも試してみてください）</div>`;
            return;
        }

        resultsEl.innerHTML = matches.slice(0, 40).map((item, i) => `
            <a class="otsu-search-item" data-idx="${i}" href="${escapeHtml(item.url)}" ${item.ytId ? '' : 'target="_blank" rel="noopener noreferrer"'}>
                <div class="otsu-search-item-main">
                    <span class="otsu-search-item-title">${escapeHtml(item.title)}</span>
                    <span class="otsu-search-item-sub">${escapeHtml(item.work || item.date)}</span>
                </div>
                <span class="otsu-search-badge">${escapeHtml(item.vol)}${item.ytId ? ' ▶' : ''}</span>
            </a>
        `).join('');
    }

    async function openSearchModal() {
        ensureSearchModal();
        document.body.style.overflow = 'hidden';
        requestAnimationFrame(() => searchEl.classList.add('is-open'));
        const input = searchEl.querySelector('#otsu-search-input');
        if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
            setTimeout(() => input && input.focus(), 60);
        }
        if (!searchIndex) {
            searchEl.querySelector('#otsu-search-status').textContent = '曲リストを読み込み中...';
            await loadSearchIndex();
        }
        renderSearchResults(input ? input.value : '');
    }

    function closeSearchModal() {
        if (!searchEl || !searchEl.classList.contains('is-open')) return;
        searchEl.classList.remove('is-open');
        document.body.style.overflow = '';
    }

    function initNavSearchButton() {
        const navContainer = document.querySelector('nav.unified-nav .nav-container');
        if (!navContainer || document.getElementById('otsu-nav-search-btn')) return;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'otsu-nav-search-btn';
        btn.className = 'otsu-search-trigger';
        btn.setAttribute('aria-label', 'Vol.1〜9の全曲を検索');
        btn.title = '全曲検索 (⌘K / /)';
        btn.innerHTML = `<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><span class="otsu-search-kbd">⌘K</span>`;
        btn.addEventListener('click', openSearchModal);

        const hamburger = navContainer.querySelector('.hamburger-btn');
        const desktopLinks = navContainer.querySelector('.desktop-links');
        if (hamburger) {
            const rightWrap = document.createElement('div');
            rightWrap.className = 'otsu-nav-right-controls';
            if (desktopLinks) rightWrap.appendChild(desktopLinks);
            rightWrap.appendChild(btn);
            rightWrap.appendChild(hamburger);
            navContainer.appendChild(rightWrap);
        } else {
            navContainer.appendChild(btn);
        }
    }

    function initKeyboardShortcuts() {
        let secretBuffer = '';
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeLightbox();
                closeSearchModal();
                return;
            }
            if (lightboxEl && lightboxEl.classList.contains('is-open')) {
                if (e.key === 'ArrowLeft') stepLightbox(-1);
                if (e.key === 'ArrowRight') stepLightbox(1);
                return;
            }
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                openSearchModal();
                return;
            }
            if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
            if (e.key === '/') {
                e.preventDefault();
                openSearchModal();
                return;
            }
            if (e.key && e.key.length === 1) {
                secretBuffer = (secretBuffer + e.key.toLowerCase()).slice(-8);
                if (secretBuffer === 'otsumami') {
                    secretBuffer = '';
                    triggerCurtainCall('✦ Secret Encore! Otsumami Musical 👌');
                }
            }
        });
    }

    /* ==========================================
       POLISH & MICRO-INTERACTIONS
    ========================================== */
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
        const scrollCue = document.querySelector('.subpage-scroll-cue, .scroll-indicator');
        const topBtn = document.getElementById('back-to-top');
        if (topBtn) {
            topBtn.addEventListener('click', () => {
                const r = topBtn.getBoundingClientRect();
                burstSparkles(r.left + r.width / 2, r.top + r.height / 2, 5);
            });
        }

        let ticking = false;
        function update() {
            ticking = false;
            const doc = document.documentElement;
            const max = doc.scrollHeight - window.innerHeight;
            const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
            bar.style.width = pct.toFixed(2) + '%';
            if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 24);
            if (scrollCue) scrollCue.classList.toggle('is-hidden', window.scrollY > 60);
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

    function initHorizontalRailFades() {
        const RAIL_SELECTOR = '.yt-grid, #vol9-song-list, .song-rail, .special-album-rail, .ranking-rail, .cat-video-rail, .awards-grid, .chart-scroll';
        const bound = new WeakSet();

        function updateFade(el) {
            const maxScroll = el.scrollWidth - el.clientWidth;
            if (maxScroll <= 4) {
                el.setAttribute('data-rail-fade', 'none');
                return;
            }
            const atStart = el.scrollLeft <= 4;
            const atEnd = el.scrollLeft >= maxScroll - 4;
            if (atStart && !atEnd) el.setAttribute('data-rail-fade', 'right');
            else if (!atStart && atEnd) el.setAttribute('data-rail-fade', 'left');
            else if (!atStart && !atEnd) el.setAttribute('data-rail-fade', 'both');
            else el.setAttribute('data-rail-fade', 'none');
        }

        function scan() {
            document.querySelectorAll(RAIL_SELECTOR).forEach(el => {
                if (!bound.has(el)) {
                    bound.add(el);
                    el.addEventListener('scroll', () => updateFade(el), { passive: true });
                }
                updateFade(el);
            });
        }

        scan();
        window.addEventListener('resize', scan, { passive: true });
        window.addEventListener('load', scan, { passive: true });

        let mutTimer = null;
        const mo = new MutationObserver(() => {
            clearTimeout(mutTimer);
            mutTimer = setTimeout(scan, 80);
        });
        mo.observe(document.body, { childList: true, subtree: true });
    }

    function initHeadingShimmer() {
        if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('otsu-heading-glint');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.6 });
        document.querySelectorAll('.archive-title, .section-title, .card-head h2, .vol-corner-label').forEach(el => obs.observe(el));
    }

    function initRandomEncoreTriggers() {
        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('[data-random-encore]');
            if (!trigger) return;
            e.preventDefault();
            playRandomEncore(trigger);
        });
    }

    function initStageDust() {
        if (prefersReducedMotion()) return;
        if (document.querySelector('.otsu-stage-dust')) return;
        const wrap = document.createElement('div');
        wrap.className = 'otsu-stage-dust';
        wrap.setAttribute('aria-hidden', 'true');
        const count = window.innerWidth < 640 ? 7 : 11;
        let html = '';
        for (let i = 0; i < count; i++) {
            const left = ((i + 0.5) * (100 / count) + (Math.random() * 6 - 3)).toFixed(1);
            const sz = (2.2 + Math.random() * 2.4).toFixed(1);
            const dur = (12 + Math.random() * 10).toFixed(1);
            const del = (-Math.random() * 18).toFixed(1);
            const dx = ((Math.random() - 0.5) * 60).toFixed(0);
            const op = (0.2 + Math.random() * 0.24).toFixed(2);
            html += `<span class="otsu-dust-mote" style="left:${left}%;--sz:${sz}px;--dur:${dur}s;--del:${del}s;--dx:${dx}px;--op:${op};"></span>`;
        }
        wrap.innerHTML = html;
        document.body.appendChild(wrap);
    }

    function initHeroParallax() {
        if (prefersReducedMotion()) return;
        const heroTitle = document.querySelector('header .hero-title');
        if (!heroTitle) return;
        let ticking = false;
        const onScroll = () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                ticking = false;
                const y = window.scrollY || 0;
                if (y > 420) return;
                const offset = Math.min(28, y * 0.14);
                const fade = Math.max(0.35, 1 - y / 460);
                heroTitle.style.transform = `translateY(${offset.toFixed(1)}px)`;
                heroTitle.style.opacity = fade.toFixed(3);
            });
        };
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    function initBgVideoKeepAlive() {
        const kick = () => {
            const iframe = document.querySelector('#hero-bg-container iframe');
            if (!iframe || !iframe.contentWindow) return;
            try {
                iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'mute', args: '' }), '*');
                iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'playVideo', args: '' }), '*');
            } catch (_) {}
        };
        const iframe = document.querySelector('#hero-bg-container iframe');
        if (iframe) {
            iframe.addEventListener('load', () => {
                setTimeout(kick, 400);
            });
        }
        setTimeout(kick, 900);
        const onFirstGesture = () => {
            kick();
            ['touchstart', 'pointerdown', 'scroll'].forEach(ev => window.removeEventListener(ev, onFirstGesture));
        };
        ['touchstart', 'pointerdown', 'scroll'].forEach(ev => window.addEventListener(ev, onFirstGesture, { passive: true }));
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) setTimeout(kick, 200);
        });
    }

    function initFloatingEncore() {
        if (document.getElementById('otsu-floating-encore')) return;
        const btn = document.createElement('button');
        btn.id = 'otsu-floating-encore';
        btn.type = 'button';
        btn.setAttribute('aria-label', 'おまかせ1曲再生（Encore）');
        btn.title = 'Encore ♪ — おまかせ1曲';
        btn.textContent = '♪';
        document.body.appendChild(btn);

        btn.addEventListener('click', (e) => {
            e.preventDefault();
            playRandomEncore(btn);
        });

        const toggle = () => {
            if (window.scrollY > 260) btn.classList.add('show');
            else btn.classList.remove('show');
        };
        toggle();
        window.addEventListener('scroll', toggle, { passive: true });
    }

    function initStageTapRipple() {
        if (prefersReducedMotion()) return;
        document.addEventListener('pointerdown', (e) => {
            if (e.button && e.button !== 0) return;
            const ring = document.createElement('span');
            ring.className = 'otsu-stage-ripple';
            ring.style.left = e.clientX + 'px';
            ring.style.top = e.clientY + 'px';
            document.body.appendChild(ring);
            setTimeout(() => ring.remove(), 650);
        }, { passive: true });
    }

    function initHeroDoubleTapEncore() {
        const heroTitle = document.querySelector('header .hero-title');
        if (!heroTitle) return;
        const lines = [
            '♪ Raising the Curtain — Otsumami Musical',
            '✦ Grab a Drink, Enjoy the Show',
            '👌 Tonight’s Encore Awaits'
        ];
        let lastTap = 0;
        const fire = (x, y) => {
            burstSparkles(x, y, 10);
            const msg = lines[Math.floor(Math.random() * lines.length)];
            showToast(msg);
        };
        heroTitle.style.cursor = 'pointer';
        heroTitle.addEventListener('dblclick', (e) => {
            fire(e.clientX, e.clientY);
        });
        heroTitle.addEventListener('touchend', (e) => {
            const now = Date.now();
            if (now - lastTap < 320 && e.changedTouches && e.changedTouches[0]) {
                const t = e.changedTouches[0];
                fire(t.clientX, t.clientY);
                lastTap = 0;
            } else {
                lastTap = now;
            }
        }, { passive: true });
    }

    function init() {
        injectStyles();
        initNavSearchButton();
        initLightboxInterceptor();
        initKeyboardShortcuts();
        initPageTransitions();
        initScrollProgressAndNav();
        initCardSpotlight();
        initMagneticButtons();
        initMicroTiltCards();
        initCtaSparkles();
        initHomeStatsPlayfulness();
        initLogoCurtainCall();
        initFooterApplause();
        initHorizontalRailFades();
        initHeadingShimmer();
        initRandomEncoreTriggers();
        initStageDust();
        initHeroParallax();
        initBgVideoKeepAlive();
        initFloatingEncore();
        initStageTapRipple();
        initHeroDoubleTapEncore();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
