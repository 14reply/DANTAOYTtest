// =========================================================================
// 道家重地 - 紅塵內功 核心遊戲資料檔 (game-data.js)
// 包含：地圖境界、武功秘笈、五行天靈根、境界試煉與修為數值設定
// =========================================================================

// -------------------------------------------------------------------------
// 1. 地圖與境界資料 (新手村明堂、紅塵地界、五蘊仙田、三清洞府、輪迴境考)
// -------------------------------------------------------------------------
var MAPS_DATABASE = [
  { 
    id: "map_1", 
    name: "新手村明堂", 
    reqLevel: 1, 
    wuxiaStory: "【初入MT・聚靈啟智】\n\n此處是剛踏仙途的出生地。村口古槐樹下，靈氣如微絲般流轉。然近期地下層三陰氣滲透，七十二地煞與三十六天罡受妖氣感染，心緒狂亂。\n\n【 境界 ⟡ 聚靈、通智 ⟡ 】\n⮳聚靈: 極端環境下產生的妖物，會寄生在動物身上。\n⮳通智: 低級妖物模仿人類情緒，讓宿主更加情緒化。\n\n『若想要內化百脈通智』\n須先用明堂陽氣轉化陰氣，才能有機會窺得修真門檻！",
    desc: "寧靜的新手村，正面臨著地下層學會修妖的怪獸胡亂鬧事。\n\n【 境界 ⟡ 聚靈、通智 ⟡ 】", 
    bg: "from-emerald-950/80 to-slate-900", 
    monsters: [
      { name: "72地煞", element: "earth", hp: 80, atk: 12, def: 2, exp: 25, coins: 15, image: "https://lh3.googleusercontent.com/pw/AP1GczM8mTIez-nQJjWMGJzUvHl04urAcjkW5sTLIOfMkIle7Wyn_ZKDptTtXGlkLVnllYxxZhXAcbdseTTlgx-Lwob1PE6_uMhwhVVoeRJoLQNJrBJTzGg=w2400?source=screenshot.guru" },
      { name: "36天罡", element: "gold", hp: 150, atk: 22, def: 5, exp: 45, coins: 35, image: "https://lh3.googleusercontent.com/pw/AP1GczOdQcLQjNdqRDy-8a7S7L35bpy2cvGlAc682C09Fz9X_eYtByNcRizHTjKIBnkvnFzb44klqHVkDEGVeYBZQ793eMDq5tawXgwYNpkPOHz4Wsgctcw=w2400"},
      { name: "風水地理", element: "wood", hp: 260, atk: 35, def: 10, exp: 80, coins: 70, image: "https://lh3.googleusercontent.com/pw/AP1GczN1TY_tpwKcpLECExT7sIjgbEpdnvjp-oyQjIyW0SoPDQsE_jEEoBmbrxUyicIqkfzgWKmaS_usQQVExl4OMW2qtyI3Wabut_c3Eoh7ZVPeNLY7Nkk=w2400"},
    ] 
  },
  { 
    id: "map_2", 
    name: "紅塵地界", 
    reqLevel: 99, 
    wuxiaStory: "【百煉成鋼・鍛造煉骨】\n\n人道氣息與妖邪錯綜交織之界紅塵滾滾。山寨版腦霧妖物四處橫行靈界，以奇巧工具與藥丸迷惑宿主。\n\n【 境界 ⟡ 鍛造、煉骨 ⟡ 】\n⮳鍛造:通過練習高效模仿行為動作，使宿主疲於奔命。\n⮳煉骨:透過藥物強化自己或用奇巧工具改造外形和面貌。\n\n『此關考驗少俠之筋骨。不破不立』\n唯有透過鍛造肉身與煉骨之法，抵禦外界千般誘惑與疲勞，方能挺直脊樑，傲視紅塵！』",
    desc: "本界聚集了山寨版的大批腦霧妖物，危機四伏。\n\n【 境界 ⟡ 鍛造、煉骨 ⟡ 】", 
    bg: "from-red-950/80 to-slate-900", 
    monsters: [
      { name: "半合", element: "fire", hp: 450, atk: 55, def: 18, exp: 140, coins: 120, image: "https://lh3.googleusercontent.com/pw/AP1GczPywfOD8ZG8Wj7hDbEmvjpPcGqD-j3zAPdW6sNWCfsuMplVmI5X-bgkJUb0c_Xw-AhNl4apyQVT_KOZEE5RQE058_Q1mAp8Rxamb-9ztd4AojChwdY=w2400"},
      { name: "12神煞", element: "water", hp: 800, atk: 85, def: 30, exp: 260, coins: 250, image: "https://lh3.googleusercontent.com/pw/AP1GczOr11J2xjaVJQJVVjWSYDmVxAtC36oUDeD7K3vL3j9UJmWEWHUM_qc1mtIQSjIT2_FyrRgVn1Y318DJRxFZ55rO8wM3lBBX_TQ0gEYbmAxXytc2NWA=w2400"},
      { name: "下丹田的靈妖", element: "fire", hp: 1500, atk: 130, def: 45, exp: 500, coins: 600, isBoss: true, image: "https://lh3.googleusercontent.com/pw/AP1GczO7C7bZJRtWqzGGH-OFJK0FZYM53zhxAFtB6xXICT0OqLWjTYsRoAN82uv1OTdlS3G0lMG6sMsCEh0BZ5MNki6NHLA-aqlG13wA0mWY3h7EhU5qXHU=w2400" }
    ] 
  },
  { 
    id: "map_3", 
    name: "五蘊仙田", 
    reqLevel: 200, 
    mutexMapId: "map_4",
    wuxiaStory: "【迷幻仙田・妖丹化形】\n\n靈山雲霧縹緲，乃無爭之清修聖地。然而仙田遭妖邪汙染，假神與偽裝喜用神亂竄，使人陷入喜怒無常之境。\n\n【 境界 ⟡ 妖丹、化形 ⟡ 】\n⮳妖丹:受外物(藥物、工具)汙染後的丹田識海，凝聚成妖丹。\n⮳化形:妖丹氣味外放化成獸類氣團形狀。\n\n『明辨真假，乃修道之核心』\n須凝聚清明觀自心，識破妖丹化形之虛假，方能守護中丹田，不為外物所干擾！\n\n⚠️ 【宗門】\n請注意若選定「仙田」作為中階修煉地，將與「洞府」雪下別離，一生只選一路！",
    desc: "靈山雲霧繚繞的無爭之地，妖怪擾亂仙田。\n\n【 境界 ⟡ 妖丹、化形 ⟡ 】\n⚠️ 與【三清洞府】雪下別離！",
    bg: "from-cyan-950/80 to-slate-900", 
    monsters: [
      { name: "假的吉神", element: "wood", hp: 2200, atk: 190, def: 60, exp: 800, coins: 800, image: "https://lh3.googleusercontent.com/pw/AP1GczM5ikqjbuxcIKVamU3e8d1mKMkvdo2KF_WUKRSXsMXGYNuP3dPffFXrWZpV1M5olvy7rrANS13jj8Re5qia847SSFwln8GDKWFNP75RM8Xc9v2iuxA=w2400"},
      { name: "偽裝的喜用神", element: "water", hp: 4000, atk: 280, def: 95, exp: 1500, coins: 1500, image: "https://lh3.googleusercontent.com/pw/AP1GczOTiFNyx5p1cYsZBSmwyLt6WZvtMQ0dQM1vAb3_GxMy3WvUqtAANg9lgpBLFX80dh6Ll68KS0cUTKA8GBf15JGSnamEEGcklkvsj_vAFFkrOCEL-Ag=w2400"},
      { name: "中丹田的血妖", element: "water", hp: 7500, atk: 420, def: 140, exp: 3000, coins: 3500, isBoss: true, image: "https://lh3.googleusercontent.com/pw/AP1GczPHlGNiKOD_ndJ1OaOWyJATtt3q0QuxhK0WOoLtWT1FrAaMr3dPE-5PYku0nsROa_WvY4ZPj6XCOzUE4Q2x_xdVfI-SRxjOX1CJ022vUD3lZ7twYXA=w2400"}
    ] 
  },
  { 
    id: "map_4", 
    name: "三清洞府", 
    reqLevel: 200, 
    mutexMapId: "map_3",
    wuxiaStory: "【道門禁地・凝魄神遊】\n\n此乃三清至高洞府，藏有上古神功與修魔傀儡。此處氣場神祕莫測，稍有不慎便會被因果線牽引，墮入幻夢迷陣。\n\n【 境界 ⟡ 凝魄、神遊 ⟡ 】\n⮳凝魄:妖丹化形後，又學人類修士產生過度喜、怒、哀、樂的情緒。\n⮳神遊:靠近一下化形大妖，讓修為金丹以下的人被氣味迷惑入夢，困在夢中徘徊。\n\n『心若清淨，遇事不驚』入凝魄與通神遊之境，唯有元神強大，以太上神功破除萬陰諸邪，方能窺見道法自然之真諦！\n\n⚠️ 【宗門鐵律】\n若選定【三清洞府】作為修煉道途，將與【五蘊仙田】永久互斥封印，一生只選一路！\n（💡 只有踏入【三清洞府】之修士，日後方可開啟【輪迴境考】；若選擇五蘊仙田，三清洞府與輪迴境考皆將永久封印！）",
    desc: "道門重地，藏有至高神功的修魔傀儡。\n\n【 境界 ⟡ 凝魄、神遊 ⟡ 】\n⚠️ 與【五蘊仙田】雪下別離！",
    bg: "from-amber-950/80 to-slate-900", 
    monsters: [
      { name: "因果線", element: "gold", hp: 12000, atk: 600, def: 250, exp: 5500, coins: 5000, image: "https://lh3.googleusercontent.com/pw/AP1GczPWkAfp0YoZSygCHk-Dgq7J90HOckrPnKwQjegrXVyqN7mhDPjf3Flxt5BeS0w9eESy75GrtH9URJmwBhccZKAKQ6JlTrG3O6F5ppxnto_fey9N7xc=w2400"},
      { name: "大好大壞", element: "earth", hp: 22000, atk: 880, def: 400, exp: 10000, coins: 12000, image: "https://lh3.googleusercontent.com/pw/AP1GczMQ7weXCOcHT9Zr7EmNN4Klvk9C7spA7CCgLaA-20If8h6AAGetCOgrtzFaRjpQqAo0ut2fld7-_0dXaG_Y7ZRe0bWa6JXZVwwdATx-BdvbaWZ4lis=w2400"},
      { 
        name: "上丹田的妖魔", 
        element: "gold", 
        hp: 32000, 
        atk: 1100, 
        def: 520, 
        exp: 15000, 
        coins: 18000, 
        isBoss: true, 
        image: "https://lh3.googleusercontent.com/pw/AP1GczMK7bAl1TiX5_YFRUZKz2bZt8bJ-BqJaaGedRxfKUtX-j5LFsPvdqJXB6J7xErmKt-QgytOfTx_VAn-tmE8duul-6nB6SIcgs5DjclX88WuvdDurfs=w2400",
        transformHpPct: 0.4,
        transformLogText: "受到三清神威侵蝕而狂暴，露出上古魔相！",
        transformTo: {
          name: "狂暴・上丹田妖魔尊",
          element: "fire",
          hp: 55000,
          atk: 1500,
          def: 720,
          exp: 32000,
          coins: 38000,
          isBoss: true,
          image: "https://lh3.googleusercontent.com/pw/AP1GczPy-p8YOygvxnAMbbN5YujimJyaJys-Yy-_7AORjBUOAuFAMoX6epHe-0xgoanBH4EfuZjnOzrmBRMmlGps2Nmq-RHi5gG7i97mMbv2sFJKItfNWQE=w2400",
          drops: ["福利品的手持", "全新的飾品", "進階書"]
        },
        drops: ["福利品的手持", "全新的飾品", "進階書"]
      }
    ] 
  },
  { 
    id: "map_5", 
    name: "輪迴境考", 
    reqLevel: 300, 
    mutexMapId: "map_3",
    wuxiaStory: "【太古問心・練虛合道】\n\n真氣纏繞之太古靈山，為凡人登仙之最終試煉。此處隱匿著鏡像問心與上古大能留下的撕裂之氣。\n\n【 境界 ⟡ 淬體、練虛 ⟡ 】\n⮳淬體:運用人類練體修士的功法開通經脈。\n⮳練虛:運用人類法修修士的功法提高境界。\n\n『問天問地，不如問心』歷經千劫萬難至此，唯有將洗煉心識之法融會貫通，淨化累世心願因果，方能成就無上尊者之位！\n\n⚠️ 【宗門主線連動】\n• 前置要求：須先解鎖並踏入【三清洞府】，方可開啟此地空間通道。\n• 互斥封印：若已選擇【五蘊仙田】，則【三清洞府】與【輪迴境考】皆已永久封印！",
    desc: "真氣纏繞的太古靈山，潛伏著傳說中的大能與古獸。\n\n【 境界 ⟡ 淬體、練虛 ⟡ 】\n⚠️ 須先踏入【三清洞府】（選仙田則雙雙永久封印）",
    bg: "from-purple-950/80 to-indigo-950", 
    monsters: [
      { name: "鏡像問心", element: "water", hp: 65000, atk: 1800, def: 850, exp: 35000, coins: 40000, image: "https://lh3.googleusercontent.com/pw/AP1GczPa3SYAZTFlV_NyEXLU5HF7y5amj0IhcI6j6WEhU4Kh7_9sgF6RrhXUxwHUnBdf-D5nZ5leKaLBES8kcuBw1RudBUtHPSZ1VN2SATjFVRNNq3eiQ6k=w2400"},
      { name: "冷空間的撕裂之氣", element: "wind", hp: 90000, atk: 2400, def: 1100, exp: 50000, coins: 65000, image: "https://lh3.googleusercontent.com/pw/AP1GczNIAoEDHRlzcVMfCzSnhZ5r1Vu_xZxIg20bLQjP7BqPkq2LPN_eUqQfUGY5F2VUWpQPFy4YYgh7FLSTHIVC0Un0vknbxRuoNKcSE73NyjgAkqH7udA=w2400"},
      { 
        name: "前排境界的心魔・初現", 
        element: "fire", 
        hp: 9000, 
        atk: 2000, 
        def: 10000, 
        exp: 80000, 
        coins: 61000, 
        isBoss: true,
        image: "https://lh3.googleusercontent.com/pw/AP1GczNSx3Gn7a0TxIv6Qs-q_5t_oeC18K2wdpxJC2auCpsd9Ogqh0iVIxF9yzvvboRn_cVecAiwQVjuc5brOyApYhTHnOtcEp1o9b5HG0TqKSkfPvhrkfo=w2400",
        transformHpPct: 0.5,
        transformLogText: "的身軀迸發紅塵妖力——突破心障變身為二階真身！",
        transformTo: {
          name: "前排境界的心魔・真身覺醒",
          element: "gold",
          hp: 168000,
          atk: 3000,
          def: 1000,
          exp: 168000,
          coins: 168000,
          isBoss: true,
          image: "https://lh3.googleusercontent.com/pw/AP1GczOqx61RGgMNXLbolWJyZdHBFh4Tk8EN5EmBgZhdb8ZG5Pr_WGGvAC0rPTkjUoQUf8jzsmlZgk8mwrfcRwsNbwumbiOSIGkdnvxMIkwdgDhsd7ZYNR8=w2400",
          drops: ["全新的手持", "全新的全身", "全新的秘寶", "進階書", "緗蛋吐司"]
        },
        drops: ["全新的手持", "全新的全身", "全新的秘寶", "進階書"]
      }
    ] 
  }
];

// -------------------------------------------------------------------------
// 2. 武功秘笈資料庫 (主動招式與被動心法)
// -------------------------------------------------------------------------
var SKILLS_DATABASE = [
  {
    id: "sk_1", name: "輪拳", type: "active", typeText: "體修", school: "輪迴技巧・入門",
    cost: 10, cd: 0, power: 1.2, price: 100,
    mantra: "「中丹田的氣隨輪轉，手勢動靜生機；拳拳破妄，舒展身心與幫助神凝。」",
    notes: "出拳時以柔和帶動肩臂作圓周流轉，借勢卸去負面的內力並順勢吐納，適合初入紅塵時穩固靈氣。",
    history: "民間流傳已久的導引架式，簡單看似樸實無華，實則暗含氣機流轉與順勢借力之道。",
    videoUrl: "https://youtu.be/GoRRpoPNEv4?si=mvR1JpgaICovCHOs", webUrl: "https://sites.google.com/view/motif0102/%E9%A6%96%E9%A0%81/%E8%BC%AA%E6%8B%B3",
    desc: "民間入門招式，造成 120% 攻擊力的轉化。", learned: true, level: 1
  },
  {
    id: "sk_2", name: "太極吐納", type: "active", typeText: "體修", school: "道家吐納・內功",
    cost: 25, cd: 2, power: 1.8, price: 500,
    mantra: "「深吸歸海，緩吐散塵；一陰一陽，周流不息。」",
    notes: "吐納之間調勻呼吸節奏，呼吸時慢吸柔暢而成剛，口吐氣時可順勢安撫氣海穴，納入暖陽進丹田。",
    history: "源於古道導引與調息法門，講究呼吸綿長、心神合一，於動靜之間化繁為簡。",
    videoUrl: "https://youtu.be/dqnKUwXuNgY?si=xwx1Jz9MXUBofOjw", webUrl: "https://sites.google.com/view/motif0102/%E9%A6%96%E9%A0%81/%E5%85%A7%E4%B8%B9%E5%8A%9F",
    desc: "以柔克剛，造成 180% 轉化並回復少許內力。", learned: false, level: 1
  },
  {
    id: "sk_3", name: "降龍十八掌", type: "active", typeText: "體修", school: "與神同行・真傳",
    cost: 50, cd: 4, power: 2.8, price: 2000,
    mantra: "「潛龍勿用，見龍在田；亢龍有悔，剛極生威。。。影片籌備中」",
    notes: "掌勁剛猛迅疾，發力時凝聚全身氣勢於掌緣，破陣摧堅時往往伴隨強勁暴擊。",
    history: "傳說中剛猛無匹的掌法殘篇，招式簡練卻勁道厚重，重在氣勢貫通與心志堅定。",
    videoUrl: "https://youtube.com/shorts/8vOwbsQwA3c?feature=share", webUrl: "https://sites.google.com/view/motif0102/%E9%A6%96%E9%A0%81/%E9%99%8D%E9%BE%8D%E5%8D%81%E5%85%AB%E6%8E%8C",
    desc: "天下第一迅速剛猛的掌法，造成 280% 巨額轉化與必定暴擊。", learned: false, level: 1
  },
  {
    id: "sk_4", name: "十靜法", type: "passive", typeText: "法修", school: "清心靜坐・心法",
    cost: 0, cd: 0, power: 0, price: 1500,
    mantra: "「外境紛擾，內心如明鏡；十靜歸一，靈台自明。」",
    notes: "每日按照百里三卷靜功收攝雜念，玄功能讓氣機凝聚更為精純，微妙提高靈能轉化力、暴擊率與內力上限的使用。",
    history: "道門靜修心訣之一，強調在喧囂世事中守住真氣，以靜牽制動、明辨萬物真假虛實。",
    videoUrl: "https://youtu.be/eeRRia77dEg?si=pRCiC3uIwzOo7DRB", webUrl: "https://sites.google.com/view/motif0102/%E9%A6%96%E9%A0%81/%E5%8D%81%E9%9D%9C%E6%B3%95",
    desc: "玄功十靜妙用無比，永久增加 20% 攻擊力、10% 暴擊率與 +100 內力上限！", learned: false, level: 1
  },
  {
    id: "sk_5", name: "ABC體操", type: "passive", typeText: "法修", school: "洗髓伐骨・鍛體",
    cost: 0, cd: 0, power: 0, price: 3000,
    mantra: "「舒展筋絡，喚醒氣血；循序漸進，固本培元。」",
    notes: "透過規律伸展與氣息配合，讓全身經脈保持暢通，顯著提升生命上限、防禦力與內力上限。",
    history: "融合現代律動與傳統養生伸展的修煉法門，強調持之以恆、每日一練。",
    videoUrl: "https://youtu.be/Wzh-PJUpYqA?si=z4FhtyO6eYF6e4al", webUrl: "https://sites.google.com/view/motif0102/%E9%A6%96%E9%A0%81/%E5%85%AB%E6%AE%B5%E9%8C%A6",
    desc: "洗髓伐骨，永久增加 30% 最大生命值、防禦力與 +200 內力上限！", learned: false, level: 1
  },
  {
    id: "sk_6", name: "親傳基本功", type: "passive", typeText: "體法", school: "丹道根基・傳承",
    cost: 0, cd: 0, power: 0, price: 2500,
    mantra: "「根基穩固，步履輕靈；不求花俏，唯求扎實。」",
    notes: "師徒口傳心授的核心紮根基本功架，能提升人體反應、閃避率與應變速度。",
    history: "歷代修道者最重視的入門根基，看似平淡無奇，卻是抵禦外邪與精進修為的關鍵。",
    videoUrl: "https://youtu.be/Qxu3-a-0jko?si=8HuhH_KafmBx_dWi", webUrl: "https://sites.google.com/view/motif0102/%E9%A6%96%E9%A0%81/%E8%A6%AA%E5%82%B3%E5%9F%BA%E6%9C%AC%E5%8A%9F",
    desc: "丹道風水運動裡，秘不輕傳的基礎武學，永久增加 15% 閃避率與速度。", learned: false, level: 1
  },
  {
    id: "sk_7", name: "望氣法", type: "active", typeText: "體修", school: "觀氣破妄・招式",
    cost: 35, cd: 3, power: 2.2, price: 3500,
    mantra: "「目觀氣機，眼通照虛實；破綻立現，一念定音。」",
    notes: "凝神觀測對方氣息如何流轉與護體薄弱處，發招時可無視怪物些許防禦力與偽裝能力。",
    history: "古時代觀山川氣脈與人體氣場之術轉化為實戰招式，重在萬事洞察先機。",
    videoUrl: "https://youtu.be/tUDcM_6SwvA?si=f5wZ3NVTFgR76L9m", webUrl: "https://sites.google.com/view/motif0102/%E9%A6%96%E9%A0%81/%E6%9C%9B%E6%B0%A3%E6%B3%95",
    desc: "放眼望去，破盡天下招式！造成 220% 轉化並無視敵方 30% 防禦力。", learned: false, level: 1
  },
  {
    id: "sk_8", name: "易筋睡功", type: "passive", typeText: "法修", school: "逍遙養生・心法",
    cost: 0, cd: 0, power: 0, price: 4000,
    mantra: "「理氣深入內天地，氣行百脈達筋骨自鬆，轉化濁氣盡散。。。影片籌備中」",
    notes: "在放鬆與休息狀態下引導真氣溫養筋骨，提高最大生命值與全屬性防禦。",
    history: "相傳為逍遙遊異人所創之奇功，不拘泥於刻板打坐，於安靜休養中完成淬鍊。",
    videoUrl: "https://youtube.com/shorts/8vOwbsQwA3c?feature=share", webUrl: "https://sites.google.com/view/motif0102/%E9%A6%96%E9%A0%81/%E6%98%93%E7%AD%8B%E7%9D%A1%E5%8A%9F",
    desc: "能淨化筋骨排毒的強大功法，永久提升 25% 生命值與 15% 全屬性防禦。", learned: false, level: 1
  },
  {
    id: "sk_9", name: "九星風水", type: "passive", typeText: "祕法", school: "地靈地氣・祕法",
    cost: 0, cd: 0, power: 0, price: 6000,
    mantra: "「九星流轉，天地相應；順勢借力，鋒芒倍增。」",
    notes: "結合方位氣場與時序推演，全面提升屬性並大幅強化暴擊轉化倍率。",
    history: "百里三卷高階版風水融匯奇門推演與環境氣場之古卷，講究天時、地利與自身氣脈之呼應。",
    videoUrl: "https://youtu.be/CsgJAnOAc9I?si=DWXtF_IVkIdd3qVW", webUrl: "https://sites.google.com/view/motif0102/%E9%A6%96%E9%A0%81/%E4%B9%9D%E6%98%9F%E9%A2%A8%E6%B0%B4",
    desc: "古法風水秘術，功德力高者收益更多，全屬性提升 25%，暴擊轉化增加 35%！", learned: false, level: 1
  },
  {
    id: "sk_10", name: "抱元守一", type: "active", typeText: "法修", school: "元氣歸宗・招式",
    cost: 20, cd: 3, power: 1.6, price: 4500,
    mantra: "「抱元守一，萬法歸宗；吸納靈氣，充盈丹田。。。影片籌備中」",
    notes: "聚神煉氣於周身，出招時可順勢汲取天地之氣與對手氣機補充自身內力。",
    history: "道家內修核心重點要訣之一，守住本源而不散亂，雙方動靜之間皆有餘裕。",
    videoUrl: "https://youtube.com/shorts/8vOwbsQwA3c?feature=share", webUrl: "https://sites.google.com/view/motif0102/%E9%A6%96%E9%A0%81/%E6%8A%B1%E5%85%83%E5%AE%88%E4%B8%80",
    desc: "收納天地靈氣為己用，造成 160% 轉化並獲得對手 25 點內力。", learned: false, level: 1
  },
  {
    id: "sk_11", name: "太上神功", type: "passive", typeText: "神功", school: "玄門護體・神功",
    cost: 0, cd: 0, power: 0, price: 5500,
    mantra: "「清淨無為，神光護體；萬邪不侵，道氣長存。」",
    notes: "護體真氣圓融凝練出太上，大幅提升防禦力與災劫減傷效果，是面對高強度試煉的倚仗。",
    history: "玄門深處流傳之高階消災解厄的護體真訣，重在久日心神清淨與氣機圓融多重天。",
    videoUrl: "https://youtu.be/d1iHRT84gx0?si=D6WwH4UroFdbrS6R", webUrl: "https://sites.google.com/view/motif0102/%E9%A6%96%E9%A0%81/%E5%A4%AA%E4%B8%8A%E7%A5%9E%E5%8A%9F",
    desc: "白氣白光護體，百萬妖氣不入身，永久增加 40% 防禦力與 20% 減傷效果。", learned: false, level: 1
  },
  {
    id: "sk_12", name: "純陽劍訣", type: "active", typeText: "傳承", school: "純陽劍氣・傳承",
    cost: 60, cd: 4, power: 3.2, price: 7500,
    mantra: "「練出純陽凝鋒，手中劍氣能貫虹；破陰散霧後念頭通達一往無前。。。影片籌備中」",
    notes: "將純陽真氣凝練收斂為劍意，與老祖傳承共鳴引發招式威力強大，適合在關鍵時刻一舉破萬難。",
    history: "道門隱世傳承中的高深劍意心訣，講究陽剛正氣與心神專注。",
    videoUrl: "https://youtube.com/shorts/8vOwbsQwA3c?feature=share", webUrl: "https://sites.google.com/view/motif0102/%E9%A6%96%E9%A0%81/%E7%B4%94%E9%99%BD%E5%8A%8D%E8%A8%A3",
    desc: "純陽老祖親自傳承的純陽劍氣，貫穿天地造成 320% 的毀滅性打擊！", learned: false, level: 1
  }
];

var WUXIA_SKILL_TEXTS = [
  "《輪拳》", "《降龍十八掌》", "《十靜法》", "《ABC體操》", "《太極吐納》", "《親傳基本功》",
  "《望氣法》", "《易筋睡功》", "《九星風水》", "《純陽劍訣》", "《抱元守一》", "《太上神功》"
];

// -------------------------------------------------------------------------
// 3. 五行天靈根與百里三卷天干地支資料
// -------------------------------------------------------------------------
var CARDS_DATABASE = [
  { id: "card_fire", name: "火天靈根·輸出", element: "fire", iconName: "Flame", color: "from-red-900 to-orange-700", effect: "攻擊力 +15%，暴擊轉化 +25%（賦予火屬性攻擊，剋金）", stats: { atkBonus: 0.15, critDmgBonus: 0.25 } },
  { id: "card_earth", name: "土天靈根·策略", element: "earth", iconName: "Mountain", color: "from-amber-950 to-stone-800", effect: "防禦力 +25%，最大生命 +20%（賦予土屬性攻擊，剋水）", stats: { defBonus: 0.25, hpBonus: 0.2 } },
  { id: "card_gold", name: "金天靈根·物理傷害", element: "gold", iconName: "Sun", color: "from-yellow-700 to-amber-500", effect: "暴擊率 +15%，雙擊機率 +15%（賦予金屬性攻擊，剋木）", stats: { critBonus: 0.15, comboBonus: 0.15 } },
  { id: "card_wood", name: "木天靈根·羈絆", element: "wood", iconName: "Sparkles", color: "from-emerald-900 to-green-600", effect: "回合結束回復 6% 最大生命值（賦予木屬性攻擊，剋土）", stats: { regenHp: 0.06 } },
  { id: "card_water", name: "水天靈根·學習", element: "water", iconName: "Droplets", color: "from-blue-900 to-teal-700", effect: "內力上限 +150，攻擊附帶 10% 活血與共鳴（賦予水屬性，剋火）", stats: { mpMaxAdd: 150, lifesteal: 0.1 } }
];

var TIANGAN_HUMAN_BODY = {
  "甲": { elem: "陽木", organ: "百里三卷◎頭部、膽囊、神經經絡", state: "氣脈在角色25歲後高聳如大樹，掌控全身氣機昇發與指揮神經。", normal: "目錄卷一◎角色頭腦清明、膽氣豪邁、神經傳導敏捷。", excess: "目錄卷2◎丹田內肝膽火旺、頭頭脹痛、易怒急躁。", defic: "目錄卷3◎角色膽小怯弱、精神萎靡、頭暈目眩。" },
  "乙": { elem: "陰木", organ: "百里三卷◎肝臟、頸部、毛髮、四肢筋脈", state: "氣脈在角色25歲後如蔓藤曲折，流轉於四肢百骸與關節筋骨。", normal: "目錄卷一◎角色筋骨柔韌、肝血充足、關節靈活。", excess: "目錄卷2◎丹田內筋脈拘急、肝氣鬱結、頸項僵硬。", defic: "目錄卷3◎角色肢體麻木、筋骨酸軟、肝血不足。" },
  "丙": { elem: "陽火", organ: "百里三卷◎小腸、心包、肩額、眼目", state: "氣脈在角色25歲後如太陽光明，燃燒血脈運送熱能至全身。", normal: "目錄卷一◎角色視力明亮、小腸吸收佳、體溫恆定。", excess: "目錄卷2◎丹田內心火亢盛、口舌生瘡、目赤腫痛。", defic: "目錄卷3◎角色心陽不振、手足冰冷、消化吸收差。" },
  "丁": { elem: "陰火", organ: "百里三卷◎心臟、血液、舌頭、眼睛、微血管", state: "氣脈在角色25歲後如燭火心燈，驅動血液循環與脈搏跳動。", normal: "目錄卷一◎角色心血充沛、面色紅潤、心律齊整。", excess: "目錄卷2◎丹田內心悸失眠、心脈過速、血熱妄行。", defic: "目錄卷3◎角色心氣虛弱、心慌氣短、面色蒼白。" },
  "戊": { elem: "陽土", organ: "百里三卷◎胃部、肋脇、肌肉軀幹", state: "氣脈在角色25歲後如厚實大地，受納水穀腐熟並轉化氣血。", normal: "目錄卷一◎角色胃口開懷、肌肉實健、氣血生化有源。", excess: "目錄卷2◎丹田內胃火熾盛、消谷善飢、腹脹便秘。", defic: "目錄卷3◎角色胃寒痛瀉、消化不良、肌肉消瘦。" },
  "己": { elem: "陰土", organ: "百里三卷◎脾臟、腹部、胰臟、運化系統", state: "氣脈在角色25歲後如濕潤田園，統血運化輸布津液。", normal: "目錄卷一◎角色水濕運化正常、脾胃和諧、氣色甘潤。", excess: "目錄卷2◎丹田內脾胃濕熱、脘腹脹滿、身體重著。", defic: "目錄卷3◎角色脾虛濕盛、腹瀉便溏、四肢無力。" },
  "庚": { elem: "陽金", organ: "百里三卷◎大腸、肺部、臍腹、骨骼", state: "氣脈在角色25歲後如刀斧庚金，主肅降傳導與氣體交換。", normal: "目錄卷一◎角色呼吸順暢、腸道通暢、骨質堅實。", excess: "目錄卷2◎丹田內大腸燥結、肺氣壅塞、咳嗽氣喘。", defic: "目錄卷3◎角色腸鳴腹瀉、肺氣虛弱、易感風寒。" },
  "辛": { elem: "陰金", organ: "百里三卷◎肺經、呼吸道、喉嚨、牙齒", state: "氣脈在角色25歲後如珠寶精金，主氣道之宣發清肅。", normal: "目錄卷一◎角色發聲洪亮、呼吸道清爽、牙齒堅固。", excess: "目錄卷2◎丹田內咽喉腫痛、肺熱乾咳、牙齦發炎。", defic: "目錄卷3◎角色聲音嘶啞、氣短喘促、呼吸道過敏。" },
  "壬": { elem: "陽水", organ: "百里三卷◎膀胱、三焦、血液循環、小腿", state: "氣脈在角色25歲後如江河奔流，調節人體津液代謝與排毒。", normal: "目錄卷一◎角色水道通調、小便正常、水液平衡。", excess: "目錄卷2◎丹田內水腫頻尿、膀胱濕熱、水氣凌心。", defic: "目錄卷3◎角色小便不利、下肢畏寒、津液虧虛。" },
  "癸": { elem: "陰水", organ: "百里三卷◎腎臟、生殖系統、骨髓、耳朵", state: "氣脈在角色25歲後如雨露滋潤，主封藏精氣與髓海滋養。", normal: "目錄卷一◎角色腎精充沛、聽力敏銳、精力旺盛。", excess: "目錄卷2◎丹田內陰寒內盛、腰膝冷痛、水濕停滯。", defic: "目錄卷3◎角色腎陰不足、頭暈耳鳴、腰酸腿軟。" }
};

var TIANGAN_LIST = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];

var DIZHI_LIST = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];

// -------------------------------------------------------------------------
// 4. 境界試煉、高人兌換與修為成長設定
// -------------------------------------------------------------------------
var CULTIVATION_DEFAULTS = {
  initialPlayer: {
    name: "無名凡人",
    title: "凡人一枚",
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
  levelUpGrowth: {
    expMultiplier: 1.3,
    baseAtkPerLevel: 5,
    baseDefPerLevel: 2
  },
  reincarnation: {
    spiritCostPerWorld: 9999999,
    maxSwordDisplay: 12,
    littleSpiritIntervalSec: 29,
    littleSpiritTrueDmgPerWorld: 1000
  },
  streakMilestones: [
    { days: 1, title: "初入仙途・首日簽到", coins: 150, stones: 1, desc: "靈氣 +150、進階書 x1" },
    { days: 3, title: "三日築基・持之以恆", coins: 500, stones: 3, desc: "靈氣 +500、進階書 x3" },
    { days: 7, title: "七星連珠・週期圓滿", coins: 1500, stones: 6, desc: "靈氣 +1,500、進階書 x6" },
    { days: 14, title: "半月凝丹・道心穩固", coins: 4000, stones: 12, desc: "靈氣 +4,000、進階書 x12" },
    { days: 30, title: "月圓合道・不滅金身", coins: 12000, stones: 25, desc: "靈氣 +12,000、進階書 x25" }
  ],
  unlockThresholdsDays: {
    cultivationStatusAndNewbieCenter: 7,
    dropsCanvas: 10,
    vfxComboAndDps: 28,
    mobTransformAndAudit: 35,
    elementSwitchAndColor: 61,
    npcTrialAndExchange: 126
  }
};

var TITLE_LIST = ["凡人一枚", "無瘋不起浪", "九天尊者", "求勝率大師", "太極宗師", "逍遙散人", "損壽魔尊"];

var RANDOM_NAMES = ["雪別亭", "百無禁忌", "衝衝衝", "頭香", "山人自有妙計", "單身最好", "吹雪", "不想瑟瑟", "包租大大", "非誠勿擾"];

var RARITY_MAP = {
  common: { name: "魔改假貨", color: "text-gray-300", bg: "bg-gray-800/60", border: "border-gray-600", val: 1 },
  uncommon: { name: "二手貨", color: "text-green-400", bg: "bg-green-950/40", border: "border-green-600", val: 2 },
  rare: { name: "路邊攤", color: "text-blue-400", bg: "bg-blue-950/40", border: "border-blue-600", val: 3 },
  epic: { name: "福利品", color: "text-purple-400", bg: "bg-purple-950/40", border: "border-purple-600", val: 4 },
  legendary: { name: "全新", color: "text-amber-400", bg: "bg-amber-950/40", border: "border-amber-500", val: 5 }
};

var SLOT_MAP = { weapon: "手持", helmet: "頭部", armor: "全身", boots: "鞋子", ring: "飾品", relic: "秘寶" };

var TRIAL_QUESTS_DB = [
  {
    key: "trial_15",
    lv: 15,
    npc: "隱世高人ISA・伊薩能量庫",
    title: "初入明堂・聚靈試煉 (Lv.15)",
    mapId: "map_1",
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
    reqs: [
      { id: "q_item_300_a", name: "時空裂痕碎片", need: 10 }
    ],
    rewards: [
      { id: "eq_trial_300", name: "全新的太上輪迴秘寶", type: "equip", slot: "relic", rarity: "legendary", atk: 240, def: 180, enhance: 0, seteff: "水柔" }
    ]
  }
];

var NPC_EXCHANGE_DB = {
  yuria: {
    npc: "3歲百里・72地煞禁咒",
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
    reqs: [
      { id: "mat_magic_gem", name: "功德寶石", need: 20 },
      { id: "mat_sub_ring", name: "證心明道", need: 3 }
    ],
    reward: { id: "ex_red_ring", name: "全新的預知控制", slot: "ring", rarity: "legendary", atk: 165, def: 95 }
  }
};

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

// 掛載至全域 window 方便 HTML 直接引用
if (typeof window !== "undefined") {
  window.GameData = {
    MAPS_DATABASE,
    SKILLS_DATABASE,
    WUXIA_SKILL_TEXTS,
    CARDS_DATABASE,
    TIANGAN_HUMAN_BODY,
    TIANGAN_LIST,
    DIZHI_LIST,
    CULTIVATION_DEFAULTS,
    TITLE_LIST,
    RANDOM_NAMES,
    RARITY_MAP,
    SLOT_MAP,
    TRIAL_QUESTS_DB,
    NPC_EXCHANGE_DB,
    QUEST_MATERIAL_META,
    MAP_DROP_RULES
  };
}
