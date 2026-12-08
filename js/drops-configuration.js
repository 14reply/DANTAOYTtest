// =========================================================================
// 掉落物與靈氣水滴相關設定模組 (drops-configuration.js)
// =========================================================================

// 1. 靈氣水滴粒子背景與物理行為設定 (Drops v2 靈氣陣法)
window.DropsConfig = {
  version: "2.0.0",
  targetFile: "v6地圖統計_WuxiaVFX整合版修正MAP5版.html",
  settings: {
    fps: 60,
    enableShadows: true,
    particleDensity: "high", // "low" (18) | "medium" (36) | "high" (60)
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
  hooks: {
    onInit: function () {
      console.log("Drops v2 configuration initialized successfully.");
    },
    onUpdate: function (stats) {
      const statsEl = document.getElementById(window.DropsConfig.selectors.statsDisplayId);
      if (statsEl && stats) {
        statsEl.textContent = `FPS: ${stats.fps} | 靈氣粒子: ${stats.activeDrops}`;
      }
    }
  }
};

// 2. 掉落物基礎機率與通用掉落設定
window.LootDropConfig = {
  // 隨機裝備掉落率
  equipDropRate: 0.45,
  // 進階書（強化石）掉落率
  enhanceStoneDropRate: {
    normal: 0.12,
    boss: 0.35
  },
  // 裝備品質分級定義
  rarityMap: {
    common:    { name: "魔改假貨", color: "text-gray-300",   bg: "bg-gray-800/60",   border: "border-gray-600",   val: 1 },
    uncommon:  { name: "二手貨",   color: "text-green-400",  bg: "bg-green-950/40",  border: "border-green-600",  val: 2 },
    rare:      { name: "路邊攤",   color: "text-blue-400",   bg: "bg-blue-950/40",   border: "border-blue-600",   val: 3 },
    epic:      { name: "福利品",   color: "text-purple-400", bg: "bg-purple-950/40", border: "border-purple-600", val: 4 },
    legendary: { name: "全新",     color: "text-amber-400",  bg: "bg-amber-950/40",  border: "border-amber-500",  val: 5 }
  },
  // 裝備部位對應表
  slotMap: {
    weapon: "手持",
    helmet: "頭部",
    armor: "全身",
    boots: "鞋子",
    ring: "飾品",
    relic: "秘寶"
  },
  // 禁止存入倉庫／不可交易之試煉信物 ID
  noStoreQuestItemIds: [
    "q_item_15_a", "q_item_15_b",
    "q_item_99_a", "q_item_99_b",
    "q_item_200_a", "q_item_200_b",
    "q_item_300_a"
  ]
};

// 3. 信物與古物兌換材料中繼資料
window.QUEST_MATERIAL_META = {
  q_item_15_a:      { name: "地煞妖核",     desc: "聚靈試煉信物（隱世高人ISA・伊薩能量庫）" },
  q_item_15_b:      { name: "天罡靈符",     desc: "聚靈試煉信物（隱世高人ISA・伊薩能量庫）" },
  q_item_99_a:      { name: "腦霧結晶",     desc: "紅塵試煉信物（隱世高人Dorisa・素紙手化心也）" },
  q_item_99_b:      { name: "下丹田妖丹",   desc: "紅塵試煉信物（隱世高人Dorisa・素紙手化心也）" },
  q_item_200_a:     { name: "因果殘絲",     desc: "宗門試煉信物（隱世高人S&D貓貓CAT）" },
  q_item_200_b:     { name: "上古封印鑰",   desc: "宗門試煉信物（隱世高人S&D貓貓CAT）" },
  q_item_300_a:     { name: "時空裂痕碎片", desc: "終極試煉信物（隱世高人米魚・游來游去）" },
  mat_olin_diary:   { name: "星空圖",       desc: "禁咒工匠兌換材料（3歲百里・72地煞禁咒）" },
  mat_son_letter:   { name: "文明的信",     desc: "人王遺族兌換材料（西米路・人王遺族）" },
  mat_son_remains:  { name: "和平的遺物",   desc: "人王遺族兌換材料（西米路・人王遺族）" },
  mat_son_portrait: { name: "歷史的畫",     desc: "人王遺族兌換材料（西米路・人王遺族）" },
  mat_magic_gem:    { name: "功德寶石",     desc: "厚黑蚊兌換材料（18禁・厚黑蚊）" },
  mat_sub_ring:     { name: "證心明道",     desc: "厚黑蚊兌換材料（18禁・厚黑蚊）" }
};

// 4. 各地圖專屬信物與兌換材料掉落規則表
window.MAP_DROP_RULES = {
  map_1: [
    { itemId: "q_item_15_a", chance: 0.55, monsterNames: ["72地煞", "風水地理"], min: 1, max: 1 },
    { itemId: "q_item_15_b", chance: 0.50, monsterNames: ["36天罡", "風水地理"], min: 1, max: 1 }
  ],
  map_2: [
    { itemId: "q_item_99_a",    chance: 0.55, min: 1, max: 2 },
    { itemId: "q_item_99_b",    chance: 0.20, bossChance: 0.65, min: 1, max: 1 },
    { itemId: "mat_olin_diary", chance: 0.12, bossChance: 0.30, min: 1, max: 1 },
    { itemId: "mat_son_letter", chance: 0.12, bossChance: 0.25, min: 1, max: 1 }
  ],
  map_3: [
    { itemId: "q_item_200_a",    chance: 0.50, min: 1, max: 2 },
    { itemId: "q_item_200_b",    chance: 0.18, bossChance: 0.60, min: 1, max: 1 },
    { itemId: "mat_olin_diary",  chance: 0.14, bossChance: 0.30, min: 1, max: 1 },
    { itemId: "mat_son_remains", chance: 0.12, bossChance: 0.25, min: 1, max: 1 },
    { itemId: "mat_magic_gem",   chance: 0.35, bossChance: 0.70, min: 1, max: 3 }
  ],
  map_4: [
    { itemId: "q_item_200_a",     chance: 0.50, monsterNames: ["因果線", "大好大壞", "上丹田的妖魔", "狂暴・上丹田妖魔尊"], min: 1, max: 2 },
    { itemId: "q_item_200_b",     chance: 0.18, bossChance: 0.60, min: 1, max: 1 },
    { itemId: "mat_son_portrait", chance: 0.14, bossChance: 0.28, min: 1, max: 1 },
    { itemId: "mat_magic_gem",    chance: 0.35, bossChance: 0.70, min: 1, max: 3 },
    { itemId: "mat_sub_ring",     chance: 0.14, bossChance: 0.35, min: 1, max: 1 }
  ],
  map_5: [
    { itemId: "q_item_300_a",     chance: 0.55, bossChance: 0.85, min: 1, max: 2 },
    { itemId: "mat_magic_gem",    chance: 0.45, bossChance: 0.85, min: 2, max: 5 },
    { itemId: "mat_sub_ring",     chance: 0.20, bossChance: 0.45, min: 1, max: 2 },
    { itemId: "mat_son_portrait", chance: 0.15, bossChance: 0.30, min: 1, max: 1 }
  ]
};

// 5. 頭目專屬掉落清單對照
window.BOSS_SPECIFIC_DROPS = {
  "上丹田的妖魔":           ["福利品的手持", "全新的飾品", "進階書"],
  "狂暴・上丹田妖魔尊":     ["福利品的手持", "全新的飾品", "進階書"],
  "前排境界的心魔・初現":   ["全新的手持", "全新的全身", "全新的秘寶", "進階書"],
  "前排境界的心魔・真身覺醒": ["全新的手持", "全新的全身", "全新的秘寶", "進階書", "緗蛋吐司"]
};

// 6. 掉落運算輔助函式
window.DropsHelper = {
  /**
   * 依據怪物與地圖 ID 計算掉落的試煉信物與兌換材料
   */
  rollQuestAndMaterialDrops: function (monster, mapId) {
    const rules = (window.MAP_DROP_RULES && window.MAP_DROP_RULES[mapId]) || [];
    const drops = [];
    rules.forEach((rule) => {
      if (Array.isArray(rule.monsterNames) && rule.monsterNames.length > 0) {
        if (!rule.monsterNames.includes(monster.name)) return;
      }
      const rate = monster.isBoss && typeof rule.bossChance === "number" ? rule.bossChance : rule.chance;
      if (Math.random() < rate) {
        const meta = window.QUEST_MATERIAL_META && window.QUEST_MATERIAL_META[rule.itemId];
        if (!meta) return;
        const minCnt = rule.min || 1;
        const maxCnt = rule.max || minCnt;
        const qty = minCnt + Math.floor(Math.random() * (maxCnt - minCnt + 1));
        drops.push({
          id: rule.itemId,
          name: meta.name,
          type: "material",
          count: qty,
          desc: meta.desc
        });
      }
    });
    return drops;
  },

  /**
   * 生成隨機掉落裝備
   */
  generateRandomEquip: function (isBoss = false) {
    const cfg = window.LootDropConfig;
    const slots = Object.keys(cfg.slotMap);
    const slot = slots[Math.floor(Math.random() * slots.length)];
    const rarities = ["common", "uncommon", "rare", "epic", "legendary"];
    const rIdx = isBoss ? Math.floor(Math.random() * 3) + 2 : Math.floor(Math.random() * 3);
    const rarity = rarities[rIdx];
    const rarityInfo = cfg.rarityMap[rarity];
    const baseVal = rarityInfo.val * 12;

    return {
      id: "eq_" + Date.now() + Math.random(),
      name: `${rarityInfo.name}的${cfg.slotMap[slot]}`,
      type: "equip",
      slot: slot,
      rarity: rarity,
      atk: slot === "weapon" || slot === "ring" ? baseVal + 5 : 0,
      def: slot === "armor" || slot === "helmet" || slot === "boots" ? baseVal + 3 : 0,
      enhance: 0
    };
  }
};
