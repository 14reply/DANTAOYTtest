/**
 * drops-canvas.js
 * 靈氣水滴物理畫布渲染引擎 (Drops v2 靈氣水滴粒子系統)
 * 抽離自 v18_修為狀態新增靈引訣按鈕版.html
 */
(function () {
    "use strict";

    function initDropsCanvas() {
        const cfg = window.DropsConfig || {
            version: "2.0.0",
            settings: {
                fps: 60,
                enableShadows: true,
                particleDensity: "high",
                autoStart: false,
                theme: "modern"
            },
            dropBehaviors: {
                speedMultiplier: 1.2,
                gravity: 9.81,
                bounceFactor: 0.65,
                windEffect: 0.15
            },
            selectors: {
                containerId: "drops-canvas-container",
                controlPanelId: "v2-control-panel",
                statsDisplayId: "v2-stats"
            },
            hooks: {}
        };

        const containerId = (cfg.selectors && cfg.selectors.containerId) || "drops-canvas-container";
        const container = document.getElementById(containerId);
        if (!container) return;

        let drops = [];
        let animId = null;
        let lastTime = performance.now();
        let frameCount = 0;
        let fps = 60;
        let fpsAccum = 0;

        const densityMap = { low: 18, medium: 36, high: 60 };

        const createDrop = (randomY = false) => {
            const width = window.innerWidth || 1280;
            const height = window.innerHeight || 720;
            return {
                x: Math.random() * width,
                y: randomY ? Math.random() * height : -20 - Math.random() * 80,
                vx: (Math.random() - 0.5) * 20,
                vy: 40 + Math.random() * 90,
                r: 2.5 + Math.random() * 4.5,
                alpha: 0.35 + Math.random() * 0.55
            };
        };

        const syncCount = () => {
            const target = densityMap[cfg.settings.particleDensity] || 36;
            while (drops.length < target) drops.push(createDrop(true));
            if (drops.length > target) drops.length = target;
        };

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        container.innerHTML = "";
        container.appendChild(canvas);

        const resize = () => {
            canvas.width = window.innerWidth || 1280;
            canvas.height = window.innerHeight || 720;
        };
        resize();
        window.addEventListener("resize", resize);
        syncCount();

        if (cfg.hooks && typeof cfg.hooks.onInit === "function") {
            cfg.hooks.onInit();
        }

        const loop = (now) => {
            const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
            lastTime = now;
            frameCount++;
            fpsAccum += dt;
            if (fpsAccum >= 0.5) {
                fps = Math.round(frameCount / fpsAccum);
                frameCount = 0;
                fpsAccum = 0;
            }

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            if (!cfg.settings.autoStart) {
                container.style.display = "none";
                if (cfg.hooks && typeof cfg.hooks.onUpdate === "function") {
                    cfg.hooks.onUpdate({ fps, activeDrops: 0 });
                }
                animId = requestAnimationFrame(loop);
                return;
            }
            if (container.style.display === "none") {
                container.style.display = "block";
            }
            syncCount();

            const speedMult = cfg.dropBehaviors.speedMultiplier;
            const gravity = cfg.dropBehaviors.gravity;
            const bounce = cfg.dropBehaviors.bounceFactor;
            const wind = cfg.dropBehaviors.windEffect;

            for (let i = 0; i < drops.length; i++) {
                const d = drops[i];
                if (cfg.settings.autoStart) {
                    d.vx += wind * 180 * dt;
                    d.vy += gravity * 28 * speedMult * dt;
                    d.x += d.vx * speedMult * dt;
                    d.y += d.vy * speedMult * dt;

                    if (d.y + d.r > canvas.height) {
                        d.y = canvas.height - d.r;
                        d.vy = -Math.abs(d.vy) * bounce;
                        if (Math.abs(d.vy) < 18) {
                            drops[i] = createDrop(false);
                            continue;
                        }
                    }
                    if (d.x < -30) d.x = canvas.width + 20;
                    if (d.x > canvas.width + 30) d.x = -20;
                }

                ctx.save();
                ctx.globalAlpha = d.alpha;
                if (cfg.settings.enableShadows) {
                    ctx.shadowColor = "rgba(251, 191, 36, 0.85)";
                    ctx.shadowBlur = 10;
                }
                const grad = ctx.createRadialGradient(
                    d.x - d.r * 0.3,
                    d.y - d.r * 0.3,
                    d.r * 0.1,
                    d.x,
                    d.y,
                    d.r
                );
                grad.addColorStop(0, "#fef9c3");
                grad.addColorStop(0.6, "#f59e0b");
                grad.addColorStop(1, "rgba(217, 119, 6, 0.1)");
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }

            if (cfg.hooks && typeof cfg.hooks.onUpdate === "function") {
                cfg.hooks.onUpdate({ fps, activeDrops: drops.length });
            }

            animId = requestAnimationFrame(loop);
        };

        animId = requestAnimationFrame(loop);

        // 對外暴露控制介面以便外部除錯或銷毀
        window.DropsCanvasEngine = {
            destroy: () => {
                if (animId) cancelAnimationFrame(animId);
                window.removeEventListener("resize", resize);
                container.innerHTML = "";
            },
            getStats: () => ({ fps, activeDrops: drops.length })
        };
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initDropsCanvas);
    } else {
        initDropsCanvas();
    }
})();
