// =========================================================================
// 💾 save-manager.js — 存檔、讀檔、活躍天數與累計資料管理模組
// 適用於《紅塵內功》Web 遊戲（支援 IndexedDB、存檔密鑰編解碼、舊檔正規化與合併、萬界轉職面板存檔同步）
// =========================================================================

(function (global) {
  "use strict";

  const DB_NAME = "WuxiaDB";
  const DB_VERSION = 1;
  const STORE_SAVES = "saves";
  const STORE_META = "meta";
  const KEY_ACTIVE_ID = "active_id";
  const SYNC_CHANNEL_NAME = "wuxia_progress_sync";

  const DEFAULT_TITLE_LIST = [
    "凡人一枚",
    "無瘋不起浪",
    "九天尊者",
    "求勝率大師",
    "太極宗師",
    "逍遙散人",
    "損壽魔尊"
  ];

  const DEFAULT_SKILL_IDS = [
    "sk_1", "sk_2", "sk_3", "sk_4", "sk_5", "sk_6",
    "sk_7", "sk_8", "sk_9", "sk_10", "sk_11", "sk_12"
  ];

  const DEFAULT_SLOT_KEYS = ["weapon", "helmet", "armor", "boots", "ring", "relic"];

  const DEFAULT_STREAK_MILESTONES = [
    { days: 1, title: "初入仙途・首日簽到", coins: 150, stones: 1, desc: "靈氣 +150、進階書 x1" },
    { days: 3, title: "三日築基・持之以恆", coins: 500, stones: 3, desc: "靈氣 +500、進階書 x3" },
    { days: 7, title: "七星連珠・週期圓滿", coins: 1500, stones: 6, desc: "靈氣 +1,500、進階書 x6" },
    { days: 14, title: "半月凝丹・道心穩固", coins: 4000, stones: 12, desc: "靈氣 +4,000、進階書 x12" },
    { days: 30, title: "月圓合道・不滅金身", coins: 12000, stones: 25, desc: "靈氣 +12,000、進階書 x25" }
  ];

  /**
   * 建立預設「都市靈能·萬界轉職面板」(classCodex) 狀態結構
   * 同步對應 index_codex_draggable-v3_3_2.html 的雙命格卡槽與性別設定
   * @returns {{
   *   equippedSlots: Array<{pathId: number, tier: number}|null>,
   *   activeSlotIndex: number,
   *   activeJob: {pathId: number, tier: number}|null,
   *   equippedGender: "male"|"female"
   * }}
   */
  function createDefaultClassCodex() {
    const defaultSlots = [
      { pathId: 2, tier: 0 }, // 卡槽 1 預設：新手✦射手↔便利店員
      { pathId: 1, tier: 0 }  // 卡槽 2 預設：新手✦隱藏職業↔觀察者ALLinONE
    ];
    return {
      equippedSlots: defaultSlots.map((slot) => ({ ...slot })),
      activeSlotIndex: 0,
      activeJob: { ...defaultSlots[0] },
      equippedGender: "male"
    };
  }

  /**
   * 正規化單一轉職卡槽項目（允許 null 代表「無覺醒者 / 未裝備」）
   * @param {*} rawSlot
   * @returns {{ pathId: number, tier: number }|null}
   */
  function normalizeCodexSlot(rawSlot) {
    if (rawSlot === null) return null;
    if (!rawSlot || typeof rawSlot !== "object") return null;

    const pathId = Number(rawSlot.pathId);
    const tier = Number(rawSlot.tier);
    if (!Number.isInteger(pathId) || pathId < 1 || pathId > 12) return null;
    if (!Number.isInteger(tier) || tier < 0 || tier > 4) return null;

    return { pathId, tier };
  }

  /**
   * 正規化「都市靈能·萬界轉職面板」(classCodex) 資料
   * @param {*} rawCodex
   * @returns {{
   *   equippedSlots: Array<{pathId: number, tier: number}|null>,
   *   activeSlotIndex: number,
   *   activeJob: {pathId: number, tier: number}|null,
   *   equippedGender: "male"|"female"
   * }}
   */
  function normalizeClassCodex(rawCodex) {
    const defaults = createDefaultClassCodex();
    if (!rawCodex || typeof rawCodex !== "object") {
      return defaults;
    }

    let equippedSlots;
    if (Array.isArray(rawCodex.equippedSlots)) {
      const slot0 = Object.prototype.hasOwnProperty.call(rawCodex.equippedSlots, 0)
        ? normalizeCodexSlot(rawCodex.equippedSlots[0])
        : defaults.equippedSlots[0];
      const slot1 = Object.prototype.hasOwnProperty.call(rawCodex.equippedSlots, 1)
        ? normalizeCodexSlot(rawCodex.equippedSlots[1])
        : defaults.equippedSlots[1];
      equippedSlots = [slot0, slot1];
    } else {
      equippedSlots = defaults.equippedSlots.map((slot) => ({ ...slot }));
    }

    const activeSlotIndex = rawCodex.activeSlotIndex === 1 ? 1 : 0;

    // 若舊檔有單獨傳入 activeJob 但未寫入對應卡槽，則補齊至該卡槽
    if (
      Object.prototype.hasOwnProperty.call(rawCodex, "activeJob") &&
      !Array.isArray(rawCodex.equippedSlots)
    ) {
      equippedSlots[activeSlotIndex] = normalizeCodexSlot(rawCodex.activeJob);
    }

    const currentSlot = equippedSlots[activeSlotIndex];
    const activeJob = currentSlot ? { ...currentSlot } : null;
    const equippedGender = rawCodex.equippedGender === "female" ? "female" : "male";

    return {
      equippedSlots,
      activeSlotIndex,
      activeJob,
      equippedGender
    };
  }

  /**
   * 取得帳號的轉職面板狀態（保證回傳正規化後的完整結構）
   * @param {object} acc
   * @returns {object}
   */
  function getClassCodexState(acc) {
    return normalizeClassCodex(acc?.classCodex);
  }

  /**
   * 更新單一帳號的轉職面板狀態（支援部分欄位更新，並自動維持 activeJob 與 activeSlotIndex 一致）
   * @param {object} acc
   * @param {object} [patch={}]
   * @returns {object}
   */
  function updateClassCodexState(acc, patch = {}) {
    if (!acc || typeof acc !== "object") return acc;
    const current = getClassCodexState(acc);
    const nextPatch = patch && typeof patch === "object" ? patch : {};

    const nextSlots = Array.isArray(nextPatch.equippedSlots)
      ? [
          normalizeCodexSlot(nextPatch.equippedSlots[0]),
          normalizeCodexSlot(nextPatch.equippedSlots[1])
        ]
      : current.equippedSlots.map((slot) => (slot ? { ...slot } : null));

    const nextSlotIndex =
      nextPatch.activeSlotIndex === 0 || nextPatch.activeSlotIndex === 1
        ? nextPatch.activeSlotIndex
        : current.activeSlotIndex;

    // 若呼叫端明確指定 activeJob（包含設為 null 卸下職業），同步寫回當前卡槽
    if (Object.prototype.hasOwnProperty.call(nextPatch, "activeJob")) {
      nextSlots[nextSlotIndex] = normalizeCodexSlot(nextPatch.activeJob);
    }

    const nextGender =
      nextPatch.equippedGender === "male" || nextPatch.equippedGender === "female"
        ? nextPatch.equippedGender
        : current.equippedGender;

    const normalizedNext = normalizeClassCodex({
      equippedSlots: nextSlots,
      activeSlotIndex: nextSlotIndex,
      activeJob: nextSlots[nextSlotIndex],
      equippedGender: nextGender
    });

    return {
      ...acc,
      classCodex: normalizedNext
    };
  }

  /**
   * 取得本地日期鍵值（YYYY-MM-DD）
   * @param {number} [ts=Date.now()]
   * @returns {string}
   */
  function getLocalDateKey(ts = Date.now()) {
    const d = new Date(ts);
    if (Number.isNaN(d.getTime())) {
      const now = new Date();
      return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    }
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  /**
   * 初始化 IndexedDB 資料庫
   * @returns {Promise<IDBDatabase>}
   */
  function initDB() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === "undefined") {
        reject(new Error("目前環境不支援 IndexedDB"));
        return;
      }
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_SAVES)) {
          db.createObjectStore(STORE_SAVES, { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains(STORE_META)) {
          db.createObjectStore(STORE_META, { keyPath: "key" });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * 建立預設新角色帳號結構
   * @param {string} [name="無名凡人"]
   * @param {string} [title="凡人一枚"]
   * @param {string[]} [skillIds=DEFAULT_SKILL_IDS]
   * @returns {object}
   */
  function createInitialAccount(name = "無名凡人", title = DEFAULT_TITLE_LIST[0], skillIds = DEFAULT_SKILL_IDS) {
    const todayKey = getLocalDateKey();
    const baseSkills = Array.isArray(skillIds) && skillIds.length > 0
      ? skillIds.map((id) => ({ id, learned: id === "sk_1", level: 1 }))
      : DEFAULT_SKILL_IDS.map((id) => ({ id, learned: id === "sk_1", level: 1 }));

    return {
      id: "acc_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      createdAt: Date.now(),
      activeDays: [todayKey],
      dailyActivity: {
        [todayKey]: { kills: 0, coins: 0, exp: 0, logins: 1 }
      },
      claimedStreakMilestones: [],
      claimedNewbiePacks: [],
      totalKills: 0,
      totalCoinsEarned: 200,
      unlockedMaps: ["map_1", "map_2"],
      completedTrials: [],
      reincarnation: {
        isReincarnated: false,
        count: 0,
        hasLittleSpirit: false,
        clearedSamsaraMap: false
      },
      classCodex: createDefaultClassCodex(),
      player: {
        name,
        title,
        level: 1,
        exp: 0,
        maxExp: 100,
        hp: 200,
        maxHp: 200,
        mp: 100,
        maxMp: 100,
        baseAtk: 25,
        baseDef: 8,
        critChance: 0.05,
        critDmg: 1.5,
        dodgeChance: 0.05,
        coins: 200,
        enhanceStones: 5
      },
      equipment: {
        weapon: { id: "eq_w1", name: "魔幻夢境地圖", slot: "weapon", rarity: "common", atk: 10, def: 0, enhance: 0 },
        helmet: null,
        armor: { id: "eq_a1", name: "粗布麻衣", slot: "armor", rarity: "common", atk: 0, def: 5, enhance: 0 },
        boots: null,
        ring: null,
        relic: null
      },
      inventory: [
        { id: "pot_1", name: "緗蛋吐司", type: "potion", hpRestore: 250, count: 3, desc: "回復 250 點生命值" },
        { id: "pot_2", name: "真緗咖啡", type: "potion", mpRestore: 120, count: 2, desc: "回復 120 點內力值" }
      ],
      skills: baseSkills,
      equippedCards: []
    };
  }

  /**
   * 正規化單一帳號資料（相容舊版存檔欄位與缺漏屬性，含 classCodex 轉職命格）
   * @param {object} rawAcc
   * @param {number} [index=0]
   * @param {Array<object>} [skillCatalog] - 可選傳入 SKILLS_DATABASE 以補全完整技能物件
   * @returns {object}
   */
  function normalizeAccount(rawAcc, index = 0, skillCatalog = null) {
    const safeName = rawAcc?.player?.name ? String(rawAcc.player.name) : `過客_${index + 1}`;
    const safeTitle = rawAcc?.player?.title ? String(rawAcc.player.title) : DEFAULT_TITLE_LIST[0];
    const base = createInitialAccount(safeName, safeTitle);

    const rawPlayer = rawAcc?.player && typeof rawAcc.player === "object" ? rawAcc.player : {};
    const mergedPlayer = {
      ...base.player,
      ...rawPlayer,
      name: safeName,
      title: safeTitle,
      level: Math.max(1, Number(rawPlayer.level) || 1),
      exp: Math.max(0, Number(rawPlayer.exp) || 0),
      maxExp: Math.max(10, Number(rawPlayer.maxExp) || 100),
      maxHp: Math.max(1, Number(rawPlayer.maxHp) || 200),
      maxMp: Math.max(0, Number(rawPlayer.maxMp) || 100),
      baseAtk: Math.max(1, Number(rawPlayer.baseAtk) || 25),
      baseDef: Math.max(0, Number(rawPlayer.baseDef) || 8),
      critChance: Math.max(0, Number(rawPlayer.critChance ?? 0.05) || 0),
      critDmg: Math.max(1, Number(rawPlayer.critDmg ?? 1.5) || 1.5),
      dodgeChance: Math.max(0, Number(rawPlayer.dodgeChance ?? 0.05) || 0),
      coins: Math.max(0, Number(rawPlayer.coins) || 0),
      enhanceStones: Math.max(0, Number(rawPlayer.enhanceStones) || 0)
    };
    mergedPlayer.hp = Math.min(mergedPlayer.maxHp, Math.max(0, Number(rawPlayer.hp ?? mergedPlayer.maxHp) || 0));
    mergedPlayer.mp = Math.min(mergedPlayer.maxMp, Math.max(0, Number(rawPlayer.mp ?? mergedPlayer.maxMp) || 0));

    // 正規化武功技能
    const rawSkills = Array.isArray(rawAcc?.skills) ? rawAcc.skills : [];
    const learnedMap = new Map();
    rawSkills.forEach((s) => {
      if (typeof s === "string") {
        learnedMap.set(s, { learned: true, level: 1 });
      } else if (s && typeof s === "object" && s.id) {
        learnedMap.set(s.id, {
          learned: Boolean(s.learned),
          level: Math.max(1, Number(s.level) || 1)
        });
      }
    });

    let normalizedSkills;
    if (Array.isArray(skillCatalog) && skillCatalog.length > 0) {
      normalizedSkills = skillCatalog.map((baseSk) => {
        const entry = learnedMap.get(baseSk.id);
        const isLearned = baseSk.id === "sk_1" ? true : Boolean(entry?.learned);
        return {
          ...baseSk,
          learned: isLearned,
          level: entry?.level || baseSk.level || 1
        };
      });
    } else {
      const allIds = Array.from(new Set([...DEFAULT_SKILL_IDS, ...learnedMap.keys()]));
      normalizedSkills = allIds.map((id) => {
        const entry = learnedMap.get(id);
        return {
          id,
          learned: id === "sk_1" ? true : Boolean(entry?.learned),
          level: entry?.level || 1
        };
      });
    }

    // 正規化裝備欄位
    const normalizedEq = { ...base.equipment };
    if (rawAcc?.equipment && typeof rawAcc.equipment === "object") {
      DEFAULT_SLOT_KEYS.forEach((slot) => {
        const item = rawAcc.equipment[slot];
        if (item && typeof item === "object") {
          normalizedEq[slot] = {
            ...item,
            slot,
            type: item.type || "equip",
            rarity: item.rarity || "common",
            atk: Number(item.atk) || 0,
            def: Number(item.def) || 0,
            enhance: Number(item.enhance) || 0
          };
        } else {
          normalizedEq[slot] = null;
        }
      });
    }

    // 正規化活躍天數與每日歷練紀錄
    const createdAt = Number(rawAcc?.createdAt) || Date.now();
    const todayKey = getLocalDateKey();
    const normDays = Array.isArray(rawAcc?.activeDays) && rawAcc.activeDays.length > 0
      ? Array.from(new Set([...rawAcc.activeDays.filter(Boolean), todayKey])).sort()
      : Array.from(new Set([getLocalDateKey(createdAt), todayKey])).sort();

    const normDaily = {};
    if (rawAcc?.dailyActivity && typeof rawAcc.dailyActivity === "object") {
      Object.entries(rawAcc.dailyActivity).forEach(([dateKey, act]) => {
        if (!dateKey || !act || typeof act !== "object") return;
        normDaily[dateKey] = {
          kills: Math.max(0, Number(act.kills) || 0),
          coins: Math.max(0, Number(act.coins) || 0),
          exp: Math.max(0, Number(act.exp) || 0),
          logins: Math.max(1, Number(act.logins) || 1)
        };
      });
    }
    normDays.forEach((d) => {
      if (!normDaily[d]) {
        normDaily[d] = { kills: 0, coins: 0, exp: 0, logins: 1 };
      }
    });

    const totalKills = Math.max(0, Number(rawAcc?.totalKills) || 0);
    const totalCoinsEarned = Math.max(
      mergedPlayer.coins,
      Number(rawAcc?.totalCoinsEarned) || 0
    );

    return {
      ...base,
      id: rawAcc?.id ? String(rawAcc.id) : `${base.id}_${index}`,
      createdAt,
      activeDays: normDays,
      dailyActivity: normDaily,
      claimedStreakMilestones: Array.isArray(rawAcc?.claimedStreakMilestones)
        ? Array.from(new Set(rawAcc.claimedStreakMilestones.map(Number).filter((n) => !Number.isNaN(n))))
        : [],
      claimedNewbiePacks: Array.isArray(rawAcc?.claimedNewbiePacks)
        ? Array.from(new Set(rawAcc.claimedNewbiePacks))
        : [],
      totalKills,
      totalCoinsEarned,
      unlockedMaps: Array.isArray(rawAcc?.unlockedMaps) && rawAcc.unlockedMaps.length > 0
        ? Array.from(new Set(["map_1", "map_2", ...rawAcc.unlockedMaps]))
        : ["map_1", "map_2"],
      completedTrials: Array.isArray(rawAcc?.completedTrials)
        ? Array.from(new Set(rawAcc.completedTrials))
        : [],
      reincarnation: {
        isReincarnated: Boolean(rawAcc?.reincarnation?.isReincarnated),
        count: Math.max(0, Number(rawAcc?.reincarnation?.count) || 0),
        hasLittleSpirit: Boolean(rawAcc?.reincarnation?.hasLittleSpirit),
        clearedSamsaraMap: Boolean(rawAcc?.reincarnation?.clearedSamsaraMap)
      },
      classCodex: normalizeClassCodex(rawAcc?.classCodex),
      player: mergedPlayer,
      equipment: normalizedEq,
      inventory: Array.isArray(rawAcc?.inventory) ? rawAcc.inventory : base.inventory,
      skills: normalizedSkills,
      equippedCards: Array.isArray(rawAcc?.equippedCards)
        ? Array.from(new Set(rawAcc.equippedCards)).slice(0, 2)
        : []
    };
  }

  /**
   * 記錄今日活躍簽到與每日/累計歷練資料
   * @param {object} acc
   * @param {object} [delta={}] - { kills, coins, exp, logins, dateKey }
   * @returns {object}
   */
  function recordActivity(acc, delta = {}) {
    if (!acc || typeof acc !== "object") return acc;
    const dateKey = delta.dateKey || getLocalDateKey();
    const killsAdd = Math.max(0, Number(delta.kills) || 0);
    const coinsAdd = Math.max(0, Number(delta.coins) || 0);
    const expAdd = Math.max(0, Number(delta.exp) || 0);
    const loginsAdd = Math.max(0, Number(delta.logins) || 0);

    const prevDays = Array.isArray(acc.activeDays) && acc.activeDays.length > 0
      ? acc.activeDays
      : [getLocalDateKey(acc.createdAt || Date.now())];
    const nextDays = Array.from(new Set([...prevDays, dateKey])).sort();

    const prevDaily = acc.dailyActivity && typeof acc.dailyActivity === "object" ? acc.dailyActivity : {};
    const curDay = prevDaily[dateKey] || { kills: 0, coins: 0, exp: 0, logins: 1 };

    const nextDaily = {
      ...prevDaily,
      [dateKey]: {
        kills: Math.max(0, (Number(curDay.kills) || 0) + killsAdd),
        coins: Math.max(0, (Number(curDay.coins) || 0) + coinsAdd),
        exp: Math.max(0, (Number(curDay.exp) || 0) + expAdd),
        logins: Math.max(1, (Number(curDay.logins) || 1) + loginsAdd)
      }
    };

    const nextTotalKills = Math.max(0, (Number(acc.totalKills) || 0) + killsAdd);
    const nextTotalCoinsEarned = Math.max(
      Number(acc.player?.coins) || 0,
      (Number(acc.totalCoinsEarned) || 0) + coinsAdd
    );

    return {
      ...acc,
      activeDays: nextDays,
      dailyActivity: nextDaily,
      totalKills: nextTotalKills,
      totalCoinsEarned: nextTotalCoinsEarned
    };
  }

  /**
   * 計算活躍天數、歷練總天數、活躍率與連續登入天數
   * @param {object} acc
   * @param {number} [nowTs=Date.now()]
   */
  function getPlayDaysStats(acc, nowTs = Date.now()) {
    const created = Number(acc?.createdAt) || nowTs;
    const totalDays = Math.max(1, Math.floor((nowTs - created) / (1000 * 60 * 60 * 24)) + 1);
    const todayKey = getLocalDateKey(nowTs);
    const rawDays = Array.isArray(acc?.activeDays) && acc.activeDays.length > 0
      ? acc.activeDays
      : [getLocalDateKey(created)];
    const uniqueDays = Array.from(new Set([...rawDays.filter(Boolean), todayKey])).sort();
    const activeDaysCount = Math.min(totalDays, Math.max(1, uniqueDays.length));
    const activeRate = Math.min(100, Math.round((activeDaysCount / totalDays) * 100));

    const daySet = new Set(uniqueDays);
    let currentStreak = 0;
    const cursor = new Date(nowTs);
    while (daySet.has(getLocalDateKey(cursor.getTime()))) {
      currentStreak++;
      cursor.setDate(cursor.getDate() - 1);
    }
    currentStreak = Math.max(1, currentStreak);

    let maxStreak = 1;
    let run = 1;
    for (let i = 1; i < uniqueDays.length; i++) {
      const prevDate = new Date(uniqueDays[i - 1] + "T00:00:00");
      const currDate = new Date(uniqueDays[i] + "T00:00:00");
      const diffDays = Math.round((currDate - prevDate) / 86400000);
      if (diffDays === 1) {
        run++;
        if (run > maxStreak) maxStreak = run;
      } else {
        run = 1;
      }
    }
    maxStreak = Math.max(maxStreak, currentStreak);

    return {
      totalDays,
      activeDaysCount,
      activeRate,
      uniqueDays,
      currentStreak,
      maxStreak
    };
  }

  /**
   * 計算累計與日均效率指標
   * @param {object} acc
   * @param {"active"|"total"} [basis="active"]
   * @param {number} [nowTs=Date.now()]
   */
  function getCumulativeMetrics(acc, basis = "active", nowTs = Date.now()) {
    const dayStats = getPlayDaysStats(acc, nowTs);
    const denomDays = basis === "total" ? dayStats.totalDays : dayStats.activeDaysCount;
    const player = acc?.player || {};
    const skills = Array.isArray(acc?.skills) ? acc.skills : [];

    const learnedSkillCount = skills.filter((s) => Boolean(s && s.learned)).length;
    const totalSkillLevel = skills.reduce((sum, s) => sum + (s && s.learned ? (Number(s.level) || 1) : 0), 0);
    const totalKills = Math.max(0, Number(acc?.totalKills) || 0);
    const totalCoinsEarned = Math.max(Number(player.coins) || 0, Number(acc?.totalCoinsEarned) || 0);
    const level = Math.max(1, Number(player.level) || 1);

    return {
      ...dayStats,
      basis,
      denomDays,
      level,
      learnedSkillCount,
      totalSkillLevel,
      totalKills,
      totalCoinsEarned,
      avgLevelPerDay: Number(((level - 1) / denomDays).toFixed(2)),
      avgCoinsPerDay: Math.round(totalCoinsEarned / denomDays),
      avgKillsPerDay: Number((totalKills / denomDays).toFixed(1)),
      avgSkillsPerDay: Number((learnedSkillCount / denomDays).toFixed(2))
    };
  }

  /**
   * 建立近 N 週日曆熱力圖矩陣
   * @param {object} acc
   * @param {number} [totalWeeks=12]
   * @param {number} [nowTs=Date.now()]
   */
  function buildActivityHeatmap(acc, totalWeeks = 12, nowTs = Date.now()) {
    const dailyMap = acc?.dailyActivity && typeof acc.dailyActivity === "object" ? acc.dailyActivity : {};
    const { uniqueDays } = getPlayDaysStats(acc, nowTs);
    const activeSet = new Set(uniqueDays);

    const todayObj = new Date(nowTs);
    const todayKey = getLocalDateKey(todayObj.getTime());
    const todayDow = todayObj.getDay();

    const gridEndDate = new Date(todayObj);
    gridEndDate.setDate(todayObj.getDate() + (6 - todayDow));

    const gridStartDate = new Date(gridEndDate);
    gridStartDate.setDate(gridEndDate.getDate() - (totalWeeks * 7 - 1));

    const weeks = [];
    const cursorDate = new Date(gridStartDate);

    for (let w = 0; w < totalWeeks; w++) {
      const weekCells = [];
      for (let d = 0; d < 7; d++) {
        const key = getLocalDateKey(cursorDate.getTime());
        const isFuture = cursorDate > todayObj;
        const act = dailyMap[key];
        const isActive = activeSet.has(key) || Boolean(act);
        const kills = Number(act?.kills) || 0;

        let intensity = 0;
        if (!isFuture && isActive) {
          if (kills >= 15) intensity = 4;
          else if (kills >= 6) intensity = 3;
          else if (kills >= 1) intensity = 2;
          else intensity = 1;
        }

        weekCells.push({
          key,
          isFuture,
          isToday: key === todayKey,
          isActive,
          kills,
          coins: Number(act?.coins) || 0,
          exp: Number(act?.exp) || 0,
          logins: Number(act?.logins) || (isActive ? 1 : 0),
          intensity
        });
        cursorDate.setDate(cursorDate.getDate() + 1);
      }
      weeks.push(weekCells);
    }

    return weeks;
  }

  /**
   * 領取連續登入里程碑獎勵
   * @param {object} acc
   * @param {object} milestone - { days, title, coins, stones, desc }
   * @param {number} [nowTs=Date.now()]
   * @returns {{ ok: boolean, reason?: string, account?: object }}
   */
  function claimStreakMilestone(acc, milestone, nowTs = Date.now()) {
    if (!acc || !milestone) {
      return { ok: false, reason: "INVALID_PARAMS" };
    }
    const { currentStreak } = getPlayDaysStats(acc, nowTs);
    const claimed = Array.isArray(acc.claimedStreakMilestones) ? acc.claimedStreakMilestones : [];

    if (claimed.includes(milestone.days)) {
      return { ok: false, reason: "ALREADY_CLAIMED" };
    }
    if (currentStreak < milestone.days) {
      return { ok: false, reason: "INSUFFICIENT_STREAK", currentStreak, requiredDays: milestone.days };
    }

    const coinsAdd = Math.max(0, Number(milestone.coins) || 0);
    const stonesAdd = Math.max(0, Number(milestone.stones) || 0);
    const withActivity = recordActivity(acc, { coins: coinsAdd, dateKey: getLocalDateKey(nowTs) });

    const nextAccount = {
      ...withActivity,
      claimedStreakMilestones: [...claimed, milestone.days],
      player: {
        ...withActivity.player,
        coins: (Number(withActivity.player?.coins) || 0) + coinsAdd,
        enhanceStones: (Number(withActivity.player?.enhanceStones) || 0) + stonesAdd
      }
    };

    return { ok: true, account: nextAccount };
  }

  /**
   * 將存檔物件編碼為 Base64 密鑰字串（支援 UTF-8，完整保留 classCodex 轉職命格）
   * @param {*} dataObj
   * @returns {string}
   */
  function encodeSaveString(dataObj) {
    try {
      const jsonStr = JSON.stringify(dataObj);
      const utf8Bytes = new TextEncoder().encode(jsonStr);
      let binary = "";
      utf8Bytes.forEach((b) => {
        binary += String.fromCharCode(b);
      });
      return btoa(binary);
    } catch (e) {
      return "";
    }
  }

  /**
   * 將 Base64 密鑰字串解碼為原始資料物件（相容純 JSON 字串）
   * @param {string} encodedStr
   * @returns {*|null}
   */
  function decodeSaveString(encodedStr) {
    try {
      if (typeof encodedStr !== "string" || !encodedStr.trim()) return null;
      const trimmed = encodedStr.trim();
      if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
        return JSON.parse(trimmed);
      }
      const binary = atob(trimmed);
      const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
      const jsonStr = new TextDecoder().decode(bytes);
      return JSON.parse(jsonStr);
    } catch (e) {
      return null;
    }
  }

  /**
   * 從解碼後的 Payload 擷取並正規化帳號陣列（含 classCodex 轉職狀態正規化）
   * @param {*} parsed
   * @param {Array<object>} [skillCatalog=null]
   * @returns {Array<object>|null}
   */
  function extractAccountsFromPayload(parsed, skillCatalog = null) {
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map((acc, idx) => normalizeAccount(acc, idx, skillCatalog));
    }
    if (parsed && typeof parsed === "object") {
      if (Array.isArray(parsed.accounts) && parsed.accounts.length > 0) {
        return parsed.accounts.map((acc, idx) => normalizeAccount(acc, idx, skillCatalog));
      }
      if (parsed.player || parsed.equipment || parsed.inventory || parsed.classCodex) {
        return [normalizeAccount(parsed, 0, skillCatalog)];
      }
    }
    return null;
  }

  /**
   * 合併匯入帳號至現有帳號清單，並自動處理 ID 碰撞
   * @param {Array<object>} existingAccounts
   * @param {string} currentActiveId
   * @param {string} rawCodeOrJson
   * @param {Array<object>} [skillCatalog=null]
   */
  function mergeImportedSave(existingAccounts, currentActiveId, rawCodeOrJson, skillCatalog = null) {
    const decoded = decodeSaveString(rawCodeOrJson);
    const importedList = extractAccountsFromPayload(decoded, skillCatalog);
    if (!importedList || importedList.length === 0) {
      return { ok: false, reason: "INVALID_PAYLOAD" };
    }

    const currentList = Array.isArray(existingAccounts) ? existingAccounts : [];
    const existingIds = new Set(currentList.map((acc) => acc.id));

    const mergedImported = importedList.map((acc, idx) => {
      let nextId = acc.id;
      if (!nextId || existingIds.has(nextId)) {
        nextId = `acc_imp_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 6)}`;
      }
      existingIds.add(nextId);
      return {
        ...acc,
        id: nextId
      };
    });

    const accounts = [...currentList, ...mergedImported];
    const activeId = mergedImported[0]?.id || currentActiveId || accounts[0]?.id || "";

    return {
      ok: true,
      accounts,
      activeId,
      importedCount: mergedImported.length,
      importedNames: mergedImported.map((a) => a.player?.name || "未命名").join("、")
    };
  }

  /**
   * 透過 BroadcastChannel 廣播存檔變更，供主遊戲與萬界轉職面板跨分頁即時同步
   * @param {string} type
   * @param {object} [payload={}]
   */
  function broadcastSaveSync(type = "SAVE_UPDATED", payload = {}) {
    try {
      if (typeof BroadcastChannel === "undefined") return;
      const channel = new BroadcastChannel(SYNC_CHANNEL_NAME);
      channel.postMessage({ type, timestamp: Date.now(), ...payload });
      channel.close();
    } catch (_) {
      // 忽略不支援或無痕模式下 BroadcastChannel 限制
    }
  }

  // IndexedDB 存讀檔核心介面（保持與遊戲主程式相容的方法名稱，並擴充萬界轉職面板讀寫介面）
  const SaveManager = {
    dbName: DB_NAME,
    dbVersion: DB_VERSION,
    storeSaves: STORE_SAVES,
    storeMeta: STORE_META,
    keyActiveId: KEY_ACTIVE_ID,
    syncChannelName: SYNC_CHANNEL_NAME,
    streakMilestones: DEFAULT_STREAK_MILESTONES,

    initDB,
    getLocalDateKey,
    createInitialAccount,
    normalizeAccount,
    createDefaultClassCodex,
    normalizeCodexSlot,
    normalizeClassCodex,
    getClassCodexState,
    updateClassCodexState,
    recordActivity,
    getPlayDaysStats,
    getCumulativeMetrics,
    buildActivityHeatmap,
    claimStreakMilestone,
    encodeSaveString,
    decodeSaveString,
    extractAccountsFromPayload,
    mergeImportedSave,
    broadcastSaveSync,

    async hasSaveData() {
      try {
        const db = await initDB();
        const tx = db.transaction([STORE_SAVES], "readonly");
        const store = tx.objectStore(STORE_SAVES);
        const count = await new Promise((res, rej) => {
          const req = store.count();
          req.onsuccess = () => res(req.result);
          req.onerror = () => rej(req.error);
        });
        return count > 0;
      } catch (err) {
        return false;
      }
    },

    async loadSaves(skillCatalog = null) {
      try {
        const db = await initDB();
        const tx = db.transaction([STORE_SAVES, STORE_META], "readonly");
        const savesStore = tx.objectStore(STORE_SAVES);
        const metaStore = tx.objectStore(STORE_META);

        const rawAccounts = await new Promise((res, rej) => {
          const req = savesStore.getAll();
          req.onsuccess = () => res(req.result || []);
          req.onerror = () => rej(req.error);
        });

        const meta = await new Promise((res, rej) => {
          const req = metaStore.get(KEY_ACTIVE_ID);
          req.onsuccess = () => res(req.result);
          req.onerror = () => rej(req.error);
        });

        const accounts = rawAccounts.map((acc, idx) => normalizeAccount(acc, idx, skillCatalog));
        return {
          accounts,
          activeId: meta?.value || accounts[0]?.id || ""
        };
      } catch (err) {
        return null;
      }
    },

    async saveSaves(accounts, activeId, options = {}) {
      try {
        const db = await initDB();
        const tx = db.transaction([STORE_SAVES, STORE_META], "readwrite");
        const savesStore = tx.objectStore(STORE_SAVES);
        const metaStore = tx.objectStore(STORE_META);

        const normalizedList = (Array.isArray(accounts) ? accounts : [])
          .filter((acc) => acc && acc.id)
          .map((acc, idx) => normalizeAccount(acc, idx));

        const resolvedActiveId = activeId || normalizedList[0]?.id || "";

        savesStore.clear();
        normalizedList.forEach((acc) => {
          savesStore.put(acc);
        });
        metaStore.put({ key: KEY_ACTIVE_ID, value: resolvedActiveId });

        await new Promise((res, rej) => {
          tx.oncomplete = () => res(true);
          tx.onerror = () => rej(tx.error);
          tx.onabort = () => rej(tx.error);
        });

        if (options.broadcast !== false) {
          broadcastSaveSync(options.broadcastType || "SAVE_UPDATED", {
            activeId: resolvedActiveId
          });
        }

        return true;
      } catch (err) {
        return false;
      }
    },

    /**
     * 讀取目前啟用帳號的「都市靈能·萬界轉職面板」(classCodex) 狀態
     * @returns {Promise<{ activeId: string, account: object|null, classCodex: object }|null>}
     */
    async loadActiveClassCodex() {
      const loaded = await this.loadSaves();
      if (!loaded || !Array.isArray(loaded.accounts) || loaded.accounts.length === 0) {
        return {
          activeId: "",
          account: null,
          classCodex: createDefaultClassCodex()
        };
      }
      const curAcc = loaded.accounts.find((a) => a.id === loaded.activeId) || loaded.accounts[0];
      return {
        activeId: curAcc.id,
        account: curAcc,
        classCodex: getClassCodexState(curAcc)
      };
    },

    /**
     * 更新並儲存目前啟用帳號的「都市靈能·萬界轉職面板」(classCodex) 狀態，並廣播跨分頁同步
     * @param {object} codexPatch - { equippedSlots?, activeSlotIndex?, activeJob?, equippedGender? }
     * @param {object} [options={}] - { targetAccountId?: string, broadcast?: boolean }
     * @returns {Promise<{ ok: boolean, activeId?: string, classCodex?: object }>}
     */
    async syncClassCodexToActiveAccount(codexPatch, options = {}) {
      const loaded = await this.loadSaves();
      if (!loaded || !Array.isArray(loaded.accounts) || loaded.accounts.length === 0) {
        return { ok: false };
      }

      const targetId = options.targetAccountId || loaded.activeId || loaded.accounts[0].id;
      let updatedCodex = null;

      const updatedAccounts = loaded.accounts.map((acc) => {
        if (acc.id !== targetId) return acc;
        const nextAcc = updateClassCodexState(acc, codexPatch);
        updatedCodex = nextAcc.classCodex;
        return nextAcc;
      });

      if (!updatedCodex) {
        return { ok: false };
      }

      const saved = await this.saveSaves(updatedAccounts, targetId, {
        broadcast: options.broadcast !== false,
        broadcastType: "CODEX_UPDATED"
      });

      return {
        ok: saved,
        activeId: targetId,
        classCodex: updatedCodex
      };
    },

    async clearAllSaves() {
      try {
        const db = await initDB();
        const tx = db.transaction([STORE_SAVES, STORE_META], "readwrite");
        tx.objectStore(STORE_SAVES).clear();
        tx.objectStore(STORE_META).clear();
        await new Promise((res, rej) => {
          tx.oncomplete = () => res(true);
          tx.onerror = () => rej(tx.error);
        });
        broadcastSaveSync("SAVE_CLEARED");
        return true;
      } catch (err) {
        return false;
      }
    }
  };

  // 掛載至全域（window / globalThis），同時支援 CommonJS / ES Module 匯出
  global.SaveManager = SaveManager;
  global.WuxiaSaveUtils = {
    getLocalDateKey,
    createInitialAccount,
    normalizeAccount,
    createDefaultClassCodex,
    normalizeCodexSlot,
    normalizeClassCodex,
    getClassCodexState,
    updateClassCodexState,
    recordActivity,
    getPlayDaysStats,
    getCumulativeMetrics,
    buildActivityHeatmap,
    claimStreakMilestone,
    encodeSaveString,
    decodeSaveString,
    extractAccountsFromPayload,
    mergeImportedSave,
    broadcastSaveSync
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = SaveManager;
  }
})(typeof window !== "undefined" ? window : globalThis);