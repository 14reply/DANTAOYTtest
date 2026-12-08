// =========================================================================
// ⚔️ 進階戰鬥計算、真傷計時與狀態判定核心模組 (combat-core.js)
// 萃取自：道家重地 - 紅塵內功 (v18_修為狀態新增靈引訣按鈕版)
// =========================================================================

(function (global) {
    "use strict";

    // =========================================================================
    // 1. 基礎擲骰、命中曲線與戰鬥數值計算核心 (CombatCore)
    // =========================================================================
    const CombatCore = (() => {
        /**
         * 擲 n 顆 s 面骰 (nDs)
         */
        const roll = (n, s) => {
            let sum = 0;
            for (let i = 0; i < n; i++) {
                sum += Math.floor(Math.random() * s) + 1;
            }
            return sum;
        };

        /**
         * 命中期望值非線性伸展函數（防止低命中時完全打不到）
         */
        const stretchedHitExpectedValue = (raw) => {
            if (raw >= 8) return Math.min(20, raw);
            const e = Math.min(30, 8 - raw);
            const frac = e / 30;
            const h = 2 * frac - frac * frac;
            return 8 - 7 * h;
        };

        /**
         * 根據期望值隨機取整計算最終命中閾值 (1 ~ 20)
         */
        const stretchHitValue = (raw) => {
            const hv = stretchedHitExpectedValue(raw);
            const lo = Math.floor(hv);
            const hvInt = lo + (Math.random() < (hv - lo) ? 1 : 0);
            return Math.max(1, Math.min(20, hvInt));
        };

        /**
         * 頭目戰最低保底命中下限 (1 ~ 5)
         */
        const physicalHitSoftFloor = (hitBonus, target) => {
            if (!target || !target.isBoss) return 1;
            return Math.max(1, Math.min(5, 1 + Math.floor(Math.max(0, Number(hitBonus) || 0) / 20)));
        };

        /**
         * 五行相剋倍率判定（金剋木、木剋土、土剋水、水剋火、火剋金）
         * 剋制：1.4 倍；被剋：0.6 倍；無剋制：1.0 倍
         */
        const elementCounterMult = (atkEle, defEle) => {
            if (!atkEle || !defEle || atkEle === "none" || defEle === "none") return 1.0;
            const counterMap = {
                gold: "wood",
                wood: "earth",
                earth: "water",
                water: "fire",
                fire: "gold"
            };
            if (counterMap[atkEle] === defEle) return 1.4;
            if (counterMap[defEle] === atkEle) return 0.6;
            return 1.0;
        };

        /**
         * 靈氣共鳴 / 法術傷害係數計算
         */
        const magicDamageCoef = (intSp, attrDefense = 0, spellTier = 1) => {
            const sp = Math.max(1, Math.min(33, intSp));
            const attr = Math.max(0, Math.min(1, attrDefense));
            const base = Math.max(0, 1 - attr + (3 * sp) / 32);
            const tierMult = 1 + Math.max(0, spellTier) / 10;
            return base * tierMult;
        };

        /**
         * 經典治療與靈力回復加成係數
         */
        const classicHealMagicBonus = (intVal) => {
            const int = Math.max(0, Math.floor(Number(intVal) || 0));
            if (int <= 9) return -1;
            if (int <= 11) return 0;
            if (int <= 14) return 1;
            if (int <= 17) return 2;
            if (int === 18) return 3;
            if (int <= 25) return int - 15;
            return Math.min(21, 10 + Math.floor((int - 25) / 5));
        };

        /**
         * 物理 / 功法單次攻擊完整判定（命中、大成功重擊、擦傷、暴擊、減傷、雙靈根五行剋制）
         */
        const computePhysicalStrike = ({
            playerLevel,
            baseAtk,
            weaponDice = 12,
            hitBonus = 0,
            critRate = 0.05,
            critDmg = 1.5,
            atkElement = "none",
            target,
            powerMult = 1.0,
            forceHeavy = false,
            forceHit = false
        }) => {
            const targetLv = target.reqLevel || Math.max(1, Math.floor(target.def / 2));
            const targetEffAc = -Math.floor(target.def * 0.4);
            const rawHitValue = playerLevel + hitBonus - targetLv - targetEffAc;
            let hitValue = stretchHitValue(rawHitValue);
            hitValue = Math.max(hitValue, physicalHitSoftFloor(hitBonus, target));

            const rollHit = roll(1, 20);
            let hit = false;
            let heavy = false;
            let graze = false;

            if (forceHeavy) {
                hit = true;
                heavy = true;
            } else if (forceHit) {
                hit = true;
            } else if (rollHit === 20) {
                hit = true;
                heavy = true;
            } else if (rollHit !== 1 && hitValue >= rollHit) {
                hit = true;
            } else if (rollHit === 19) {
                hit = true;
                graze = true;
            }

            if (!hit) {
                return { dmg: 0, hit: false, heavy: false, crit: false, graze: false, elemMult: 1, triggeredElement: "none" };
            }

            const isCrit = !graze && (Math.random() < critRate);
            const critMult = isCrit ? critDmg : 1.0;

            const diceRoll = heavy ? weaponDice : roll(1, weaponDice);
            const dr = Math.floor(target.def * 0.45);
            let inner = Math.floor((baseAtk + diceRoll) * powerMult * critMult) - dr;
            inner = Math.max(1, inner);

            if (graze) {
                inner = Math.max(1, Math.floor(inner * 0.5));
            }

            const atkElements = Array.isArray(atkElement)
                ? (atkElement.length > 0 ? atkElement : ["none"])
                : [atkElement || "none"];

            let elemMult = 1.0;
            let triggeredElement = atkElements[0] || "none";
            atkElements.forEach((el) => {
                const m = elementCounterMult(el, target.element || "none");
                if (m > elemMult) {
                    elemMult = m;
                    triggeredElement = el;
                } else if (elemMult === 1.0 && m < 1.0) {
                    elemMult = m;
                    triggeredElement = el;
                }
            });

            const finalDmg = Math.max(1, Math.floor(inner * elemMult));

            return {
                dmg: finalDmg,
                hit: true,
                heavy,
                crit: isCrit,
                graze,
                elemMult,
                triggeredElement
            };
        };

        /**
         * 怪物掉落靈氣（金幣）曲線公式
         */
        const computeMonsterGold = (lv, isBoss = false) => {
            const level = Math.max(1, Number(lv) || 1);
            const mean = 20 + 3 * level + 0.06 * level * level;
            const mult = isBoss ? 2.5 : 1.0;
            const min = Math.max(1, Math.round(mean * 0.65 * mult));
            const max = Math.max(min, Math.round(mean * 1.35 * mult));
            const base = min + Math.floor(Math.random() * (max - min + 1));
            return Math.max(1, Math.floor(base * (0.9 + Math.random() * 0.2)));
        };

        const DEFEAT_ENDINGS = [
            "對方悻悻然地登出下線了。",
            "對方抱頭鼠竄地躲回村。",
            "對方怒拔線，畫面直接斷線了。",
            "對方開始對你客氣，連買食物都先問好。",
            "對方默默把剛剛的狠話全刪了。",
            "對方裝作沒事，轉身就按了轉化對決。",
            "對方突然安靜了。",
            "對方說剛剛只是測試你的轉化。",
            "對方改口說大家都是朋友。",
            "對方當場被你的威壓壓制，負重超過 100%。",
            "對方承認今天手比較滑。",
            "對方把你加入了「先不要惹」名單。",
            "對方的狠話被你的最後一個轉化打散了。",
            "對方回村後默默補滿HP。",
            "對方從此學會先看你的裝備再說話。",
            "對方示弱到開始稱讚你的操作。",
            "對方想說剛剛只是友情切磋。",
            "對方的自信被你轉化到需要回村維修。",
            "對方的囂張成了稀有掉落物進階書。",
            "對方把你尊稱為大佬，語氣非常真誠。",
            "對方留下敗者的背影，消失在傳送門裡。"
        ];

        const getRandomDefeatEnding = () => {
            return DEFEAT_ENDINGS[Math.floor(Math.random() * DEFEAT_ENDINGS.length)];
        };

        return {
            roll,
            stretchedHitExpectedValue,
            stretchHitValue,
            physicalHitSoftFloor,
            elementCounterMult,
            magicDamageCoef,
            classicHealMagicBonus,
            computePhysicalStrike,
            computeMonsterGold,
            DEFEAT_ENDINGS,
            getRandomDefeatEnding
        };
    })();

    // =========================================================================
    // 2. 狀態判定核心 (CombatStateResolver)
    //    負責：玩家四維總屬性彙算、活躍天數功能解鎖門檻、地圖宗門互斥/前置狀態、頭目多段變身判定
    // =========================================================================
    const CombatStateResolver = (() => {
        const RARITY_VAL = {
            common: 1,
            uncommon: 2,
            rare: 3,
            epic: 4,
            legendary: 5
        };

        /**
         * 計算玩家最終戰鬥面板屬性（裝備 + 被動心法 + 雙五行天靈根）
         */
        const calculatePlayerCombatStats = ({
            player,
            equipment = {},
            skills = [],
            equippedCards = [],
            cardsDatabase = []
        }) => {
            let eqAtk = 0;
            let eqDef = 0;
            let weaponDice = 12;

            Object.values(equipment).forEach((item) => {
                if (item) {
                    eqAtk += (item.atk || 0) + (item.enhance || 0) * 3;
                    eqDef += (item.def || 0) + (item.enhance || 0) * 2;
                    if (item.slot === "weapon") {
                        weaponDice = 12 + (RARITY_VAL[item.rarity] || 1) * 4 + (item.enhance || 0) * 2;
                    }
                }
            });

            let passiveAtkMul = 0;
            let passiveDefMul = 0;
            let passiveHpMul = 0;
            let passiveMpBonus = 0;
            let passiveDodge = 0;
            let passiveCritDmg = 0;
            let hitBonus = 0;

            skills.filter((s) => s.learned).forEach((s) => {
                if (s.id === "sk_4") { passiveAtkMul += 0.2; passiveMpBonus += 100; }
                if (s.id === "sk_5") { passiveHpMul += 0.3; passiveDefMul += 0.3; passiveMpBonus += 200; }
                if (s.id === "sk_6") { passiveDodge += 0.15; hitBonus += 8; }
                if (s.id === "sk_8") { passiveHpMul += 0.25; passiveDefMul += 0.15; }
                if (s.id === "sk_9") { passiveAtkMul += 0.25; passiveDefMul += 0.25; passiveCritDmg += 0.35; }
                if (s.id === "sk_11") { passiveDefMul += 0.4; hitBonus += 12; }
            });

            let cardAtkMul = 0;
            let cardDefMul = 0;
            let cardHpMul = 0;
            let cardMpAdd = 0;
            let cardCritBonus = 0;
            let cardCritDmgBonus = 0;
            let comboChance = 0.08;
            const activeElements = [];

            equippedCards.slice(0, 2).forEach((cId) => {
                const c = cardsDatabase.find((x) => x.id === cId);
                if (c) {
                    if (!activeElements.includes(c.element)) activeElements.push(c.element);
                    if (c.stats) {
                        if (c.stats.atkBonus) cardAtkMul += c.stats.atkBonus;
                        if (c.stats.defBonus) cardDefMul += c.stats.defBonus;
                        if (c.stats.hpBonus) cardHpMul += c.stats.hpBonus;
                        if (c.stats.mpMaxAdd) cardMpAdd += c.stats.mpMaxAdd;
                        if (c.stats.critBonus) cardCritBonus += c.stats.critBonus;
                        if (c.stats.critDmgBonus) cardCritDmgBonus += c.stats.critDmgBonus;
                        if (c.stats.comboBonus) comboChance += c.stats.comboBonus;
                    }
                }
            });

            const activeElement = activeElements[0] || "none";
            const finalAtk = Math.floor((player.baseAtk + eqAtk) * (1 + passiveAtkMul + cardAtkMul));
            const finalDef = Math.floor((player.baseDef + eqDef) * (1 + passiveDefMul + cardDefMul));
            const finalMaxHp = Math.floor(player.maxHp * (1 + passiveHpMul + cardHpMul));
            const finalMaxMp = player.maxMp + passiveMpBonus + cardMpAdd;
            const finalCrit = player.critChance + cardCritBonus;
            const finalCritDmg = player.critDmg + passiveCritDmg + cardCritDmgBonus;
            const finalDodge = player.dodgeChance + passiveDodge;

            return {
                finalAtk,
                finalDef,
                finalMaxHp,
                finalMaxMp,
                finalCrit,
                finalCritDmg,
                finalDodge,
                weaponDice,
                hitBonus,
                comboChance,
                activeElement,
                activeElements
            };
        };

        /**
         * 依據活躍天數判定系統功能解鎖狀態
         */
        const resolveFeatureUnlocks = (activeDaysCount = 1) => {
            const days = Math.max(1, Number(activeDaysCount) || 1);
            return {
                activeDaysCount: days,
                isCultivationStatusUnlocked: days >= 7,      // 7天：修為狀態數值
                isNewbieCenterUnlocked: days >= 7,           // 7天：新手中心
                isDropsUnlocked: days >= 10,                 // 10天：靈氣水滴物理畫布
                isDpsTrackerUnlocked: days >= 28,            // 28天：即時 DPS 追蹤器
                isWuxiaVfxUnlocked: days >= 28,              // 28天：WuxiaVFX 特效
                isComboResonanceUnlocked: days >= 28,        // 28天：雙擊追擊與靈氣共鳴
                doMobTransform: days >= 35,                  // 35天：頭目多段變身
                isAuditUnlocked: days >= 35,                 // 35天：效率統計與掉落追蹤
                isElementSwitchAndColorUnlocked: days >= 61, // 61天：五行天靈根即時切換與傷害色彩連動
                isNpcTrialUnlocked: days >= 126              // 126天：空界試煉
            };
        };

        /**
         * 地圖宗門永久互斥封印狀態判定（五蘊仙田 map_3 vs 三清洞府 map_4 / 輪迴境考 map_5）
         */
        const isMapMutexLocked = (map, unlockedMaps = [], allMaps = []) => {
            if (!map) return false;
            if (map.mutexMapId && unlockedMaps.includes(map.mutexMapId)) return true;
            if (map.id === "map_5") {
                const sanQingMap = allMaps.find((m) => m.id === "map_4");
                if (sanQingMap && sanQingMap.mutexMapId && unlockedMaps.includes(sanQingMap.mutexMapId)) {
                    return true;
                }
            }
            return false;
        };

        /**
         * 地圖前置條件缺失判定（輪迴境考 map_5 需先開啟三清洞府 map_4）
         */
        const isMapPrereqMissing = (map, unlockedMaps = [], allMaps = []) => {
            if (!map) return false;
            return map.id === "map_5" && !isMapMutexLocked(map, unlockedMaps, allMaps) && !unlockedMaps.includes("map_4");
        };

        /**
         * 綜合地圖可進入狀態判定
         */
        const evaluateMapAccess = (map, playerLevel, unlockedMaps = [], allMaps = []) => {
            const mutexLocked = isMapMutexLocked(map, unlockedMaps, allMaps);
            const prereqMissing = isMapPrereqMissing(map, unlockedMaps, allMaps);
            const levelLocked = playerLevel < (map.reqLevel || 1);
            return {
                canEnter: !mutexLocked && !prereqMissing && !levelLocked,
                mutexLocked,
                prereqMissing,
                levelLocked
            };
        };

        /**
         * 頭目多段變身狀態判定
         */
        const checkMonsterTransform = ({ monster, newMonsterHp, doMobTransform }) => {
            if (!doMobTransform || !monster || !monster.transformTo) {
                return { transformed: false };
            }
            const threshold = monster.transformHpPct || 0.5;
            if (newMonsterHp <= monster.maxHp * threshold) {
                const nextStage = monster.transformTo;
                const nextMonster = {
                    ...nextStage,
                    maxHp: nextStage.hp,
                    reqLevel: monster.reqLevel
                };
                const logMessage = monster.transformLogText
                    ? `⚡ 《${monster.name}》${monster.transformLogText}`
                    : `⚡ 《${monster.name}》的身軀迸發妖力——變身為《${nextStage.name}》！`;
                return {
                    transformed: true,
                    nextMonster,
                    nextHp: nextStage.hp,
                    logMessage
                };
            }
            return { transformed: false };
        };

        return {
            calculatePlayerCombatStats,
            resolveFeatureUnlocks,
            isMapMutexLocked,
            isMapPrereqMissing,
            evaluateMapAccess,
            checkMonsterTransform
        };
    })();

    // =========================================================================
    // 3. 伴生小主靈「29 秒場域威壓」固定真實傷害計時引擎 (SpiritTrueDamageTimer)
    // =========================================================================
    class SpiritTrueDamageTimer {
        constructor({
            intervalSec = 29,
            dmgPerSpirit = 1000,
            onTick = null,
            onTrigger = null
        } = {}) {
            this.intervalSec = intervalSec;
            this.dmgPerSpirit = dmgPerSpirit;
            this.cooldown = intervalSec;
            this.isRunning = false;
            this.timerId = null;
            this.onTick = onTick;
            this.onTrigger = onTrigger;
            this.contextProvider = null;
        }

        /**
         * 綁定即時戰鬥狀態讀取器，避免閉包過期 (Stale Closure)
         * provider 需回傳：{ inBattle, currentMonster, monsterHp, spiritCount }
         */
        bindContext(provider) {
            this.contextProvider = provider;
        }

        /**
         * 計算當前小主靈總固定真實傷害（無視防禦）
         */
        computeTrueDamage(spiritCount) {
            const count = Math.max(0, Number(spiritCount) || 0);
            return count * this.dmgPerSpirit;
        }

        /**
         * 啟動 1 秒步進倒數計時器
         */
        start() {
            if (this.isRunning) return;
            this.isRunning = true;
            this.cooldown = this.intervalSec;
            if (typeof this.onTick === "function") {
                this.onTick(this.cooldown);
            }

            this.timerId = setInterval(() => {
                const ctx = typeof this.contextProvider === "function" ? this.contextProvider() : null;
                if (!ctx || !ctx.inBattle || !ctx.currentMonster || (ctx.spiritCount || 0) <= 0) {
                    this.resetCooldown();
                    return;
                }

                if (this.cooldown <= 1) {
                    const spiritCount = Math.max(1, Number(ctx.spiritCount) || 1);
                    const totalTrueDmg = this.computeTrueDamage(spiritCount);
                    const nextHp = Math.max(0, (ctx.monsterHp || 0) - totalTrueDmg);

                    if (typeof this.onTrigger === "function" && ctx.monsterHp > 0) {
                        this.onTrigger({
                            spiritCount,
                            totalTrueDmg,
                            nextHp,
                            isKill: nextHp <= 0,
                            monster: ctx.currentMonster
                        });
                    }
                    this.cooldown = this.intervalSec;
                } else {
                    this.cooldown -= 1;
                }

                if (typeof this.onTick === "function") {
                    this.onTick(this.cooldown);
                }
            }, 1000);
        }

        /**
         * 重置蓄力秒數回 29 秒
         */
        resetCooldown() {
            this.cooldown = this.intervalSec;
            if (typeof this.onTick === "function") {
                this.onTick(this.cooldown);
            }
        }

        /**
         * 停止並銷毀計時器
         */
        stop() {
            if (this.timerId) {
                clearInterval(this.timerId);
                this.timerId = null;
            }
            this.isRunning = false;
            this.cooldown = this.intervalSec;
        }
    }

    // =========================================================================
    // 4. 單回合完整戰鬥結算管線 (executeCombatRound)
    // =========================================================================
    const executeCombatRound = ({
        player,
        stats,
        currentMonster,
        monsterHp,
        usedSkill = null,
        equippedCards = [],
        unlocks = {},
        rollQuestAndMaterialDrops = null,
        mapId = "map_1"
    }) => {
        const events = [];
        let nextPlayerHp = player.hp;
        let nextPlayerMp = player.mp;
        let dmgPower = 1;
        let mpSteal = 0;

        if (usedSkill) {
            if (nextPlayerMp < usedSkill.cost) {
                return {
                    aborted: true,
                    reason: "INSUFFICIENT_MP",
                    events: [{ type: "log", level: "danger", text: "內力不足，別一直想著出大招！" }]
                };
            }
            dmgPower = usedSkill.power || 1;
            if (usedSkill.id === "sk_10") mpSteal = 25;
            nextPlayerMp = Math.min(stats.finalMaxMp, nextPlayerMp - usedSkill.cost + mpSteal);
        }

        let totalRoundDmg = 0;
        let strikeCount = 0;

        // 1. 主攻擊判定
        const mainStrike = CombatCore.computePhysicalStrike({
            playerLevel: player.level,
            baseAtk: stats.finalAtk,
            weaponDice: stats.weaponDice,
            hitBonus: stats.hitBonus,
            critRate: stats.finalCrit,
            critDmg: stats.finalCritDmg,
            atkElement: stats.activeElements,
            target: currentMonster,
            powerMult: dmgPower,
            forceHeavy: !!(usedSkill && usedSkill.forceHeavy),
            forceHit: !!(usedSkill && usedSkill.forceHit)
        });

        if (!mainStrike.hit) {
            events.push({
                type: "vfx_hit",
                payload: { dmg: 0, element: unlocks.isElementSwitchAndColorUnlocked ? stats.activeElement : "none", isMiss: true }
            });
            events.push({
                type: "log",
                level: "info",
                text: usedSkill
                    ? `你施展【${usedSkill.name}】，但招式被《${currentMonster.name}》閃避未命中！`
                    : `你發動吸氣吐氣，但未命中《${currentMonster.name}》！`
            });
        } else {
            const hitElem = unlocks.isElementSwitchAndColorUnlocked
                ? (mainStrike.triggeredElement || stats.activeElement)
                : "none";
            const elemAdvantageLabel = mainStrike.elemMult > 1
                ? "五行剋制×1.4"
                : mainStrike.elemMult < 1
                    ? "五行被剋×0.6"
                    : "";

            events.push({
                type: "vfx_hit",
                payload: {
                    dmg: mainStrike.dmg,
                    element: hitElem,
                    isCrit: mainStrike.crit,
                    isHeavy: mainStrike.heavy,
                    isGraze: !!mainStrike.graze,
                    label: elemAdvantageLabel
                }
            });

            totalRoundDmg += mainStrike.dmg;
            strikeCount++;

            const tags = [];
            if (mainStrike.heavy) tags.push("重擊!");
            if (mainStrike.crit) tags.push("暴擊!");
            if (mainStrike.graze) tags.push("擦傷50%");
            if (mainStrike.elemMult > 1) tags.push("五行剋制×1.4");
            if (mainStrike.elemMult < 1) tags.push("五行被剋×0.6");
            const tagStr = tags.length > 0 ? ` (${tags.join(" · ")})` : "";

            events.push({
                type: "log",
                level: mainStrike.crit || mainStrike.heavy ? "crit" : "player",
                text: usedSkill
                    ? `你施展【${usedSkill.name}】！造成 ${mainStrike.dmg} 點轉化${tagStr}${mpSteal > 0 ? ` 並汲取 ${mpSteal} 點內力` : ""}`
                    : `你發動恢復吸氣吐氣一次，造成 ${mainStrike.dmg} 點轉化${tagStr}`
            });

            // 2. 雙擊連環追擊判定（活躍 28 天解鎖）
            if (unlocks.isComboResonanceUnlocked && Math.random() < stats.comboChance) {
                const comboRes = CombatCore.computePhysicalStrike({
                    playerLevel: player.level,
                    baseAtk: stats.finalAtk,
                    weaponDice: stats.weaponDice,
                    hitBonus: stats.hitBonus,
                    critRate: stats.finalCrit,
                    critDmg: stats.finalCritDmg,
                    atkElement: stats.activeElements,
                    target: currentMonster,
                    powerMult: 0.75
                });
                if (comboRes.hit) {
                    totalRoundDmg += comboRes.dmg;
                    strikeCount++;
                    const comboElem = unlocks.isElementSwitchAndColorUnlocked
                        ? (comboRes.triggeredElement || stats.activeElements[1] || stats.activeElement)
                        : "none";
                    events.push({
                        type: "vfx_hit",
                        delayMs: 140,
                        payload: {
                            dmg: comboRes.dmg,
                            element: comboElem,
                            isCrit: comboRes.crit,
                            isHeavy: comboRes.heavy,
                            isGraze: !!comboRes.graze,
                            label: "連環雙擊"
                        }
                    });
                    events.push({
                        type: "log",
                        level: "crit",
                        text: `【雙擊】靈氣連環追擊《${currentMonster.name}》，追加 ${comboRes.dmg} 點轉化！`
                    });
                }
            }
        }

        // 3. 天地靈氣共鳴光束判定（活躍 28 天解鎖，水靈根提升至 35%）
        const resonanceChance = equippedCards.includes("card_water") ? 0.35 : 0.15;
        if (unlocks.isComboResonanceUnlocked && Math.random() < resonanceChance) {
            const spCoef = CombatCore.magicDamageCoef(12 + Math.floor(player.level / 5), 0.1, 2);
            const lightDmg = Math.max(5, Math.floor((CombatCore.roll(2, 12) + stats.finalAtk * 0.4) * spCoef));
            totalRoundDmg += lightDmg;
            strikeCount++;
            const mpRecover = Math.max(2, Math.floor(lightDmg / 10));
            nextPlayerMp = Math.min(stats.finalMaxMp, nextPlayerMp + mpRecover);

            events.push({
                type: "vfx_hit",
                delayMs: 220,
                payload: { dmg: lightDmg, element: "water", isHeavy: true, label: "共鳴光束" }
            });
            events.push({
                type: "log",
                level: "heal",
                text: `【共鳴】天地光束降臨，對《${currentMonster.name}》造成 ${lightDmg} 點無屬性魔法轉化並回復 ${mpRecover} 內力！`
            });
        }

        // 水天靈根 10% 活血回復
        if (unlocks.isComboResonanceUnlocked && equippedCards.includes("card_water") && totalRoundDmg > 0) {
            const healAmt = Math.floor(totalRoundDmg * 0.1);
            if (healAmt > 0) {
                nextPlayerHp = Math.min(stats.finalMaxHp, nextPlayerHp + healAmt);
            }
        }

        const nextMonsterHp = Math.max(0, monsterHp - totalRoundDmg);

        // 4. 頭目多段變身判定（活躍 35 天解鎖）
        const transformResult = CombatStateResolver.checkMonsterTransform({
            monster: currentMonster,
            newMonsterHp: nextMonsterHp,
            doMobTransform: !!unlocks.doMobTransform
        });

        if (transformResult.transformed) {
            events.push({ type: "log", level: "legend", text: transformResult.logMessage });
            return {
                aborted: false,
                outcome: "TRANSFORM",
                totalRoundDmg,
                strikeCount,
                nextPlayerHp,
                nextPlayerMp,
                nextMonster: transformResult.nextMonster,
                nextMonsterHp: transformResult.nextHp,
                events
            };
        }

        // 5. 怪物敗北判定
        if (nextMonsterHp <= 0) {
            const ending = CombatCore.getRandomDefeatEnding();
            const curveCoins = CombatCore.computeMonsterGold(currentMonster.reqLevel || player.level, currentMonster.isBoss);
            const gainedCoins = Math.max(currentMonster.coins || 0, curveCoins);
            const materialDrops = typeof rollQuestAndMaterialDrops === "function"
                ? rollQuestAndMaterialDrops(currentMonster, mapId)
                : [];

            events.push({
                type: "log",
                level: "success",
                text: `【成功轉化】擊敗《${currentMonster.name}》！${ending}`
            });

            return {
                aborted: false,
                outcome: "WIN",
                totalRoundDmg,
                strikeCount,
                nextPlayerHp,
                nextPlayerMp,
                nextMonsterHp: 0,
                rewards: {
                    exp: currentMonster.exp || 0,
                    coins: gainedCoins,
                    materialDrops
                },
                events
            };
        }

        // 6. 怪物反擊與木靈根回合回復判定
        const dodged = Math.random() < stats.finalDodge;
        if (dodged) {
            events.push({
                type: "vfx_player_status",
                payload: { title: "✨ 體法輕靈 · 身法迴避", mainText: "完美閃避 DODGE", tone: "dodge" }
            });
            events.push({
                type: "log",
                level: "heal",
                text: `《${currentMonster.name}》發動攻擊，你體法敏捷閃避了傷害！`
            });
        } else {
            const enemyDmg = Math.max(1, Math.floor(currentMonster.atk - stats.finalDef * 0.5));
            nextPlayerHp = Math.max(0, nextPlayerHp - enemyDmg);
            events.push({ type: "vfx_screen_shake", isPlayerHurt: true });
            events.push({
                type: "vfx_player_status",
                payload: {
                    title: `🩸 遭《${currentMonster.name}》擊中`,
                    mainText: `氣血受損 -${enemyDmg.toLocaleString()}`,
                    tone: "hurt"
                }
            });
            events.push({
                type: "log",
                level: "enemy",
                text: `《${currentMonster.name}》發動攻擊，對你造成 ${enemyDmg} 點傷害！`
            });

            if (nextPlayerHp <= 0) {
                nextPlayerHp = Math.floor(stats.finalMaxHp * 0.3);
                events.push({
                    type: "log",
                    level: "danger",
                    text: `【不幸身亡】你被《${currentMonster.name}》重創倒地，狼狽逃回安全區調息...`
                });
                return {
                    aborted: false,
                    outcome: "LOSE",
                    totalRoundDmg,
                    strikeCount,
                    nextPlayerHp,
                    nextPlayerMp,
                    nextMonsterHp,
                    events
                };
            }
        }

        if (equippedCards.includes("card_wood")) {
            const woodRegen = Math.floor(stats.finalMaxHp * 0.06);
            nextPlayerHp = Math.min(stats.finalMaxHp, nextPlayerHp + woodRegen);
            events.push({
                type: "vfx_player_status",
                delayMs: 260,
                payload: {
                    title: "🌿 木天靈根 · 生機回流",
                    mainText: `氣血回復 +${woodRegen.toLocaleString()}`,
                    tone: "heal"
                }
            });
            events.push({
                type: "log",
                level: "heal",
                text: `【木天靈根·羈絆】觸發，回復 ${woodRegen} 點生命值！`
            });
        }

        return {
            aborted: false,
            outcome: "CONTINUE",
            totalRoundDmg,
            strikeCount,
            nextPlayerHp,
            nextPlayerMp,
            nextMonsterHp,
            events
        };
    };

    // =========================================================================
    // 模組匯出（相容瀏覽器全域變數與 CommonJS / ES Module）
    // =========================================================================
    const exportedModule = {
        CombatCore,
        CombatStateResolver,
        SpiritTrueDamageTimer,
        executeCombatRound
    };

    if (typeof module !== "undefined" && module.exports) {
        module.exports = exportedModule;
    }
    if (global) {
        global.CombatCore = CombatCore;
        global.CombatStateResolver = CombatStateResolver;
        global.SpiritTrueDamageTimer = SpiritTrueDamageTimer;
        global.executeCombatRound = executeCombatRound;
    }
})(typeof window !== "undefined" ? window : globalThis);
