/**
 * ============================================================================
 * WuxiaVFX - 武俠與輪迴視覺特效引擎 (含劍陣、小主靈與場域威壓 VFX)
 * 模組名稱：wuxia-vfx.js
 * ============================================================================
 */
const WuxiaVFX = (() => {
    let isEnabled = false;
    let stylesInjected = false;

    const ELEMENT_PALETTE = {
        gold:   { primary: "#fde047", glow: "rgba(250, 204, 21, 0.9)",  badge: "【金銳】",     blood: "#facc15" },
        wood:   { primary: "#4ade80", glow: "rgba(74, 222, 128, 0.9)",  badge: "【木靈】",     blood: "#22c55e" },
        water:  { primary: "#38bdf8", glow: "rgba(56, 189, 248, 0.9)",  badge: "【水柔】",     blood: "#0ea5e9" },
        fire:   { primary: "#fb7185", glow: "rgba(244, 63, 94, 0.95)",  badge: "【火焚】",     blood: "#ef4444" },
        earth:  { primary: "#fbbf24", glow: "rgba(217, 119, 6, 0.9)",   badge: "【土厚】",     blood: "#d97706" },
        spirit: { primary: "#e879f9", glow: "rgba(192, 132, 252, 0.98)", badge: "【場域威壓】", blood: "#c084fc" },
        none:   { primary: "#f8fafc", glow: "rgba(248, 250, 252, 0.75)", badge: "",           blood: "#dc2626" }
    };

    const SPIRIT_AVATAR_URL = "https://lh3.googleusercontent.com/pw/AP1GczMpVT9t9l_Jibo8Dqni9fHod_zREWcQzFm4mLhO7GECHWyw1cKw6oirx7_iGTs_Ned236dWcADnHZNhCpeVbRteNCqRgVgGrwFDXphr5gsJzFjVHsc=w2400";

    const VFX_CSS_TEXT = `
        /* =========================================================
           WuxiaVFX 特效引擎專屬樣式 (DOM / CSS / WAAPI 管線)
           ========================================================= */
        #battle-view {
            position: relative;
        }
        #active-monster-box {
            position: relative;
        }
        @keyframes vfxScreenShake {
            0%, 100% { transform: translate(0, 0) rotate(0deg); }
            15% { transform: translate(-6px, 4px) rotate(-0.8deg); }
            30% { transform: translate(6px, -4px) rotate(0.8deg); }
            45% { transform: translate(-5px, -3px) rotate(-0.5deg); }
            60% { transform: translate(5px, 3px) rotate(0.5deg); }
            75% { transform: translate(-3px, 2px) rotate(-0.3deg); }
            90% { transform: translate(3px, -2px) rotate(0.3deg); }
        }
        .vfx-screen-shake {
            animation: vfxScreenShake 0.36s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
        }
        @keyframes vfxRedFlash {
            0% { opacity: 0.55; }
            100% { opacity: 0; }
        }
        .vfx-hurt-flash {
            position: fixed;
            inset: 0;
            background: radial-gradient(circle, rgba(220,38,38,0.12) 30%, rgba(185,28,28,0.65) 100%);
            pointer-events: none;
            z-index: 9998;
            animation: vfxRedFlash 0.42s ease-out forwards;
        }
        @keyframes vfxBossAuraPulse {
            0%, 100% {
                box-shadow: 0 0 28px rgba(239, 68, 68, 0.55), 0 0 60px rgba(245, 158, 11, 0.35), inset 0 0 24px rgba(220, 38, 38, 0.4);
                border-color: rgba(248, 113, 113, 0.9);
            }
            50% {
                box-shadow: 0 0 46px rgba(220, 38, 38, 0.85), 0 0 90px rgba(251, 191, 36, 0.6), inset 0 0 38px rgba(239, 68, 68, 0.65);
                border-color: rgba(251, 191, 36, 0.95);
            }
        }
        .vfx-boss-aura {
            animation: vfxBossAuraPulse 1.8s ease-in-out infinite !important;
        }
        .vfx-dmg-popup {
            position: absolute;
            left: 50%;
            top: 36%;
            transform: translate(-50%, -50%);
            font-family: 'Iansui', sans-serif;
            font-weight: 900;
            letter-spacing: 0.04em;
            display: inline-flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 0px;
            padding: 0;
            background: transparent;
            border: none;
            box-shadow: none;
            -webkit-text-stroke: 2.5px rgba(2, 6, 23, 0.96);
            paint-order: stroke fill;
            pointer-events: none;
            white-space: nowrap;
            z-index: 70;
            user-select: none;
        }
        .vfx-dmg-popup .vfx-dmg-badge {
            font-size: 0.85rem;
            line-height: 1.1;
            letter-spacing: 0.06em;
            -webkit-text-stroke: 2px rgba(2, 6, 23, 0.96);
            paint-order: stroke fill;
            opacity: 0.98;
        }
        .vfx-dmg-popup .vfx-dmg-value {
            line-height: 1.05;
        }
        .vfx-dmg-popup.is-crit-or-heavy .vfx-dmg-badge {
            font-size: 0.95rem;
        }
        .vfx-dmg-popup.is-graze {
            opacity: 0.92;
        }
        .vfx-dmg-popup.is-miss {
            color: #f1f5f9;
        }
        .vfx-player-status-popup {
            position: absolute;
            left: 50%;
            bottom: 20%;
            transform: translate(-50%, 0);
            font-family: 'Iansui', sans-serif;
            font-weight: 900;
            letter-spacing: 0.05em;
            display: inline-flex;
            flex-direction: column;
            align-items: center;
            gap: 0px;
            padding: 0;
            background: transparent;
            border: none;
            box-shadow: none;
            -webkit-text-stroke: 2.5px rgba(2, 6, 23, 0.96);
            paint-order: stroke fill;
            pointer-events: none;
            white-space: nowrap;
            z-index: 80;
            user-select: none;
        }
        .vfx-player-status-popup.is-hurt {
            color: #fb7185;
            text-shadow: 0 0 14px rgba(244, 63, 94, 0.9), 0 3px 8px rgba(0, 0, 0, 0.98);
        }
        .vfx-player-status-popup.is-dodge {
            color: #34d399;
            text-shadow: 0 0 14px rgba(52, 211, 153, 0.9), 0 3px 8px rgba(0, 0, 0, 0.98);
        }
        .vfx-player-status-popup.is-heal {
            color: #4ade80;
            text-shadow: 0 0 14px rgba(74, 222, 128, 0.9), 0 3px 8px rgba(0, 0, 0, 0.98);
        }
        .vfx-blood-drop {
            position: absolute;
            border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
            pointer-events: none;
            z-index: 55;
        }
        .vfx-slash-arc {
            position: absolute;
            left: 50%;
            top: 45%;
            width: 140px;
            height: 140px;
            transform: translate(-50%, -50%);
            pointer-events: none;
            z-index: 50;
        }

        /* =========================================================
           輪迴系統與「小主靈」29秒場域威壓 & 劍陣 VFX 專屬樣式
           ========================================================= */
        @keyframes spiritFloat {
            0%, 100% { transform: translateY(0px) scale(1); }
            50% { transform: translateY(-6px) scale(1.06); }
        }
        @keyframes spiritRingSpin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        @keyframes spiritDomainPulse {
            0% {
                opacity: 0.95;
                transform: scale(0.75);
                box-shadow: inset 0 0 25px rgba(192, 132, 252, 0.9), 0 0 35px rgba(250, 204, 21, 0.9);
            }
            50% {
                opacity: 0.85;
                transform: scale(1.04);
                box-shadow: inset 0 0 65px rgba(168, 85, 247, 0.95), 0 0 70px rgba(251, 191, 36, 0.95);
            }
            100% {
                opacity: 0;
                transform: scale(1.18);
                box-shadow: inset 0 0 10px rgba(168, 85, 247, 0), 0 0 10px rgba(251, 191, 36, 0);
            }
        }
        .vfx-spirit-domain-wave {
            position: absolute;
            inset: -8px;
            border-radius: 9999px;
            border: 3px solid rgba(250, 204, 21, 0.95);
            background: radial-gradient(circle, rgba(168, 85, 247, 0.25) 0%, rgba(250, 204, 21, 0.32) 60%, rgba(168, 85, 247, 0.05) 100%);
            pointer-events: none;
            z-index: 48;
            animation: spiritDomainPulse 1.15s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .little-spirit-orb {
            animation: spiritFloat 2.8s ease-in-out infinite;
        }
        .little-spirit-halo {
            animation: spiritRingSpin 8s linear infinite;
        }
        .little-spirit-avatar {
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: 9999px;
            filter: drop-shadow(0 0 6px rgba(250, 204, 21, 0.85));
            transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), filter 0.35s ease;
        }
        .little-spirit-orb.is-casting .little-spirit-avatar {
            transform: scale(1.18);
            filter: drop-shadow(0 0 14px rgba(250, 204, 21, 1)) brightness(1.2);
        }
        @keyframes spiritAvatarManifest {
            0% {
                opacity: 0;
                transform: translate(-50%, -42%) scale(0.72);
                filter: blur(6px) drop-shadow(0 0 28px rgba(192, 132, 252, 0.95));
            }
            28% {
                opacity: 0.92;
                transform: translate(-50%, -50%) scale(1.04);
                filter: blur(0px) drop-shadow(0 0 36px rgba(250, 204, 21, 0.95));
            }
            75% {
                opacity: 0.78;
                transform: translate(-50%, -52%) scale(1.0);
                filter: drop-shadow(0 0 24px rgba(168, 85, 247, 0.85));
            }
            100% {
                opacity: 0;
                transform: translate(-50%, -58%) scale(1.12);
                filter: blur(4px);
            }
        }
        .vfx-spirit-manifest {
            position: absolute;
            top: 50%;
            left: 50%;
            width: 148px;
            height: 148px;
            border-radius: 9999px;
            object-fit: cover;
            border: 2px solid rgba(250, 204, 21, 0.85);
            box-shadow: 0 0 40px rgba(168, 85, 247, 0.9), inset 0 0 24px rgba(250, 204, 21, 0.65);
            pointer-events: none;
            z-index: 49;
            animation: spiritAvatarManifest 1.15s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes whiteSwordGlowPulse {
            0%, 100% {
                filter: drop-shadow(0 0 4px rgba(255, 255, 255, 0.95)) drop-shadow(0 0 10px rgba(224, 242, 254, 0.85));
                transform: translateY(0px) scale(1);
            }
            50% {
                filter: drop-shadow(0 0 8px rgba(255, 255, 255, 1)) drop-shadow(0 0 18px rgba(186, 230, 253, 1));
                transform: translateY(-2px) scale(1.08);
            }
        }
        .white-sword-lit {
            animation: whiteSwordGlowPulse 2.2s ease-in-out infinite;
        }
    `;

    /**
     * 自動注入所需的 CSS Keyframes 與樣式表（防止獨立引用時遺漏 CSS）
     */
    const injectStyles = () => {
        if (stylesInjected || typeof document === "undefined") return;
        if (document.getElementById("wuxia-vfx-injected-styles")) {
            stylesInjected = true;
            return;
        }
        const styleEl = document.createElement("style");
        styleEl.id = "wuxia-vfx-injected-styles";
        styleEl.textContent = VFX_CSS_TEXT;
        (document.head || document.documentElement).appendChild(styleEl);
        stylesInjected = true;
    };

    const activeNodes = new Set();

    const cleanupAll = () => {
        activeNodes.forEach((node) => {
            if (node && node.parentNode) {
                node.parentNode.removeChild(node);
            }
        });
        activeNodes.clear();
    };

    if (typeof document !== "undefined") {
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", injectStyles, { once: true });
        } else {
            injectStyles();
        }
        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                cleanupAll();
            }
        });
    }

    const trackNode = (el, ttlMs = 1100) => {
        activeNodes.add(el);
        setTimeout(() => {
            if (el && el.parentNode) el.parentNode.removeChild(el);
            activeNodes.delete(el);
        }, ttlMs);
    };

    const getBattleView = () => document.getElementById("battle-view");
    const getMonsterBox = () => document.getElementById("active-monster-box");

    /**
     * 畫面震動與受擊紅閃
     */
    const triggerScreenShake = (isPlayerHurt = false) => {
        if (!isEnabled) return;
        injectStyles();
        const battleView = getBattleView();
        if (battleView) {
            battleView.classList.remove("vfx-screen-shake");
            void battleView.offsetWidth;
            battleView.classList.add("vfx-screen-shake");
            setTimeout(() => battleView.classList.remove("vfx-screen-shake"), 380);
        }
        if (isPlayerHurt) {
            const flash = document.createElement("div");
            flash.className = "vfx-hurt-flash";
            document.body.appendChild(flash);
            trackNode(flash, 450);
        }
    };

    /**
     * 飄浮傷害數字（支援暴擊、重擊、擦傷、閃避與五行屬性色彩）
     */
    const spawnDamageNumber = ({ dmg, element = "none", isCrit = false, isHeavy = false, isGraze = false, isMiss = false, label = "" }) => {
        if (!isEnabled) return;
        injectStyles();
        const host = getMonsterBox() || getBattleView();
        if (!host) return;

        const palette = ELEMENT_PALETTE[element] || ELEMENT_PALETTE.none;
        const popup = document.createElement("div");
        popup.className = "vfx-dmg-popup";

        const offsetX = (Math.random() - 0.5) * 76;
        const offsetY = (Math.random() - 0.5) * 26;

        const badgeEl = document.createElement("span");
        badgeEl.className = "vfx-dmg-badge";
        const valEl = document.createElement("span");
        valEl.className = "vfx-dmg-value";

        if (isMiss) {
            popup.classList.add("is-miss");
            popup.style.color = "#f1f5f9";
            badgeEl.textContent = "💨 招式落空";
            valEl.textContent = "未命中 · MISS";
            valEl.style.fontSize = "1.22rem";
            popup.style.textShadow = "0 0 12px rgba(226, 232, 240, 0.75), 0 2px 6px rgba(0,0,0,0.95)";
        } else {
            if (isCrit || isHeavy) popup.classList.add("is-crit-or-heavy");
            if (isGraze) popup.classList.add("is-graze");

            const statusParts = [];
            if (isCrit) statusParts.push("💥 暴擊破甲");
            else if (isHeavy) statusParts.push("⚡ 沉猛重擊");
            else if (isGraze) statusParts.push("⚠ 擦傷 50%");

            if (palette.badge) statusParts.push(palette.badge.replace(/[【】]/g, ""));
            if (label) statusParts.push(label);

            const badgeText = statusParts.join(" · ");
            if (badgeText) {
                badgeEl.textContent = badgeText;
            } else {
                badgeEl.style.display = "none";
            }

            const formattedDmg = Number(dmg || 0).toLocaleString();
            valEl.textContent = `-${formattedDmg}`;
            valEl.style.fontSize = isCrit || isHeavy ? "2.05rem" : isGraze ? "1.35rem" : "1.55rem";

            const activeColor = isGraze ? "#fbbf24" : palette.primary;
            const activeGlow = isGraze ? "rgba(245, 158, 11, 0.9)" : palette.glow;
            popup.style.color = activeColor;
            popup.style.textShadow = `0 0 14px ${activeGlow}, 0 2px 6px rgba(0,0,0,0.98)`;
        }

        popup.appendChild(badgeEl);
        popup.appendChild(valEl);
        host.appendChild(popup);
        trackNode(popup, 1220);

        if (popup.animate) {
            const peakScale = isCrit || isHeavy ? 1.36 : 1.12;
            popup.animate([
                { transform: `translate(calc(-50% + ${offsetX}px), calc(-45% + ${offsetY}px)) scale(0.45)`, opacity: 0 },
                { transform: `translate(calc(-50% + ${offsetX}px), calc(-95% + ${offsetY}px)) scale(${peakScale})`, opacity: 1, offset: 0.22 },
                { transform: `translate(calc(-50% + ${offsetX * 1.1}px), calc(-122% + ${offsetY}px)) scale(${isCrit || isHeavy ? 1.14 : 1.02})`, opacity: 1, offset: 0.65 },
                { transform: `translate(calc(-50% + ${offsetX * 1.25}px), calc(-175% + ${offsetY}px)) scale(0.95)`, opacity: 0 }
            ], {
                duration: 1160,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                fill: "forwards"
            });
        }
    };

    /**
     * 角色狀態浮動提示（受傷、閃避、回血）
     */
    const spawnPlayerStatusPopup = ({ title = "", mainText = "", tone = "hurt" }) => {
        if (!isEnabled) return;
        injectStyles();
        const host = getBattleView() || getMonsterBox();
        if (!host) return;

        const popup = document.createElement("div");
        popup.className = `vfx-player-status-popup is-${tone}`;

        const offsetX = (Math.random() - 0.5) * 44;

        if (title) {
            const titleEl = document.createElement("span");
            titleEl.style.fontSize = "0.82rem";
            titleEl.style.opacity = "0.95";
            titleEl.textContent = title;
            popup.appendChild(titleEl);
        }

        const mainEl = document.createElement("span");
        mainEl.style.fontSize = tone === "hurt" ? "1.65rem" : "1.35rem";
        mainEl.style.lineHeight = "1.1";
        mainEl.textContent = mainText;
        popup.appendChild(mainEl);

        host.appendChild(popup);
        trackNode(popup, 1250);

        if (popup.animate) {
            popup.animate([
                { transform: `translate(calc(-50% + ${offsetX}px), 16px) scale(0.55)`, opacity: 0 },
                { transform: `translate(calc(-50% + ${offsetX}px), -8px) scale(1.16)`, opacity: 1, offset: 0.22 },
                { transform: `translate(calc(-50% + ${offsetX}px), -20px) scale(1.04)`, opacity: 1, offset: 0.68 },
                { transform: `translate(calc(-50% + ${offsetX}px), -44px) scale(0.95)`, opacity: 0 }
            ], {
                duration: 1180,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                fill: "forwards"
            });
        }
    };

    /**
     * 靈氣飛濺與受擊血珠粒子
     */
    const spawnBloodSplash = ({ count = 12, element = "none", isCrit = false }) => {
        if (!isEnabled) return;
        injectStyles();
        const host = getMonsterBox() || getBattleView();
        if (!host) return;

        const palette = ELEMENT_PALETTE[element] || ELEMENT_PALETTE.none;
        const dropTotal = isCrit ? count + 8 : count;

        for (let i = 0; i < dropTotal; i++) {
            const drop = document.createElement("div");
            drop.className = "vfx-blood-drop";
            const size = (isCrit ? 5 : 3.5) + Math.random() * 5.5;
            drop.style.width = `${size}px`;
            drop.style.height = `${size * 1.35}px`;
            drop.style.left = "50%";
            drop.style.top = "48%";
            const useElemHue = element !== "none" && Math.random() < 0.45;
            const fillColor = useElemHue ? palette.blood : "#dc2626";
            drop.style.background = `radial-gradient(circle at 30% 30%, #fca5a5, ${fillColor})`;
            drop.style.boxShadow = `0 0 6px ${useElemHue ? palette.glow : "rgba(220, 38, 38, 0.8)"}`;

            host.appendChild(drop);
            trackNode(drop, 800);

            const angle = -Math.PI * (0.15 + Math.random() * 0.7);
            const speed = 45 + Math.random() * 85;
            const vx = Math.cos(angle) * speed * (Math.random() < 0.5 ? 1 : -1);
            const vyPeak = Math.sin(angle) * speed;
            const gravityFall = 65 + Math.random() * 55;

            if (drop.animate) {
                drop.animate([
                    { transform: "translate(-50%, -50%) scale(1)", opacity: 0.95 },
                    { transform: `translate(calc(-50% + ${vx * 0.55}px), calc(-50% + ${vyPeak}px)) scale(0.9)`, opacity: 0.9, offset: 0.35 },
                    { transform: `translate(calc(-50% + ${vx}px), calc(-50% + ${vyPeak + gravityFall}px)) scale(0.35)`, opacity: 0 }
                ], {
                    duration: 520 + Math.random() * 240,
                    easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                    fill: "forwards"
                });
            }
        }
    };

    /**
     * 劍氣斬擊弧光
     */
    const spawnSlashArc = (element = "none", isCrit = false) => {
        if (!isEnabled) return;
        injectStyles();
        const host = getMonsterBox() || getBattleView();
        if (!host) return;
        const palette = ELEMENT_PALETTE[element] || ELEMENT_PALETTE.none;
        const slash = document.createElement("div");
        slash.className = "vfx-slash-arc";
        const rot = (Math.random() - 0.5) * 90;
        slash.innerHTML = `<svg viewBox="0 0 120 120" width="100%" height="100%">
            <path d="M 15 95 Q 60 10 105 25 Q 65 32 15 95 Z" fill="${palette.primary}" opacity="0.9"/>
        </svg>`;
        slash.style.filter = `drop-shadow(0 0 10px ${palette.glow})`;
        host.appendChild(slash);
        trackNode(slash, 360);

        if (slash.animate) {
            const sc = isCrit ? 1.35 : 1.05;
            slash.animate([
                { transform: `translate(-50%, -50%) rotate(${rot - 25}deg) scale(0.4)`, opacity: 0 },
                { transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${sc})`, opacity: 1, offset: 0.4 },
                { transform: `translate(-50%, -50%) rotate(${rot + 15}deg) scale(${sc * 1.15})`, opacity: 0 }
            ], {
                duration: 320,
                easing: "ease-out",
                fill: "forwards"
            });
        }
    };

    /**
     * 伴生「小主靈」與場域威壓特效（紫金波紋、法相顯化、無視防禦固定真傷）
     */
    const triggerSpiritDomainVFX = (dmg = 1000, spiritCount = 1) => {
        if (!isEnabled) return;
        injectStyles();
        const host = getMonsterBox() || getBattleView();
        if (!host) return;
        const count = Math.max(1, spiritCount);
        const waveCount = Math.min(4, count);
        for (let i = 0; i < waveCount; i++) {
            setTimeout(() => {
                const h = getMonsterBox() || getBattleView();
                if (!h) return;
                const wave = document.createElement("div");
                wave.className = "vfx-spirit-domain-wave";
                h.appendChild(wave);
                trackNode(wave, 1200);
            }, i * 110);
        }

        const avatar = document.createElement("img");
        avatar.src = SPIRIT_AVATAR_URL;
        avatar.alt = "小主靈場域威壓";
        avatar.className = "vfx-spirit-manifest";
        host.appendChild(avatar);
        trackNode(avatar, 1200);

        const labelText = count > 1 ? `小主靈×${count} 真傷` : "小主靈真傷";
        spawnDamageNumber({ dmg, element: "spirit", isHeavy: true, label: labelText });
        spawnSlashArc("spirit", true);
        spawnBloodSplash({ count: Math.min(36, 12 + count * 4), element: "spirit", isCrit: true });
        triggerScreenShake(false);
    };

    /**
     * 組合打擊特效管線（傷害跳字 + 劍氣弧光 + 靈氣飛濺 + 暴擊震屏）
     */
    const playHitEffect = ({ dmg, element = "none", isCrit = false, isHeavy = false, isGraze = false, isMiss = false, label = "" }) => {
        if (!isEnabled) return;
        spawnDamageNumber({ dmg, element, isCrit, isHeavy, isGraze, isMiss, label });
        if (!isMiss && dmg > 0) {
            spawnSlashArc(element, isCrit || isHeavy);
            spawnBloodSplash({ count: isHeavy ? 16 : 10, element, isCrit: isCrit || isHeavy });
            if (isCrit || isHeavy) {
                triggerScreenShake(false);
            }
        }
    };

    /**
     * 輪迴境考「十二輪迴盡化劍」環形劍陣飛昇特效
     */
    const triggerTwelveSwordsAscensionVFX = (worldCount = 1) => {
        if (!isEnabled) return;
        injectStyles();
        const host = getMonsterBox() || getBattleView() || document.body;
        if (!host) return;
        const swordTotal = Math.min(12, Math.max(1, worldCount));
        for (let i = 0; i < swordTotal; i++) {
            const angleDeg = (360 / swordTotal) * i - 90;
            const rad = (angleDeg * Math.PI) / 180;
            const swordEl = document.createElement("div");
            swordEl.style.position = "fixed";
            swordEl.style.left = "50%";
            swordEl.style.top = "45%";
            swordEl.style.width = "16px";
            swordEl.style.height = "42px";
            swordEl.style.pointerEvents = "none";
            swordEl.style.zIndex = "9999";
            swordEl.style.filter = "drop-shadow(0 0 10px rgba(255,255,255,0.95)) drop-shadow(0 0 22px rgba(250,204,21,0.85))";
            swordEl.innerHTML = `<svg viewBox="0 0 24 36" width="100%" height="100%" fill="none">
                <path d="M12 2 L15 8 L14 24 L10 24 L9 8 Z" fill="#ffffff"/>
                <rect x="6" y="24" width="12" height="2.5" rx="1" fill="#fde047"/>
                <rect x="10.7" y="26.5" width="2.6" height="5.5" rx="0.8" fill="#e2e8f0"/>
                <circle cx="12" cy="33.5" r="1.6" fill="#ffffff"/>
            </svg>`;
            document.body.appendChild(swordEl);
            trackNode(swordEl, 1350);

            const startR = 36;
            const endR = 190;
            const sx = Math.cos(rad) * startR;
            const sy = Math.sin(rad) * startR;
            const ex = Math.cos(rad) * endR;
            const ey = Math.sin(rad) * endR;

            if (swordEl.animate) {
                swordEl.animate([
                    { transform: `translate(calc(-50% + ${sx}px), calc(-50% + ${sy}px)) rotate(${angleDeg + 90}deg) scale(0.5)`, opacity: 0 },
                    { transform: `translate(calc(-50% + ${sx * 1.6}px), calc(-50% + ${sy * 1.6}px)) rotate(${angleDeg + 90}deg) scale(1.25)`, opacity: 1, offset: 0.25 },
                    { transform: `translate(calc(-50% + ${ex}px), calc(-50% + ${ey}px)) rotate(${angleDeg + 90}deg) scale(1.05)`, opacity: 0 }
                ], {
                    duration: 1250,
                    delay: i * 45,
                    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                    fill: "forwards"
                });
            }
        }
        triggerScreenShake(false);
    };

    const setEnabled = (flag) => {
        isEnabled = !!flag;
        if (isEnabled) {
            injectStyles();
        } else {
            cleanupAll();
        }
    };

    return {
        ELEMENT_PALETTE,
        injectStyles,
        setEnabled,
        isEnabled: () => isEnabled,
        cleanupAll,
        triggerScreenShake,
        spawnDamageNumber,
        spawnPlayerStatusPopup,
        spawnBloodSplash,
        spawnSlashArc,
        triggerSpiritDomainVFX,
        triggerTwelveSwordsAscensionVFX,
        playHitEffect
    };
})();

if (typeof window !== "undefined") {
    window.WuxiaVFX = WuxiaVFX;
}
if (typeof module !== "undefined" && module.exports) {
    module.exports = WuxiaVFX;
}
