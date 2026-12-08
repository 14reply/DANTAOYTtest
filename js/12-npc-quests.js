// =========================================================================
// 12-npc-quests.js
// 道家重地 - 紅塵內功：NPC 對話、境界試煉任務、奇珍兌換與劇情觸發邏輯模組
// =========================================================================

// 不可存入倉庫／限制交易之試煉信物 ID 清單
var QUEST_NO_STORE_IDS = [
  "q_item_15_a", "q_item_15_b",
  "q_item_99_a", "q_item_99_b",
  "q_item_200_a", "q_item_200_b",
  "q_item_300_a"
];

// 遺物與祝福配置（預留／擴充系統）
var SHERINE_REMAINS_CFG = [
  { id: "rem_claw",   name: "陽光之手", slot: "weapon" },
  { id: "rem_eye",    name: "玄關之眼", slot: "helmet" },
  { id: "rem_scale",  name: "靈界之光", slot: "armor"  },
  { id: "rem_boot",   name: "太上之位", slot: "boots"  },
  { id: "rem_ring",   name: "心神之意", slot: "ring"   },
  { id: "rem_heart",  name: "氣脈之劍", slot: "relic"  }
];

var SHERINE_BLESSINGS = ["火焚", "木靈", "水柔", "金銳", "土厚"];

// =========================================================================
// 1. 境界試煉任務資料庫 (Lv.15 ~ Lv.300)
// =========================================================================
var TRIAL_QUESTS_DB = [
  {
    key: "trial_15",
    lv: 15,
    npc: "隱世高人ISA・伊薩能量庫",
    title: "初入明堂・聚靈試煉 (Lv.15)",
    mapId: "map_1",
    dialogues: {
      intro: "「初入明堂者，氣脈未穩。村口古槐下三陰氣滲透，地煞與天罡受妖氣所擾。若能取回地煞妖核與天罡靈符，老夫便傳你護身之寶。」",
      inProgress: "「明堂陽氣尚需淬鍊，去新手村明堂收集齊全【地煞妖核 ×3】與【天罡靈符 ×2】再來尋我吧。」",
      complete: "「好！陰陽已調、明堂清朗。這面【福利品的明堂護身鏡】便賜予你，助你穩固下丹田根基！」"
    },
    reqs: [
      { id: "q_item_15_a", name: "地煞妖核", need: 3 },
      { id: "q_item_15_b", name: "天罡靈符", need: 2 }
    ],
    rewards: [
      { id: "eq_trial_15", name: "福利品的明堂護身鏡", type: "equip", slot: "armor", rarity: "epic", atk: 12, def: 38, enhance: 0, seteff: "土厚" }
    ]
  },
  {
    key: "trial_99",
    lv: 99,
    npc: "隱世高人Dorisa・素紙手化心也",
    title: "百煉成鋼・紅塵試煉 (Lv.99)",
    mapId: "map_2",
    dialogues: {
      intro: "「紅塵滾滾，山寨腦霧妖物以奇巧外物迷人心智。欲破紅塵幻象，須斬下丹田靈妖、凝練腦霧結晶，方見本心。」",
      inProgress: "「紅塵未破，心念猶有雜塵。集齊【腦霧結晶 ×5】與【下丹田妖丹 ×1】後方可通過考驗。」",
      complete: "「素紙手化心也，紅塵已然斬斷！這道【全新的紅塵斬妖劍意】便贈與少俠，望你持劍破妄！」"
    },
    reqs: [
      { id: "q_item_99_a", name: "腦霧結晶", need: 5 },
      { id: "q_item_99_b", name: "下丹田妖丹", need: 1 }
    ],
    rewards: [
      { id: "eq_trial_99", name: "全新的紅塵斬妖劍意", type: "equip", slot: "weapon", rarity: "legendary", atk: 95, def: 15, enhance: 0, seteff: "火焚" }
    ]
  },
  {
    key: "trial_200",
    lv: 200,
    npc: "隱世高人S&D貓貓CAT",
    title: "凝魄神遊・宗門試煉 (Lv.200)",
    mapId: "map_3_or_4",
    dialogues: {
      intro: "「喵～踏入兩百重天，仙田與洞府已分道途。因果線纏身、上古封印鬆動，替本座尋回因果殘絲與上古封印鑰吧！」",
      inProgress: "「喵嗚，還差一點點！【因果殘絲 ×6】與【上古封印鑰 ×1】湊齊了再來找我換好東西～」",
      complete: "「真能幹喵！這卷【全新的三清混元訣】就交給你了，三清氣脈隨你調遣！」"
    },
    reqs: [
      { id: "q_item_200_a", name: "因果殘絲", need: 6 },
      { id: "q_item_200_b", name: "上古封印鑰", need: 1 }
    ],
    rewards: [
      { id: "eq_trial_200", name: "全新的三清混元訣", type: "equip", slot: "ring", rarity: "legendary", atk: 140, def: 80, enhance: 0, seteff: "金銳" }
    ]
  },
  {
    key: "trial_300",
    lv: 300,
    npc: "隱世高人米魚・游來游去",
    title: "問心合道・終極試煉 (Lv.300)",
    mapId: "map_5",
    dialogues: {
      intro: "「問天問地，不如問心。輪迴境考之中，冷空間撕裂之氣與前排心魔盤踞。收集十枚時空裂痕碎片，方能窺見輪迴真諦。」",
      inProgress: "「時空裂痕尚未彌合，請於輪迴境考收集【時空裂痕碎片 ×10】後再來複命。」",
      complete: "「大善！心魔已破、輪迴可期。此件【全新的太上輪迴秘寶】便隨你同入萬世輪迴！」"
    },
    reqs: [
      { id: "q_item_300_a", name: "時空裂痕碎片", need: 10 }
    ],
    rewards: [
      { id: "eq_trial_300", name: "全新的太上輪迴秘寶", type: "equip", slot: "relic", rarity: "legendary", atk: 240, def: 180, enhance: 0, seteff: "水柔" }
    ]
  }
];

// =========================================================================
// 2. NPC 古物與奇珍兌換資料庫
// =========================================================================
var NPC_EXCHANGE_DB = {
  yuria: {
    npc: "3歲百里・72地煞禁咒",
    dialogue: "「三歲看大，百里觀氣！把你手上的【星空圖】拿來，我用七十二地煞禁咒幫你煉成護身奇寶！」",
    costId: "mat_olin_diary",
    costName: "星空圖",
    options: [
      { id: "ex_yuria_1", name: "全新的三力護臂", slot: "relic", rarity: "legendary", atk: 35, def: 65 },
      { id: "ex_yuria_2", name: "全新的守護之氣盾", slot: "armor", rarity: "legendary", atk: 20, def: 90 },
      { id: "ex_yuria_3", name: "全新的法防72秘", slot: "ring", rarity: "legendary", atk: 85, def: 25 }
    ]
  },
  shimizhe: {
    npc: "西米路・人王遺族",
    dialogue: "「文明的信、和平的遺物、歷史的畫……這三件先祖遺珍若能重聚，人王傳承便不致斷絕。少俠可任擇一件人王聖裝！」",
    reqs: [
      { id: "mat_son_letter", name: "文明的信", need: 1 },
      { id: "mat_son_remains", name: "和平的遺物", need: 1 },
      { id: "mat_son_portrait", name: "歷史的畫", need: 1 }
    ],
    options: [
      { id: "ex_shi_1", name: "全新的藍海人王帽", slot: "helmet", rarity: "legendary", atk: 30, def: 75 },
      { id: "ex_shi_2", name: "全新的藍海人王靴", slot: "boots", rarity: "legendary", atk: 30, def: 70 },
      { id: "ex_shi_3", name: "全新的藍海人王衣", slot: "armor", rarity: "legendary", atk: 45, def: 110 }
    ]
  },
  red: {
    npc: "18禁・厚黑蚊",
    dialogue: "「嗡嗡嗡～功德與心道缺一不可！獻上二十顆功德寶石與三枚證心明道，本蚊便賜你掌控先機的『預知控制』！」",
    reqs: [
      { id: "mat_magic_gem", name: "功德寶石", need: 20 },
      { id: "mat_sub_ring", name: "證心明道", need: 3 }
    ],
    reward: { id: "ex_red_ring", name: "全新的預知控制", slot: "ring", rarity: "legendary", atk: 165, def: 95 }
  }
};

// =========================================================================
// 3. 信物與古物兌換材料中繼資料 & 地圖掉落規則
// =========================================================================
var QUEST_MATERIAL_META = {
  q_item_15_a:      { name: "地煞妖核", desc: "聚靈試煉信物（隱世高人ISA・伊薩能量庫）" },
  q_item_15_b:      { name: "天罡靈符", desc: "聚靈試煉信物（隱世高人ISA・伊薩能量庫）" },
  q_item_99_a:      { name: "腦霧結晶", desc: "紅塵試煉信物（隱世高人Dorisa・素紙手化心也）" },
  q_item_99_b:      { name: "下丹田妖丹", desc: "紅塵試煉信物（隱世高人Dorisa・素紙手化心也）" },
  q_item_200_a:     { name: "因果殘絲", desc: "宗門試煉信物（隱世高人S&D貓貓CAT）" },
  q_item_200_b:     { name: "上古封印鑰", desc: "宗門試煉信物（隱世高人S&D貓貓CAT）" },
  q_item_300_a:     { name: "時空裂痕碎片", desc: "終極試煉信物（隱世高人米魚・游來游去）" },
  mat_olin_diary:   { name: "星空圖", desc: "禁咒工匠兌換材料（3歲百里・72地煞禁咒）" },
  mat_son_letter:   { name: "文明的信", desc: "人王遺族兌換材料（西米路・人王遺族）" },
  mat_son_remains:  { name: "和平的遺物", desc: "人王遺族兌換材料（西米路・人王遺族）" },
  mat_son_portrait: { name: "歷史的畫", desc: "人王遺族兌換材料（西米路・人王遺族）" },
  mat_magic_gem:    { name: "功德寶石", desc: "厚黑蚊兌換材料（18禁・厚黑蚊）" },
  mat_sub_ring:     { name: "證心明道", desc: "厚黑蚊兌換材料（18禁・厚黑蚊）" }
};

var MAP_DROP_RULES = {
  map_1: [
    { itemId: "q_item_15_a", chance: 0.55, monsterNames: ["72地煞", "風水地理"], min: 1, max: 1 },
    { itemId: "q_item_15_b", chance: 0.50, monsterNames: ["36天罡", "風水地理"], min: 1, max: 1 }
  ],
  map_2: [
    { itemId: "q_item_99_a", chance: 0.55, min: 1, max: 2 },
    { itemId: "q_item_99_b", chance: 0.20, bossChance: 0.65, min: 1, max: 1 },
    { itemId: "mat_olin_diary", chance: 0.12, bossChance: 0.30, min: 1, max: 1 },
    { itemId: "mat_son_letter", chance: 0.12, bossChance: 0.25, min: 1, max: 1 }
  ],
  map_3: [
    { itemId: "q_item_200_a", chance: 0.50, min: 1, max: 2 },
    { itemId: "q_item_200_b", chance: 0.18, bossChance: 0.60, min: 1, max: 1 },
    { itemId: "mat_olin_diary", chance: 0.14, bossChance: 0.30, min: 1, max: 1 },
    { itemId: "mat_son_remains", chance: 0.12, bossChance: 0.25, min: 1, max: 1 },
    { itemId: "mat_magic_gem", chance: 0.35, bossChance: 0.70, min: 1, max: 3 }
  ],
  map_4: [
    { itemId: "q_item_200_a", chance: 0.50, monsterNames: ["因果線", "大好大壞", "上丹田的妖魔", "狂暴・上丹田妖魔尊"], min: 1, max: 2 },
    { itemId: "q_item_200_b", chance: 0.18, bossChance: 0.60, min: 1, max: 1 },
    { itemId: "mat_son_portrait", chance: 0.14, bossChance: 0.28, min: 1, max: 1 },
    { itemId: "mat_magic_gem", chance: 0.35, bossChance: 0.70, min: 1, max: 3 },
    { itemId: "mat_sub_ring", chance: 0.14, bossChance: 0.35, min: 1, max: 1 }
  ],
  map_5: [
    { itemId: "q_item_300_a", chance: 0.55, bossChance: 0.85, min: 1, max: 2 },
    { itemId: "mat_magic_gem", chance: 0.45, bossChance: 0.85, min: 2, max: 5 },
    { itemId: "mat_sub_ring", chance: 0.20, bossChance: 0.45, min: 1, max: 2 },
    { itemId: "mat_son_portrait", chance: 0.15, bossChance: 0.30, min: 1, max: 1 }
  ]
};

// =========================================================================
// 4. 劇情節點與主線觸發條件定義 (Story Triggers)
// =========================================================================
var STORY_TRIGGERS_DB = [
  {
    id: "story_newbie_center",
    title: "職業新手中心・歷練引導開啟",
    reqActiveDays: 7,
    type: "milestone_days",
    dialogue: "【道門接引使】「少俠已於紅塵歷練七日，道心初定！職業新手中心與修為狀態明細已為你開啟，可隨時前往免費調息與領取新手補給。」"
  },
  {
    id: "story_sect_choice",
    title: "中階道途・仙田與洞府之抉擇",
    reqLevel: 200,
    type: "map_branch",
    mutexMaps: ["map_3", "map_4"],
    dialogue: "【宗門鐵律】「五蘊仙田與三清洞府乃兩條截然不同之大道，一生只選一路！踏入三清洞府者，日後方可開啟輪迴境考；若選五蘊仙田，洞府與輪迴通道將永久封印。」"
  },
  {
    id: "story_npc_trial_gate",
    title: "空界試煉・隱世高人現身",
    reqActiveDays: 126,
    type: "milestone_days",
    dialogue: "【空界傳音】「歷經百廿六日寒暑，空界裂隙已開！四位隱世高人與奇珍工匠已現身空界試煉，靜候有緣修士前來問道換寶。」"
  },
  {
    id: "story_samsara_clear",
    title: "輪迴境考圓滿・十二輪迴盡化劍",
    reqMapId: "map_5",
    reqBossDefeated: "前排境界的心魔・真身覺醒",
    spiritCost: 9999999,
    type: "boss_ascension",
    dialogue: "【天地輪迴盤】「你已斬破前排境界心魔！輪迴之門已為你敞開——每獻祭 9,999,999 縷靈氣轉世一重，即可點亮一柄白色小劍並喚醒一尊伴生『小主靈』，全屬性完整保留！」"
  }
];

// =========================================================================
// 5. 核心任務、對話與劇情觸發引擎 (NpcQuestEngine)
// =========================================================================
var NpcQuestEngine = (() => {
  /**
   * 查詢背包中指定道具或信物的總數量
   */
  const getItemCount = (inventory = [], itemId, itemName) => {
    return inventory.reduce((sum, item) => {
      if ((itemId && item.id === itemId) || (itemName && item.name === itemName)) {
        return sum + (item.count || 1);
      }
      return sum;
    }, 0);
  };

  /**
   * 檢查並扣除背包中指定的任務需求物品；若數量不足則回傳 null
   */
  const consumeItems = (inventory = [], reqs = []) => {
    const nextInv = inventory.map((i) => ({ ...i }));
    for (const req of reqs) {
      let needed = req.need;
      for (let idx = 0; idx < nextInv.length && needed > 0; idx++) {
        const it = nextInv[idx];
        if ((req.id && it.id === req.id) || (req.name && it.name === req.name)) {
          const cnt = it.count || 1;
          const take = Math.min(cnt, needed);
          it.count = cnt - take;
          needed -= take;
        }
      }
      if (needed > 0) return null;
    }
    return nextInv.filter((i) => (i.count || 1) > 0);
  };

  /**
   * 取得試煉 NPC 當前狀態與對應對話台詞
   */
  const getTrialNpcDialogue = (trial, playerLevel, inventory = [], completedTrials = []) => {
    const isDone = completedTrials.includes(trial.key);
    const lvOk = playerLevel >= trial.lv;
    const reqsOk = trial.reqs.every((r) => getItemCount(inventory, r.id, r.name) >= r.need);

    if (isDone) {
      return {
        status: "completed",
        speaker: trial.npc,
        text: trial.dialogues?.complete || `「你已完成【${trial.title}】。」`
      };
    }
    if (!lvOk) {
      return {
        status: "locked_level",
        speaker: trial.npc,
        text: `「少俠目前修為為 Lv.${playerLevel}，尚需到達 Lv.${trial.lv} 方可承接【${trial.title}】。」`
      };
    }
    if (!reqsOk) {
      return {
        status: "in_progress",
        speaker: trial.npc,
        text: trial.dialogues?.inProgress || trial.dialogues?.intro || `「請收集齊全試煉信物再來。」`
      };
    }
    return {
      status: "ready_to_claim",
      speaker: trial.npc,
      text: trial.dialogues?.intro || `「信物已齊，可隨時領取試煉賜寶！」`
    };
  };

  /**
   * 交付試煉任務並發放裝備獎勵
   */
  const executeClaimTrial = ({ trial, playerLevel, inventory, completedTrials }) => {
    if (playerLevel < trial.lv) {
      return { ok: false, reason: `境界未達 Lv.${trial.lv}，尚無法通過【${trial.title}】！`, logType: "danger" };
    }
    if (completedTrials.includes(trial.key)) {
      return { ok: false, reason: `你已完成【${trial.title}】！`, logType: "info" };
    }
    const nextInv = consumeItems(inventory, trial.reqs);
    if (!nextInv) {
      return { ok: false, reason: `【${trial.npc}】試煉信物不足，請收集齊全後再來！`, logType: "danger" };
    }

    const addedRewards = trial.rewards.map((rw) => ({
      ...rw,
      id: `${rw.id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      count: 1
    }));

    return {
      ok: true,
      nextInventory: [...nextInv, ...addedRewards],
      nextCompletedTrials: [...completedTrials, trial.key],
      rewards: addedRewards,
      dialogue: trial.dialogues?.complete || "",
      message: `✦ 通過【${trial.title}】！${trial.npc} 贈與：${trial.rewards.map((r) => r.name).join("、")}！`,
      logType: "legend"
    };
  };

  /**
   * 執行 NPC 古物／奇珍兌換
   */
  const executeNpcExchange = ({ npcKey, optionItem, inventory }) => {
    const cfg = NPC_EXCHANGE_DB[npcKey];
    if (!cfg) {
      return { ok: false, reason: "找不到指定的兌換高人配置。", logType: "danger" };
    }
    const reqs = cfg.costId
      ? [{ id: cfg.costId, name: cfg.costName, need: 1 }]
      : cfg.reqs;

    const nextInv = consumeItems(inventory, reqs);
    if (!nextInv) {
      return { ok: false, reason: `【${cfg.npc}】兌換材料不足！`, logType: "danger" };
    }

    const rewardObj = {
      ...optionItem,
      id: `${optionItem.id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type: "equip",
      enhance: 0,
      count: 1
    };

    return {
      ok: true,
      nextInventory: [...nextInv, rewardObj],
      reward: rewardObj,
      dialogue: cfg.dialogue || "",
      message: `✦ 與【${cfg.npc}】兌換成功，獲得【${rewardObj.name}】！`,
      logType: "legend"
    };
  };

  /**
   * 戰鬥勝利時判定信物與古物兌換材料掉落
   */
  const rollDrops = (monster, mapId) => {
    const rules = MAP_DROP_RULES[mapId] || [];
    const drops = [];
    rules.forEach((rule) => {
      if (Array.isArray(rule.monsterNames) && rule.monsterNames.length > 0) {
        if (!rule.monsterNames.includes(monster.name)) return;
      }
      const rate = monster.isBoss && typeof rule.bossChance === "number" ? rule.bossChance : rule.chance;
      if (Math.random() < rate) {
        const meta = QUEST_MATERIAL_META[rule.itemId];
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
  };

  /**
   * 合併掉落材料至玩家背包
   */
  const mergeMaterialsToInventory = (prevInv = [], droppedMaterials = []) => {
    if (!droppedMaterials || droppedMaterials.length === 0) return prevInv;
    const nextInv = prevInv.map((item) => ({ ...item }));
    droppedMaterials.forEach((drop) => {
      const existingIdx = nextInv.findIndex((i) => i.id === drop.id || i.name === drop.name);
      if (existingIdx !== -1) {
        nextInv[existingIdx].count = (nextInv[existingIdx].count || 1) + (drop.count || 1);
      } else {
        nextInv.push({
          id: drop.id,
          name: drop.name,
          type: "material",
          count: drop.count || 1,
          desc: drop.desc || "試煉／兌換材料"
        });
      }
    });
    return nextInv;
  };

  /**
   * 評估地圖與劇情解鎖／互斥狀態
   */
  const evaluateMapStoryState = (map, playerLevel, unlockedMaps = []) => {
    const isMutexLocked = Boolean(
      (map.mutexMapId && unlockedMaps.includes(map.mutexMapId)) ||
      (map.id === "map_5" && unlockedMaps.includes("map_3"))
    );
    const isPrereqMissing = map.id === "map_5" && !isMutexLocked && !unlockedMaps.includes("map_4");
    const isLevelLocked = playerLevel < map.reqLevel;

    let statusMessage = "可前往歷練修行";
    if (isMutexLocked) {
      statusMessage = (map.id === "map_5" || map.id === "map_4")
        ? "宗門永久封印：因已選擇【五蘊仙田】，【三清洞府】與【輪迴境考】皆已永久封印！"
        : "宗門永久封印：因已選擇【三清洞府】，【五蘊仙田】已永久封印！";
    } else if (isPrereqMissing) {
      statusMessage = "道途未啟：須先解鎖並踏入【三清洞府】，方可開啟【輪迴境考】！";
    } else if (isLevelLocked) {
      statusMessage = `等級不足！需到達 Lv.${map.reqLevel} 方可進入此地圖。`;
    }

    return {
      canEnter: !isMutexLocked && !isPrereqMissing && !isLevelLocked,
      isMutexLocked,
      isPrereqMissing,
      isLevelLocked,
      statusMessage
    };
  };

  /**
   * 檢查可觸發之劇情事件（活躍天數里程碑、Boss 擊破、道途分支）
   */
  const checkTriggeredStories = ({ activeDaysCount = 1, playerLevel = 1, unlockedMaps = [], defeatedBossName = "", triggeredStoryIds = [] }) => {
    const newlyTriggered = [];

    STORY_TRIGGERS_DB.forEach((story) => {
      if (triggeredStoryIds.includes(story.id)) return;

      if (story.type === "milestone_days" && activeDaysCount >= story.reqActiveDays) {
        newlyTriggered.push(story);
      } else if (story.type === "map_branch" && playerLevel >= story.reqLevel) {
        newlyTriggered.push(story);
      } else if (
        story.type === "boss_ascension" &&
        defeatedBossName &&
        (defeatedBossName === story.reqBossDefeated || defeatedBossName.includes("前排境界的心魔"))
      ) {
        newlyTriggered.push(story);
      }
    });

    return newlyTriggered;
  };

  return {
    QUEST_NO_STORE_IDS,
    SHERINE_REMAINS_CFG,
    SHERINE_BLESSINGS,
    TRIAL_QUESTS_DB,
    NPC_EXCHANGE_DB,
    QUEST_MATERIAL_META,
    MAP_DROP_RULES,
    STORY_TRIGGERS_DB,
    getItemCount,
    consumeItems,
    getTrialNpcDialogue,
    executeClaimTrial,
    executeNpcExchange,
    rollDrops,
    mergeMaterialsToInventory,
    evaluateMapStoryState,
    checkTriggeredStories
  };
})();

// 掛載至全域 window 供主程式直接呼叫
if (typeof window !== "undefined") {
  window.QUEST_NO_STORE_IDS = QUEST_NO_STORE_IDS;
  window.SHERINE_REMAINS_CFG = SHERINE_REMAINS_CFG;
  window.SHERINE_BLESSINGS = SHERINE_BLESSINGS;
  window.TRIAL_QUESTS_DB = TRIAL_QUESTS_DB;
  window.NPC_EXCHANGE_DB = NPC_EXCHANGE_DB;
  window.QUEST_MATERIAL_META = QUEST_MATERIAL_META;
  window.MAP_DROP_RULES = MAP_DROP_RULES;
  window.STORY_TRIGGERS_DB = STORY_TRIGGERS_DB;
  window.NpcQuestEngine = NpcQuestEngine;
}
