var App = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __objRest = (source, exclude) => {
    var target = {};
    for (var prop in source)
      if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
        target[prop] = source[prop];
    if (source != null && __getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(source)) {
        if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
          target[prop] = source[prop];
      }
    return target;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var __async = (__this, __arguments, generator) => {
    return new Promise((resolve, reject) => {
      var fulfilled = (value) => {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      };
      var rejected = (value) => {
        try {
          step(generator.throw(value));
        } catch (e) {
          reject(e);
        }
      };
      var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
      step((generator = generator.apply(__this, __arguments)).next());
    });
  };

  var require_react = __commonJS({
    "react-globals:react"(exports, module) {
      module.exports = window.React;
    }
  });

  // HTML5 Web Audio API 音效與 BGM 合成器
  var AudioManager = (() => {
    let audioCtx = null;
    let bgmTimer = null;
    let switchTimer = null;
    let isMuted = false;

    const getContext = () => {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      return audioCtx;
    };

    const bgmStyles = [
      {
        name: "Lo-Fi 慵懶雨夜",
        styleType: "Lo-Fi",
        melody: [261.63, 329.63, 392.00, 493.88, 587.33, 493.88, 392.00, 329.63], 
        interval: 450,
        type: 'triangle',
        decayMul: 1.2,
        gainVal: 0.04
      },
      {
        name: "Ambient 靈氣冥想",
        styleType: "Ambient",
        melody: [174.61, 220.00, 261.63, 349.23, 440.00, 523.25],
        interval: 800,
        type: 'sine',
        decayMul: 2.2,
        gainVal: 0.03
      },
      {
        name: "Corporate 活力創想",
        styleType: "Corporate",
        melody: [523.25, 659.25, 587.33, 659.25, 783.99, 659.25, 587.33, 659.25],
        interval: 220,
        type: 'sine',
        decayMul: 0.7,
        gainVal: 0.035
      },
      {
        name: "Future Bass 光電馳騁",
        styleType: "Future Bass",
        melody: [311.13, 392.00, 466.16, 622.25, 466.16, 523.25, 622.25, 783.99],
        interval: 260,
        type: 'sawtooth',
        decayMul: 0.9,
        gainVal: 0.025
      }
    ];

    let currentBgmStyle = null;

    return {
      toggleMute: () => {
        isMuted = !isMuted;
        if (isMuted) {
          AudioManager.stopBGM();
        } else {
          AudioManager.playRandomBGM();
        }
        return isMuted;
      },
      isMuted: () => isMuted,
      btnClick: () => {
        if (isMuted) return;
        try {
          const ctx = getContext();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(600, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.05);
          gain.gain.setValueAtTime(0.1, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.05);
        } catch (e) {}
      },
      attackSound: () => {
        if (isMuted) return;
        try {
          const ctx = getContext();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(300, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.15);
          gain.gain.setValueAtTime(0.18, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.15);
        } catch (e) {}
      },
      levelUpSound: () => {
        if (isMuted) return;
        try {
          const ctx = getContext();
          const notes = [261.63, 329.63, 392.00, 523.25, 659.25];
          notes.forEach((freq, idx) => {
const osc = ctx.createOscillator();
const gain = ctx.createGain();
osc.type = 'triangle';
osc.frequency.value = freq;
const startTime = ctx.currentTime + idx * 0.08;
gain.gain.setValueAtTime(0.15, startTime);
gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.3);
osc.connect(gain);
gain.connect(ctx.destination);
osc.start(startTime);
osc.stop(startTime + 0.3);
          });
        } catch (e) {}
      },
      playRandomBGM: () => {
        if (isMuted) return;
        AudioManager.stopBGM();
        try {
          const ctx = getContext();
          const startPlaying = () => {
if (isMuted) return;
let newStyle;
do {
  newStyle = bgmStyles[Math.floor(Math.random() * bgmStyles.length)];
} while (bgmStyles.length > 1 && newStyle === currentBgmStyle);
currentBgmStyle = newStyle;
let step = 0;
if (bgmTimer) clearInterval(bgmTimer);
bgmTimer = setInterval(() => {
  if (isMuted || !currentBgmStyle) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const freq = currentBgmStyle.melody[step % currentBgmStyle.melody.length];
  osc.type = currentBgmStyle.type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  const duration = (currentBgmStyle.interval * (currentBgmStyle.decayMul || 1.0)) / 1000;
  gain.gain.setValueAtTime(currentBgmStyle.gainVal || 0.03, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0005, ctx.currentTime + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
  step++;
}, currentBgmStyle.interval);
          };
          startPlaying();
          if (switchTimer) clearInterval(switchTimer);
          switchTimer = setInterval(() => {
if (!isMuted) startPlaying();
          }, 17000);
        } catch (e) {}
      },
      playBGM: () => {
        if (!bgmTimer) AudioManager.playRandomBGM();
      },
      stopBGM: () => {
        if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
        if (switchTimer) { clearInterval(switchTimer); switchTimer = null; }
      }
    };
  })();

  var stdin_exports = {};
  __export(stdin_exports, { default: () => App });
  var import_react3 = __toESM(require_react());
  var import_react2 = __toESM(require_react());

  var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  var toCamelCase = (string) => string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase());
  var toPascalCase = (string) => {
    const camelCase = toCamelCase(string);
    return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
  };
  var mergeClasses = (...classes) => classes.filter((className, index, array) => Boolean(className) && className.trim() !== "" && array.indexOf(className) === index).join(" ").trim();
  var hasA11yProp = (props) => {
    for (const prop in props) {
      if (prop.startsWith("aria-") || prop === "role" || prop === "title") return true;
    }
  };

  var import_react = __toESM(require_react());
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };

  var Icon = (0, import_react.forwardRef)((_a, ref) => {
    var _b = _a, { color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, className = "", children, iconNode } = _b, rest = __objRest(_b, ["color", "size", "strokeWidth", "absoluteStrokeWidth", "className", "children", "iconNode"]);
    return (0, import_react.createElement)(
      "svg",
      __spreadValues(__spreadValues(__spreadProps(__spreadValues({ ref }, defaultAttributes), {
        width: size,
        height: size,
        stroke: color,
        strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
        className: mergeClasses("lucide", className)
      }), !children && !hasA11yProp(rest) && { "aria-hidden": "true" }), rest),
      [...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)), ...Array.isArray(children) ? children : [children]]
    );
  });

  var createLucideIcon = (iconName, iconNode) => {
    const Component = (0, import_react2.forwardRef)((_a, ref) => {
      var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
      return (0, import_react2.createElement)(Icon, __spreadValues({
        ref,
        iconNode,
        className: mergeClasses(`lucide-${toKebabCase(toPascalCase(iconName))}`, `lucide-${iconName}`, className)
      }, props));
    });
    Component.displayName = toPascalCase(iconName);
    return Component;
  };

  var Check = createLucideIcon("check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
  var ChevronRight = createLucideIcon("chevron-right", [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]);
  var ChevronDown = createLucideIcon("chevron-down", [["path", { d: "m6 9 6 6 6-6", key: "19w885" }]]);
  var ChevronUp = createLucideIcon("chevron-up", [["path", { d: "m18 15-6-6-6 6", key: "153z95" }]]);
  var Flame = createLucideIcon("flame", [["path", { d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z", key: "96xj49" }]]);
  var LogOut = createLucideIcon("log-out", [["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }], ["path", { d: "M21 12H9", key: "dn1m92" }], ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]]);
  var MapIcon = createLucideIcon("map", [["path", { d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z", key: "169xi5" }], ["path", { d: "M15 5.764v15", key: "1pn4in" }], ["path", { d: "M9 3.236v15", key: "1uimfh" }]]);
  var Mountain = createLucideIcon("mountain", [["path", { d: "m8 3 4 8 5-5 5 15H2L8 3z", key: "1b9pfs" }]]);
  var Package = createLucideIcon("package", [["path", { d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z", key: "1a0edw" }], ["path", { d: "M12 22V12", key: "d0xqtd" }], ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }], ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }]]);
  var PenLine = createLucideIcon("pen-line", [["path", { d: "M12 20h9", key: "t2du7b" }], ["path", { d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z", key: "1ykcvy" }]]);
  var RefreshCw = createLucideIcon("refresh-cw", [["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }], ["path", { d: "M21 3v5h-5", key: "1q7to0" }], ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }], ["path", { d: "M8 16H3v5", key: "1cv678" }]]);
  var Scroll = createLucideIcon("scroll", [["path", { d: "M19 17V5a2 2 0 0 0-2-2H4", key: "zz82l3" }], ["path", { d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3", key: "1ph1d7" }]]);
  var Shield = createLucideIcon("shield", [["path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z", key: "oel41y" }]]);
  var Shuffle = createLucideIcon("shuffle", [["path", { d: "m18 14 4 4-4 4", key: "10pe0f" }], ["path", { d: "m18 2 4 4-4 4", key: "pucp1d" }], ["path", { d: "M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22", key: "1ailkh" }], ["path", { d: "M2 6h1.972a4 4 0 0 1 3.6 2.2", key: "km57vx" }], ["path", { d: "M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45", key: "os18l9" }]]);
  var Sparkles = createLucideIcon("sparkles", [["path", { d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z", key: "4pj2yx" }], ["path", { d: "M20 3v4", key: "1olli1" }], ["path", { d: "M22 5h-4", key: "1gvqau" }], ["path", { d: "M4 17v2", key: "vumght" }], ["path", { d: "M5 18H3", key: "zchphs" }]]);
  var Sun = createLucideIcon("sun", [["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }], ["path", { d: "M12 2v2", key: "tus03m" }], ["path", { d: "M12 20v2", key: "1lh1kg" }], ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }], ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }], ["path", { d: "M2 12h2", key: "1t8f8n" }], ["path", { d: "M20 12h2", key: "1q8mjw" }], ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }], ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]]);
  var Sword = createLucideIcon("sword", [["polyline", { points: "14.5 17.5 3 6 3 3 6 3 17.5 14.5", key: "1hfsw2" }], ["line", { x1: "13", x2: "19", y1: "19", y2: "13", key: "1vrmhu" }], ["line", { x1: "16", x2: "20", y1: "16", y2: "20", key: "1bron3" }], ["line", { x1: "19", x2: "21", y1: "21", y2: "19", key: "13pww6" }]]);
  var Trash2 = createLucideIcon("trash-2", [["path", { d: "M3 6h18", key: "d0wm0j" }], ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }], ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }], ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }], ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]]);
  var UserCheck = createLucideIcon("user-check", [["path", { d: "m16 11 2 2 4-4", key: "9rsbq5" }], ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }], ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]]);
  var UserPlus = createLucideIcon("user-plus", [["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }], ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }], ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }], ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]]);
  var Users = createLucideIcon("users", [["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }], ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }], ["path", { d: "M22 21v-2a4 4 0 0 1-3-3.87", key: "kshegd" }], ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]]);
  var Droplets = createLucideIcon("droplets", [["path", { d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.09 3 12.25c0 2.22 1.8 4.05 4 4.05z", key: "1k5878" }], ["path", { d: "M17.5 21c2.5 0 4.5-2.01 4.5-4.5 0-1.28-.63-2.5-1.89-3.52s-2.53-2.55-2.86-4.15c-.32 1.6-1.26 3.13-2.52 4.15S13 15.22 13 16.5c0 2.49 2 4.5 4.5 4.5z", key: "1vh5y5" }]]);
  var X = createLucideIcon("x", [["path", { d: "M18 6 6 18", key: "1bl5f8" }], ["path", { d: "m6 6 12 12", key: "d8bk6v" }]]);
  var Zap = createLucideIcon("zap", [["path", { d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z", key: "1xq2db" }]]);
  var Search = createLucideIcon("search", [["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }], ["path", { d: "m21 21-4.3-4.3", key: "1qie3h" }]]);
  var HelpCircle = createLucideIcon("help-circle", [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }], ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u7bbk" }], ["line", { x1: "12", x2: "12.01", y1: "17", y2: "17", key: "1p73jh" }]]);
  var MessageSquare = createLucideIcon("message-square", [["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1rcbt9" }]]);
  var Compass = createLucideIcon("compass", [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }], ["polygon", { points: "16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76", key: "1k5878" }]]);
  var Volume2 = createLucideIcon("volume-2", [["polygon", { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5", key: "1w3756" }], ["path", { d: "M15.54 8.46a5 5 0 0 1 0 7.07", key: "1g4u1d" }], ["path", { d: "M19.07 4.93a10 10 0 0 1 0 14.14", key: "1b88e1" }]]);
  var VolumeX = createLucideIcon("volume-x", [["polygon", { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5", key: "1w3756" }], ["line", { x1: "23", x2: "17", y1: "9", y2: "15", key: "1es5m5" }], ["line", { x1: "17", x2: "23", y1: "9", y2: "15", key: "143t2q" }]]);
  var Sliders = createLucideIcon("sliders", [["line", { x1: "4", x2: "4", y1: "21", y2: "14" }], ["line", { x1: "4", x2: "4", y1: "10", y2: "3" }], ["line", { x1: "12", x2: "12", y1: "21", y2: "12" }], ["line", { x1: "12", x2: "12", y1: "8", y2: "3" }], ["line", { x1: "20", x2: "20", y1: "21", y2: "16" }], ["line", { x1: "20", x2: "20", y1: "12", y2: "3" }], ["line", { x1: "1", x2: "7", y1: "14", y2: "14" }], ["line", { x1: "9", x2: "15", y1: "8", y2: "8" }], ["line", { x1: "17", x2: "23", y1: "16", y2: "16" }]]);
  var Activity = createLucideIcon("activity", [["polyline", { points: "22 12 18 12 15 21 9 3 6 12 2 12" }]]);
  var BarChart3 = createLucideIcon("bar-chart-3", [["path", { d: "M3 3v18h18" }], ["path", { d: "M18 17V9" }], ["path", { d: "M13 17V5" }], ["path", { d: "M8 17v-3" }]]);
  var Award = createLucideIcon("award", [["circle", { cx: "12", cy: "8", r: "6" }], ["path", { d: "M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" }]]);
  var ScanBox = createLucideIcon("scan-box", [["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }], ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4q9ej1" }], ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "194c1u" }], ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "22146c" }]]);

  var DB_NAME = "WuxiaDB";
  var DB_VERSION = 1;
  var STORE_SAVES = "saves";
  var STORE_META = "meta";
  var KEY_ACTIVE_ID = "active_id";

  var initDB = () => {
    return new Promise((resolve, reject) => {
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
  };

  var SaveManager = {
    hasSaveData() {
      return __async(this, null, function* () {
        try {
          const db = yield initDB();
          const tx = db.transaction([STORE_SAVES], "readonly");
          const store = tx.objectStore(STORE_SAVES);
          const count = yield new Promise((res, rej) => {
const req = store.count();
req.onsuccess = () => res(req.result);
req.onerror = () => rej(req.error);
          });
          return count > 0;
        } catch (err) {
          return false;
        }
      });
    },
    loadSaves() {
      return __async(this, null, function* () {
        try {
          const db = yield initDB();
          const tx = db.transaction([STORE_SAVES, STORE_META], "readonly");
          const savesStore = tx.objectStore(STORE_SAVES);
          const metaStore = tx.objectStore(STORE_META);
          const accounts = yield new Promise((res, rej) => {
const req = savesStore.getAll();
req.onsuccess = () => res(req.result);
req.onerror = () => rej(req.error);
          });
          const meta = yield new Promise((res, rej) => {
const req = metaStore.get(KEY_ACTIVE_ID);
req.onsuccess = () => res(req.result);
req.onerror = () => rej(req.error);
          });
          return { accounts, activeId: meta == null ? void 0 : meta.value };
        } catch (err) {
          return null;
        }
      });
    },
    saveSaves(accounts, activeId) {
      return __async(this, null, function* () {
        try {
          const db = yield initDB();
          const tx = db.transaction([STORE_SAVES, STORE_META], "readwrite");
          const savesStore = tx.objectStore(STORE_SAVES);
          const metaStore = tx.objectStore(STORE_META);
          savesStore.clear();
          accounts.forEach((acc) => savesStore.put(acc));
          metaStore.put({ key: KEY_ACTIVE_ID, value: activeId });
          return true;
        } catch (err) {
          return false;
        }
      });
    }
  };

  var encodeSaveString = (dataObj) => {
    try {
      const jsonStr = JSON.stringify(dataObj);
      const utf8Bytes = new TextEncoder().encode(jsonStr);
      let binary = "";
      utf8Bytes.forEach((b) => binary += String.fromCharCode(b));
      return btoa(binary);
    } catch (e) {
      return "";
    }
  };

  var decodeSaveString = (encodedStr) => {
    try {
      const binary = atob(encodedStr.trim());
      const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
      const jsonStr = new TextDecoder().decode(bytes);
      return JSON.parse(jsonStr);
    } catch (e) {
      return null;
    }
  };

  var ICON_MAP = { Flame, Mountain, Sun, Sparkles, Droplets };

  var RARITY_MAP = {
    common: { name: "魔改假貨", color: "text-gray-300", bg: "bg-gray-800/60", border: "border-gray-600", val: 1 },
    uncommon: { name: "二手貨", color: "text-green-400", bg: "bg-green-950/40", border: "border-green-600", val: 2 },
    rare: { name: "路邊攤", color: "text-blue-400", bg: "bg-blue-950/40", border: "border-blue-600", val: 3 },
    epic: { name: "福利品", color: "text-purple-400", bg: "bg-purple-950/40", border: "border-purple-600", val: 4 },
    legendary: { name: "全新", color: "text-amber-400", bg: "bg-amber-950/40", border: "border-amber-500", val: 5 }
  };

  var SLOT_MAP = { weapon: "手持", helmet: "頭部", armor: "全身", boots: "鞋子", ring: "飾品", relic: "秘寶" };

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

  var CARDS_DATABASE = [
    { id: "card_fire", name: "火天靈根·輸出", element: "fire", iconName: "Flame", color: "from-red-900 to-orange-700", effect: "攻擊力 +15%，暴擊轉化 +25%（賦予火屬性攻擊，剋金）", stats: { atkBonus: 0.15, critDmgBonus: 0.25 } },
    { id: "card_earth", name: "土天靈根·策略", element: "earth", iconName: "Mountain", color: "from-amber-950 to-stone-800", effect: "防禦力 +25%，最大生命 +20%（賦予土屬性攻擊，剋水）", stats: { defBonus: 0.25, hpBonus: 0.2 } },
    { id: "card_gold", name: "金天靈根·物理傷害", element: "gold", iconName: "Sun", color: "from-yellow-700 to-amber-500", effect: "暴擊率 +15%，雙擊機率 +15%（賦予金屬性攻擊，剋木）", stats: { critBonus: 0.15, comboBonus: 0.15 } },
    { id: "card_wood", name: "木天靈根·羈絆", element: "wood", iconName: "Sparkles", color: "from-emerald-900 to-green-600", effect: "回合結束回復 6% 最大生命值（賦予木屬性攻擊，剋土）", stats: { regenHp: 0.06 } },
    { id: "card_water", name: "水天靈根·學習", element: "water", iconName: "Droplets", color: "from-blue-900 to-teal-700", effect: "內力上限 +150，攻擊附帶 10% 活血與共鳴（賦予水屬性，剋火）", stats: { mpMaxAdd: 150, lifesteal: 0.1 } }
  ];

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

  var TITLE_LIST = ["凡人一枚", "無瘋不起浪", "九天尊者", "求勝率大師", "太極宗師", "逍遙散人", "損壽魔尊"];
  var RANDOM_NAMES = ["雪別亭", "百無禁忌", "衝衝衝", "頭香", "山人自有妙計", "單身最好", "吹雪", "不想瑟瑟", "包租大大", "非誠勿擾"];

  var WUXIA_SKILL_TEXTS = [
    "《輪拳》", "《降龍十八掌》", "《十靜法》", "《ABC體操》", "《太極吐納》", "《親傳基本功》",
    "《望氣法》", "《易筋睡功》", "《九星風水》", "《純陽劍訣》", "《抱元守一》", "《太上神功》"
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

  var DIZHI_LIST = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
  var TIANGAN_LIST = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];

  var getLocalDateKey = (ts = Date.now()) => {
    const d = new Date(ts);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  var createInitialAccount = (name = "無名凡人", title = "凡人一枚") => ({
    id: "acc_" + Date.now(),
    createdAt: Date.now(),
    activeDays: [getLocalDateKey()],
    dailyActivity: { [getLocalDateKey()]: { kills: 0, coins: 0, exp: 0, logins: 1 } },
    claimedStreakMilestones: [],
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
    skills: SKILLS_DATABASE.map((s) => __spreadProps(__spreadValues({}, s), { learned: s.id === "sk_1" })),
    equippedCards: [],
    classCodex: {
      equippedSlots: [
        { pathId: 2, tier: 0 },
        { pathId: 1, tier: 0 }
      ],
      activeSlotIndex: 0,
      activeJob: { pathId: 2, tier: 0 },
      equippedGender: "male"
    }
  });

  // =========================================================================
  // 🧩 舊版存檔欄位正規化與結構擷取
  // =========================================================================
  var normalizeImportedAccount = (rawAcc, index = 0) => {
    const base = createInitialAccount(
      rawAcc?.player?.name || `舊檔過客_${index + 1}`,
      rawAcc?.player?.title || TITLE_LIST[0]
    );

    const mergedPlayer = {
      ...base.player,
      ...(rawAcc?.player || {})
    };

    mergedPlayer.level = Math.max(1, Number(mergedPlayer.level) || 1);
    mergedPlayer.exp = Math.max(0, Number(mergedPlayer.exp) || 0);
    mergedPlayer.maxExp = Math.max(10, Number(mergedPlayer.maxExp) || 100);
    mergedPlayer.maxHp = Math.max(1, Number(mergedPlayer.maxHp) || 200);
    mergedPlayer.hp = Math.min(mergedPlayer.maxHp, Math.max(0, Number(mergedPlayer.hp) ?? mergedPlayer.maxHp));
    mergedPlayer.maxMp = Math.max(0, Number(mergedPlayer.maxMp) || 100);
    mergedPlayer.mp = Math.min(mergedPlayer.maxMp, Math.max(0, Number(mergedPlayer.mp) ?? mergedPlayer.maxMp));
    mergedPlayer.baseAtk = Math.max(1, Number(mergedPlayer.baseAtk) || 25);
    mergedPlayer.baseDef = Math.max(0, Number(mergedPlayer.baseDef) || 8);
    mergedPlayer.coins = Math.max(0, Number(mergedPlayer.coins) || 0);
    mergedPlayer.enhanceStones = Math.max(0, Number(mergedPlayer.enhanceStones) || 0);

    const rawSkills = Array.isArray(rawAcc?.skills) ? rawAcc.skills : [];
    const learnedIds = new Set(
      rawSkills
        .map((s) => (typeof s === "string" ? s : s?.learned ? s.id : null))
        .filter(Boolean)
    );
    const normalizedSkills = SKILLS_DATABASE.map((baseSk) => ({
      ...baseSk,
      learned: baseSk.id === "sk_1" ? true : learnedIds.has(baseSk.id)
    }));

    const normalizedEq = { ...base.equipment };
    if (rawAcc?.equipment && typeof rawAcc.equipment === "object") {
      Object.keys(SLOT_MAP).forEach((slot) => {
        const item = rawAcc.equipment[slot];
        if (item && typeof item === "object") {
          normalizedEq[slot] = {
...item,
slot,
type: item.type || "equip",
rarity: RARITY_MAP[item.rarity] ? item.rarity : "common",
atk: Number(item.atk) || 0,
def: Number(item.def) || 0,
enhance: Number(item.enhance) || 0
          };
        } else {
          normalizedEq[slot] = null;
        }
      });
    }

    const normDays = Array.isArray(rawAcc?.activeDays) && rawAcc.activeDays.length > 0
      ? Array.from(new Set([...rawAcc.activeDays, getLocalDateKey()])).sort()
      : Array.from(new Set([getLocalDateKey(Number(rawAcc?.createdAt) || Date.now()), getLocalDateKey()])).sort();
    const normDaily = { ...(rawAcc?.dailyActivity || {}) };
    normDays.forEach((d) => {
      if (!normDaily[d]) normDaily[d] = { kills: 0, coins: 0, exp: 0, logins: 1 };
    });

    return {
      ...base,
      id: rawAcc?.id || `${base.id}_${index}`,
      createdAt: Number(rawAcc?.createdAt) || Date.now(),
      activeDays: normDays,
      dailyActivity: normDaily,
      claimedStreakMilestones: Array.isArray(rawAcc?.claimedStreakMilestones) ? rawAcc.claimedStreakMilestones : [],
      totalKills: Math.max(0, Number(rawAcc?.totalKills) || 0),
      totalCoinsEarned: Math.max(Number(rawAcc?.player?.coins) || 0, Number(rawAcc?.totalCoinsEarned) || 0),
      unlockedMaps: Array.isArray(rawAcc?.unlockedMaps) && rawAcc.unlockedMaps.length > 0
        ? Array.from(new Set(["map_1", "map_2", ...rawAcc.unlockedMaps]))
        : ["map_1", "map_2"],
      completedTrials: Array.isArray(rawAcc?.completedTrials) ? rawAcc.completedTrials : [],
      reincarnation: {
        isReincarnated: !!(rawAcc?.reincarnation?.isReincarnated),
        count: Math.max(0, Number(rawAcc?.reincarnation?.count) || 0),
        hasLittleSpirit: !!(rawAcc?.reincarnation?.hasLittleSpirit),
        clearedSamsaraMap: !!(rawAcc?.reincarnation?.clearedSamsaraMap)
      },
      player: mergedPlayer,
      equipment: normalizedEq,
      inventory: Array.isArray(rawAcc?.inventory) ? rawAcc.inventory : base.inventory,
      skills: normalizedSkills,
      equippedCards: Array.isArray(rawAcc?.equippedCards) ? Array.from(new Set(rawAcc.equippedCards)).slice(0, 2) : [],
      classCodex: (rawAcc?.classCodex && typeof rawAcc.classCodex === "object")
        ? {
            equippedSlots: Array.isArray(rawAcc.classCodex.equippedSlots) && rawAcc.classCodex.equippedSlots.length === 2
              ? rawAcc.classCodex.equippedSlots
              : base.classCodex.equippedSlots,
            activeSlotIndex: typeof rawAcc.classCodex.activeSlotIndex === "number" ? rawAcc.classCodex.activeSlotIndex : 0,
            activeJob: rawAcc.classCodex.activeJob !== undefined ? rawAcc.classCodex.activeJob : base.classCodex.activeJob,
            equippedGender: rawAcc.classCodex.equippedGender === "female" ? "female" : "male"
          }
        : base.classCodex
    };
  };

  var extractAccountsFromPayload = (parsed) => {
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map((acc, idx) => normalizeImportedAccount(acc, idx));
    }
    if (parsed && typeof parsed === "object") {
      if (Array.isArray(parsed.accounts) && parsed.accounts.length > 0) {
        return parsed.accounts.map((acc, idx) => normalizeImportedAccount(acc, idx));
      }
      if (parsed.player || parsed.equipment || parsed.inventory) {
        return [normalizeImportedAccount(parsed, 0)];
      }
    }
    return null;
  };

  const FISH_CENTER = 113;
  const FISH_MAX_RADIUS = 92;
  const FISH_SOFT_RADIUS = 76;
  const RAD_TO_DEG = 180 / Math.PI;
  const TWO_PI = Math.PI * 2;

  const FISH_ELEMENT_COLORS = Object.freeze({
    fire: "#fdba74",
    earth: "#fde68a",
    gold: "#fef08a",
    wood: "#86efac",
    water: "#7dd3fc",
    default: "#ffffff"
  });

  function createLinkedFishState(id, baseSpeed) {
    const spawnAngle = Math.random() * TWO_PI;
    const spawnRadius = Math.random() * FISH_SOFT_RADIUS;
    const speedVariance = 0.8 + Math.random() * 0.45;

    return {
      id,
      x: FISH_CENTER + Math.cos(spawnAngle) * spawnRadius,
      y: FISH_CENTER + Math.sin(spawnAngle) * spawnRadius,
      baseSpeed: baseSpeed * speedVariance,
      heading: Math.random() * TWO_PI,
      phase: Math.random() * TWO_PI,
      phaseSpeed: 1.5 + Math.random() * 1.7
    };
  }

  function WanderingFishGroup({
    playerLevel = 1,
    activeElements = [],
    reincarnationCount = 0,
    inBattle = false,
    resonancePulseKey = 0
  }) {
    const e = import_react3.default.createElement;

    const fishCount = playerLevel < 10 ? 1 : Math.floor(playerLevel / 10) + 1;
    const clampedRebirth = Math.max(0, Math.min(24, Number(reincarnationCount) || 0));
    const rebirthSpeedBonus = 1 + clampedRebirth * 0.025;
    const baseSpeed = (28 + Math.min(20, playerLevel * 0.35)) * rebirthSpeedBonus;

    const primaryColor =
      FISH_ELEMENT_COLORS[activeElements && activeElements[0]] || FISH_ELEMENT_COLORS.default;
    const secondaryColor =
      FISH_ELEMENT_COLORS[activeElements && activeElements[1]] || primaryColor;

    const fishStatesRef = (0, import_react3.useRef)([]);
    const gRefs = (0, import_react3.useRef)([]);
    const pulseTimerRef = (0, import_react3.useRef)(0);
    const inBattleRef = (0, import_react3.useRef)(Boolean(inBattle));
    const rebirthRef = (0, import_react3.useRef)(clampedRebirth);

    inBattleRef.current = Boolean(inBattle);
    rebirthRef.current = clampedRebirth;

    (0, import_react3.useEffect)(() => {
      const nextStates = new Array(fishCount);
      for (let i = 0; i < fishCount; i++) {
        nextStates[i] = createLinkedFishState(i, baseSpeed);
      }
      fishStatesRef.current = nextStates;
      gRefs.current.length = fishCount;
    }, [fishCount, baseSpeed]);

    (0, import_react3.useEffect)(() => {
      if (resonancePulseKey > 0) {
        pulseTimerRef.current = 1.1;
      }
    }, [resonancePulseKey]);

    (0, import_react3.useEffect)(() => {
      let rafId = 0;
      let lastTime = performance.now();

      const stepFrame = (now) => {
        const rawDt = (now - lastTime) * 0.001;
        lastTime = now;
        const dt = rawDt > 0.05 ? 0.05 : rawDt;

        const states = fishStatesRef.current;
        const nodes = gRefs.current;
        const isFighting = inBattleRef.current;
        const rebirth = rebirthRef.current;

        if (pulseTimerRef.current > 0) {
          pulseTimerRef.current = Math.max(0, pulseTimerRef.current - dt);
        }
        const pulseRatio = pulseTimerRef.current > 0 ? pulseTimerRef.current / 1.1 : 0;

        const battleSpeedMult = isFighting ? 1.38 : 1.0;
        const pulseSpeedMult = 1 + pulseRatio * 0.65;
        const targetRadius = isFighting ? FISH_SOFT_RADIUS * 0.85 : FISH_SOFT_RADIUS;

        for (let i = 0; i < states.length; i++) {
          const fish = states[i];
          let heading = fish.heading;
          const currentSpeed = fish.baseSpeed * battleSpeedMult * pulseSpeedMult;

          if (Math.random() < (isFighting ? 2.6 : 1.8) * dt) {
            heading += (Math.random() - 0.5) * 0.65;
          }

          if (pulseRatio > 0) {
            const toCenter = Math.atan2(FISH_CENTER - fish.y, FISH_CENTER - fish.x);
            let diff = toCenter - heading;
            while (diff > Math.PI) diff -= TWO_PI;
            while (diff < -Math.PI) diff += TWO_PI;
            heading += diff * Math.min(1, pulseRatio * 4.2 * dt);
          }

          let nextX = fish.x + Math.cos(heading) * currentSpeed * dt;
          let nextY = fish.y + Math.sin(heading) * currentSpeed * dt;

          const dx = nextX - FISH_CENTER;
          const dy = nextY - FISH_CENTER;
          const distSq = dx * dx + dy * dy;

          if (distSq > targetRadius * targetRadius) {
            const dist = Math.sqrt(distSq) || 1;
            const toCenterAngle = Math.atan2(FISH_CENTER - fish.y, FISH_CENTER - fish.x);
            const overflowRatio = Math.min(
              1,
              (dist - targetRadius) / (FISH_MAX_RADIUS - targetRadius || 1)
            );

            let angleDiff = toCenterAngle - heading;
            while (angleDiff > Math.PI) angleDiff -= TWO_PI;
            while (angleDiff < -Math.PI) angleDiff += TWO_PI;
            heading += angleDiff * Math.min(1, (1.6 + overflowRatio * 4.8) * dt);

            nextX = fish.x + Math.cos(heading) * currentSpeed * dt;
            nextY = fish.y + Math.sin(heading) * currentSpeed * dt;

            const finalDx = nextX - FISH_CENTER;
            const finalDy = nextY - FISH_CENTER;
            const finalDistSq = finalDx * finalDx + finalDy * finalDy;
            if (finalDistSq > FISH_MAX_RADIUS * FISH_MAX_RADIUS) {
              const finalDist = Math.sqrt(finalDistSq) || 1;
              const scale = FISH_MAX_RADIUS / finalDist;
              nextX = FISH_CENTER + finalDx * scale;
              nextY = FISH_CENTER + finalDy * scale;
            }
          }

          fish.x = nextX;
          fish.y = nextY;
          fish.heading = heading;
          fish.phase += fish.phaseSpeed * (isFighting ? 1.35 : 1) * dt;
          if (fish.phase > TWO_PI) {
            fish.phase -= TWO_PI;
          }

          const el = nodes[i];
          if (el) {
            const deg = heading * RAD_TO_DEG + 90;
            const baseOpacity = 0.22 + Math.min(0.14, rebirth * 0.008);
            const breathAmp = 0.34 + pulseRatio * 0.24;
            const opacity = Math.min(
              0.98,
              baseOpacity + ((Math.sin(fish.phase) + 1) * 0.5) * breathAmp
            );

            el.setAttribute(
              "transform",
              `translate(${nextX.toFixed(2)},${nextY.toFixed(2)}) rotate(${deg.toFixed(2)})`
            );
            el.style.opacity = opacity.toFixed(3);
          }
        }

        rafId = requestAnimationFrame(stepFrame);
      };

      rafId = requestAnimationFrame(stepFrame);
      return () => {
        if (rafId) cancelAnimationFrame(rafId);
      };
    }, [fishCount]);

    const fishNodes = [];
    for (let i = 0; i < fishCount; i++) {
      const fill = i % 2 === 1 ? secondaryColor : primaryColor;
      fishNodes.push(
        e(
          "g",
          {
            key: i,
            ref: (el) => {
              gRefs.current[i] = el;
            },
            style: { willChange: "transform, opacity" }
          },
          e("path", {
            d: "M 0,-3 C 2,-1 2,1 0,3 C -2,1 -2,-1 0,-3 Z",
            fill
          }),
          e("path", {
            d: "M 0,3 L 1.5,5 L -1.5,5 Z",
            fill,
            opacity: "0.85"
          }),
          e("circle", {
            cx: "0",
            cy: "-2",
            r: "0.5",
            fill: "#020617"
          })
        )
      );
    }

    return e(
      "div",
      {
        className: "absolute inset-0 pointer-events-none z-30 overflow-hidden rounded-full",
        "aria-hidden": "true"
      },
      e(
        "svg",
        {
          className: "w-full h-full",
          viewBox: "0 0 226 226",
          fill: "none"
        },
        fishNodes
      )
    );
  }

  function App() {
    const e = import_react3.default.createElement;
    const [accounts, setAccounts] = (0, import_react3.useState)([]);
    const [currentAccountId, setCurrentAccountId] = (0, import_react3.useState)("");
    const [dbLoaded, setDbLoaded] = (0, import_react3.useState)(false);
    const [isGameStarted, setIsGameStarted] = (0, import_react3.useState)(false);
    const [activeTab, setActiveTab] = (0, import_react3.useState)("explore");
    const [currentMapIndex, setCurrentMapIndex] = (0, import_react3.useState)(0);
    const [isMapListOpen, setIsMapListOpen] = (0, import_react3.useState)(true);
    const [isMutedState, setIsMutedState] = (0, import_react3.useState)(false);
    
    const [selectedMapForDialog, setSelectedMapForDialog] = (0, import_react3.useState)(null);
    const [showNewbieCenterModal, setShowNewbieCenterModal] = (0, import_react3.useState)(false);
    const [selectedSkillForDialog, setSelectedSkillForDialog] = (0, import_react3.useState)(null);
    const [bookPage, setBookPage] = (0, import_react3.useState)("notes");
    const [skillSearchQuery, setSkillSearchQuery] = (0, import_react3.useState)("");
    const [skillFilterType, setSkillFilterType] = (0, import_react3.useState)("all");

    (0, import_react3.useEffect)(() => {
      if (selectedSkillForDialog) {
        setBookPage("notes");
      }
    }, [selectedSkillForDialog]);

    const [inBattle, setInBattle] = (0, import_react3.useState)(false);
    const [currentMonster, setCurrentMonster] = (0, import_react3.useState)(null);
    const [monsterHp, setMonsterHp] = (0, import_react3.useState)(0);
    const [battleLogs, setBattleLogs] = (0, import_react3.useState)([]);

    // 輪迴系統與小主靈 29 秒場域威壓狀態
    const [showReincarnationModal, setShowReincarnationModal] = (0, import_react3.useState)(false);
    const [spiritCooldown, setSpiritCooldown] = (0, import_react3.useState)(29);
    const [spiritPulseActive, setSpiritPulseActive] = (0, import_react3.useState)(false);
    const [fishResonancePulseKey, setFishResonancePulseKey] = (0, import_react3.useState)(0);

    const [dpsStats, setDpsStats] = (0, import_react3.useState)({ totalDmg: 0, startTime: 0, dps: 0, strikes: 0 });

    const AUDIT_WATCH_KEY = "wuxia_audit_watch_v1";
    const [auditView, setAuditView] = (0, import_react3.useState)("stats");
    const [auditWatchInput, setAuditWatchInput] = (0, import_react3.useState)("");
    const [auditData, setAuditData] = (0, import_react3.useState)(() => {
      let savedWatch = ["全新", "福利品", "進階書"];
      try {
        const raw = JSON.parse(localStorage.getItem(AUDIT_WATCH_KEY));
        if (Array.isArray(raw)) savedWatch = raw.filter(x => typeof x === "string");
      } catch (err) {}
      const watchCnt = {};
      savedWatch.forEach(w => { watchCnt[w] = 0; });
      return {
        startTime: Date.now(),
        exp: 0,
        coins: 0,
        kills: 0,
        equipDrops: 0,
        totalSessionDmg: 0,
        watch: savedWatch,
        watchCnt
      };
    });
    const [auditNow, setAuditNow] = (0, import_react3.useState)(Date.now());

    (0, import_react3.useEffect)(() => {
      const t = setInterval(() => setAuditNow(Date.now()), 1000);
      return () => clearInterval(t);
    }, []);

    const resetAuditStats = () => {
      AudioManager.btnClick();
      setAuditData(prev => {
        const nextCnt = {};
        prev.watch.forEach(w => { nextCnt[w] = 0; });
        return {
          ...prev,
          startTime: Date.now(),
          exp: 0,
          coins: 0,
          kills: 0,
          equipDrops: 0,
          totalSessionDmg: 0,
          watchCnt: nextCnt
        };
      });
      setDpsStats({ totalDmg: 0, startTime: inBattle ? Date.now() : 0, dps: 0, strikes: 0 });
      addLog("📊 已重置本圖效率統計與掉落追蹤計數。", "info");
    };

    const addAuditWatchTarget = () => {
      AudioManager.btnClick();
      const target = auditWatchInput.trim();
      if (!target) return;
      setAuditData(prev => {
        if (prev.watch.includes(target)) return prev;
        const nextWatch = [...prev.watch, target];
        try { localStorage.setItem(AUDIT_WATCH_KEY, JSON.stringify(nextWatch)); } catch (e) {}
        return {
          ...prev,
          watch: nextWatch,
          watchCnt: { ...prev.watchCnt, [target]: 0 }
        };
      });
      setAuditWatchInput("");
    };

    const removeAuditWatchTarget = (targetName) => {
      AudioManager.btnClick();
      setAuditData(prev => {
        const nextWatch = prev.watch.filter(w => w !== targetName);
        const nextCnt = { ...prev.watchCnt };
        delete nextCnt[targetName];
        try { localStorage.setItem(AUDIT_WATCH_KEY, JSON.stringify(nextWatch)); } catch (e) {}
        return { ...prev, watch: nextWatch, watchCnt: nextCnt };
      });
    };

    const [saveNotify, setSaveNotify] = (0, import_react3.useState)(false);
    const [showBackupModal, setShowBackupModal] = (0, import_react3.useState)(false);
    const [showAccountModal, setShowAccountModal] = (0, import_react3.useState)(false);
    const [showEditNameModal, setShowEditNameModal] = (0, import_react3.useState)(false);
    const [showStatHelpModal, setShowStatHelpModal] = (0, import_react3.useState)(false);
    
    const [showBailiSimulatorModal, setShowBailiSimulatorModal] = (0, import_react3.useState)(false);
    const [simPillarPre1, setSimPillarPre1] = (0, import_react3.useState)({ gan: "甲", zhi: "子" });
    const [simPillarPre2, setSimPillarPre2] = (0, import_react3.useState)({ gan: "丙", zhi: "寅" });
    const [simPillarPost1, setSimPillarPost1] = (0, import_react3.useState)({ gan: "庚", zhi: "申" });
    const [simPillarPost2, setSimPillarPost2] = (0, import_react3.useState)({ gan: "壬", zhi: "辰" });
    const [simResult, setSimResult] = (0, import_react3.useState)(null);

    const [exportedCode, setExportedCode] = (0, import_react3.useState)("");
    const [importJsonText, setImportJsonText] = (0, import_react3.useState)("");
    const [inputName, setInputName] = (0, import_react3.useState)("");
    const [inputTitle, setInputTitle] = (0, import_react3.useState)(TITLE_LIST[0]);
    const [currentSkillTextIdx, setCurrentSkillTextIdx] = (0, import_react3.useState)(0);
    
    const [isDiscordWidgetOpen, setIsDiscordWidgetOpen] = (0, import_react3.useState)(false);
    const [isDropsPanelOpen, setIsDropsPanelOpen] = (0, import_react3.useState)(false);

    const [dropsState, setDropsState] = (0, import_react3.useState)(() => ({
      autoStart: window.DropsConfig.settings.autoStart,
      enableShadows: window.DropsConfig.settings.enableShadows,
      particleDensity: window.DropsConfig.settings.particleDensity,
      speedMultiplier: window.DropsConfig.dropBehaviors.speedMultiplier,
      gravity: window.DropsConfig.dropBehaviors.gravity,
      bounceFactor: window.DropsConfig.dropBehaviors.bounceFactor,
      windEffect: window.DropsConfig.dropBehaviors.windEffect
    }));

    const updateDropsParam = (category, key, value) => {
      if (category === "settings") {
        window.DropsConfig.settings[key] = value;
      } else if (category === "dropBehaviors") {
        window.DropsConfig.dropBehaviors[key] = value;
      }
      setDropsState((prev) => ({ ...prev, [key]: value }));
    };

    const [inventorySearchQuery, setInventorySearchQuery] = (0, import_react3.useState)("");
    const [inventoryFilterType, setInventoryFilterType] = (0, import_react3.useState)("all");

    const logContainerRef = (0, import_react3.useRef)(null);
    const dialogCloseBtnRef = (0, import_react3.useRef)(null);

    (0, import_react3.useEffect)(() => {
      if (!inBattle || dpsStats.startTime === 0) return;
      const timer = setInterval(() => {
        const elapsedSec = Math.max(0.5, (Date.now() - dpsStats.startTime) / 1000);
        setDpsStats(prev => ({
          ...prev,
          dps: Math.round(prev.totalDmg / elapsedSec)
        }));
      }, 500);
      return () => clearInterval(timer);
    }, [inBattle, dpsStats.startTime]);

    (0, import_react3.useEffect)(() => {
      const handleKeyDown = (event) => {
        if (event.key === "Escape") {
          if (selectedMapForDialog) setSelectedMapForDialog(null);
          if (selectedSkillForDialog) setSelectedSkillForDialog(null);
          if (showAccountModal && isGameStarted) setShowAccountModal(false);
          if (showEditNameModal) setShowEditNameModal(false);
          if (showStatHelpModal) setShowStatHelpModal(false);
          if (showBackupModal) setShowBackupModal(false);
          if (showBailiSimulatorModal) setShowBailiSimulatorModal(false);
          if (showReincarnationModal) setShowReincarnationModal(false);
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selectedMapForDialog, selectedSkillForDialog, showAccountModal, isGameStarted, showEditNameModal, showStatHelpModal, showBackupModal, showBailiSimulatorModal, showReincarnationModal]);

    (0, import_react3.useEffect)(() => {
      if (selectedMapForDialog && dialogCloseBtnRef.current) {
        dialogCloseBtnRef.current.focus();
      }
    }, [selectedMapForDialog]);

    (0, import_react3.useEffect)(() => {
      const textTimer = setInterval(() => {
        setCurrentSkillTextIdx((prev) => (prev + 1) % WUXIA_SKILL_TEXTS.length);
      }, 2800);
      return () => clearInterval(textTimer);
    }, []);

    (0, import_react3.useEffect)(() => {
      const initSaveManager = () => __async(this, null, function* () {
        try {
          const hasData = yield SaveManager.hasSaveData();
          if (hasData) {
const data = yield SaveManager.loadSaves();
if (data && data.accounts && data.accounts.length > 0) {
  const sanitizedAccounts = data.accounts.map((acc) => __spreadProps(__spreadValues({}, acc), {
    unlockedMaps: acc.unlockedMaps || ["map_1", "map_2"],
    completedTrials: acc.completedTrials || [],
    reincarnation: acc.reincarnation || { isReincarnated: false, count: 0, hasLittleSpirit: false, clearedSamsaraMap: false },
    classCodex: acc.classCodex || {
      equippedSlots: [{ pathId: 2, tier: 0 }, { pathId: 1, tier: 0 }],
      activeSlotIndex: 0,
      activeJob: { pathId: 2, tier: 0 },
      equippedGender: "male"
    },
    skills: SKILLS_DATABASE.map((baseSk) => {
      const found = (acc.skills || []).filter ? (acc.skills || []).find((s) => s.id === baseSk.id) : null;
      return found ? __spreadProps(__spreadValues({}, baseSk), { learned: found.learned }) : baseSk;
    })
  }));
  setAccounts(sanitizedAccounts);
  const validId = sanitizedAccounts.some((a) => a.id === data.activeId) ? data.activeId : sanitizedAccounts[0].id;
  setCurrentAccountId(validId);
}
          } else {
const defaultAcc = createInitialAccount("無名凡人", "凡人一枚");
setAccounts([defaultAcc]);
setCurrentAccountId(defaultAcc.id);
yield SaveManager.saveSaves([defaultAcc], defaultAcc.id);
          }
        } catch (err) {
          console.error("SaveManager 初始化失敗:", err);
        } finally {
          setDbLoaded(true);
          setIsGameStarted(false);
        }
      });
      initSaveManager();
    }, []);

    const currentAccount = accounts.find((a) => a.id === currentAccountId) || accounts[0] || createInitialAccount();
    const [efficiencyBasis, setEfficiencyBasis] = (0, import_react3.useState)("active");

    (0, import_react3.useEffect)(() => {
      if (!dbLoaded || !currentAccount?.id) return;
      const today = getLocalDateKey();
      const existing = Array.isArray(currentAccount.activeDays) ? currentAccount.activeDays : [];
      const hasDailyToday = !!(currentAccount.dailyActivity && currentAccount.dailyActivity[today]);
      if (!existing.includes(today) || !hasDailyToday) {
        setAccounts((prev) => prev.map((acc) => {
          if (acc.id !== currentAccount.id) return acc;
          const prevDays = Array.isArray(acc.activeDays) && acc.activeDays.length > 0
? acc.activeDays
: [getLocalDateKey(acc.createdAt || Date.now())];
          const prevDaily = acc.dailyActivity || {};
          return __spreadProps(__spreadValues({}, acc), {
activeDays: Array.from(new Set([...prevDays, today])).sort(),
dailyActivity: {
  ...prevDaily,
  [today]: prevDaily[today] || { kills: 0, coins: 0, exp: 0, logins: 1 }
}
          });
        }));
      }
    }, [dbLoaded, currentAccount?.id]);

    const STREAK_MILESTONES = [
      { days: 1, title: "初入仙途・首日簽到", coins: 150, stones: 1, desc: "靈氣 +150、進階書 x1" },
      { days: 3, title: "三日築基・持之以恆", coins: 500, stones: 3, desc: "靈氣 +500、進階書 x3" },
      { days: 7, title: "七星連珠・週期圓滿", coins: 1500, stones: 6, desc: "靈氣 +1,500、進階書 x6" },
      { days: 14, title: "半月凝丹・道心穩固", coins: 4000, stones: 12, desc: "靈氣 +4,000、進階書 x12" },
      { days: 30, title: "月圓合道・不滅金身", coins: 12000, stones: 25, desc: "靈氣 +12,000、進階書 x25" }
    ];

    const getPlayDaysStats = (acc = currentAccount) => {
      const created = acc?.createdAt || Date.now();
      const totalDays = Math.max(1, Math.floor((Date.now() - created) / (1000 * 60 * 60 * 24)) + 1);
      const rawDays = Array.isArray(acc?.activeDays) && acc.activeDays.length > 0
        ? acc.activeDays
        : [getLocalDateKey(created)];
      const uniqueDays = Array.from(new Set([...rawDays, getLocalDateKey()])).sort();
      const activeDaysCount = Math.min(totalDays, Math.max(1, uniqueDays.length));
      const activeRate = Math.min(100, Math.round((activeDaysCount / totalDays) * 100));

      // 計算目前連續登入天數 (currentStreak) 與歷史最長連續天數 (maxStreak)
      const daySet = new Set(uniqueDays);
      let currentStreak = 0;
      const cursor = new Date();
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

      return { totalDays, activeDaysCount, activeRate, uniqueDays, currentStreak, maxStreak };
    };

    const claimStreakReward = (milestone) => {
      AudioManager.btnClick();
      const { currentStreak } = getPlayDaysStats(currentAccount);
      const claimed = currentAccount.claimedStreakMilestones || [];
      if (claimed.includes(milestone.days)) {
        addLog(`你已領取過【${milestone.title}】連續登入獎勵！`, "info");
        return;
      }
      if (currentStreak < milestone.days) {
        addLog(`目前連續登入 ${currentStreak} 天，尚未達成 ${milestone.days} 天門檻！`, "danger");
        return;
      }
      const today = getLocalDateKey();
      updateCurrentAccount((acc) => {
        const prevDaily = acc.dailyActivity || {};
        const todayAct = prevDaily[today] || { kills: 0, coins: 0, exp: 0, logins: 1 };
        return __spreadProps(__spreadValues({}, acc), {
          claimedStreakMilestones: [...(acc.claimedStreakMilestones || []), milestone.days],
          totalCoinsEarned: (acc.totalCoinsEarned || acc.player.coins || 0) + milestone.coins,
          dailyActivity: {
...prevDaily,
[today]: { ...todayAct, coins: (todayAct.coins || 0) + milestone.coins }
          },
          player: __spreadProps(__spreadValues({}, acc.player), {
coins: acc.player.coins + milestone.coins,
enhanceStones: acc.player.enhanceStones + milestone.stones
          })
        });
      });
      AudioManager.levelUpSound();
      addLog(`🎁 領取連續登入 ${milestone.days} 日獎勵【${milestone.title}】：${milestone.desc}！`, "legend");
    };

    const updateCurrentAccount = (updater) => {
      setAccounts((prev) => prev.map((acc) => {
        if (acc.id === currentAccountId) {
          return typeof updater === "function" ? updater(acc) : __spreadValues(__spreadValues({}, acc), updater);
        }
        return acc;
      }));
    };

    const player = currentAccount.player;
    const equipment = currentAccount.equipment;
    const inventory = currentAccount.inventory;
    const skills = currentAccount.skills;
    const equippedCards = currentAccount.equippedCards;
    const [codexBonus, setCodexBonus] = (0, import_react3.useState)(() => window.ClassCodexBonus || {
      equipped: true,
      gender: "male",
      pathId: 2,
      tier: 0,
      exactString: "新手✦射手↔便利店員",
      seriesName: "星軌遊俠·便利行者系",
      combatPower: 1280,
      atkMultiplier: 1.0,
      hpMultiplier: 1.0,
      mpMultiplier: 1.0,
      critBonus: 0,
      dropBonus: 0
    });

    (0, import_react3.useEffect)(() => {
      const handleCodexUpdate = (ev) => {
        if (ev && ev.detail) {
          setCodexBonus({ ...ev.detail });
          if (typeof SaveManager !== "undefined" && SaveManager.loadSaves) {
            SaveManager.loadSaves().then((latest) => {
              if (latest && Array.isArray(latest.accounts)) {
                setAccounts((prev) => prev.map((acc) => {
                  const matched = latest.accounts.find((a) => a.id === acc.id);
                  return matched && matched.classCodex
                    ? __spreadProps(__spreadValues({}, acc), { classCodex: matched.classCodex })
                    : acc;
                }));
              }
            }).catch(() => {});
          }
        }
      };
      window.addEventListener("classCodexUpdated", handleCodexUpdate);
      return () => window.removeEventListener("classCodexUpdated", handleCodexUpdate);
    }, []);

    (0, import_react3.useEffect)(() => {
      if (!dbLoaded || !currentAccountId) return;
      if (typeof window.loadCodexFromSave === "function") {
        window.loadCodexFromSave();
      }
    }, [dbLoaded, currentAccountId]);
    const unlockedMaps = currentAccount.unlockedMaps || ["map_1", "map_2"];
    const completedTrials = currentAccount.completedTrials || [];
    const reincarnation = currentAccount.reincarnation || { isReincarnated: false, count: 0, hasLittleSpirit: false, clearedSamsaraMap: false };

    const setPlayer = (val) => updateCurrentAccount((acc) => __spreadProps(__spreadValues({}, acc), { player: typeof val === "function" ? val(acc.player) : val }));
    const setEquipment = (val) => updateCurrentAccount((acc) => __spreadProps(__spreadValues({}, acc), { equipment: typeof val === "function" ? val(acc.equipment) : val }));
    const setInventory = (val) => updateCurrentAccount((acc) => __spreadProps(__spreadValues({}, acc), { inventory: typeof val === "function" ? val(acc.inventory) : val }));
    const setSkills = (val) => updateCurrentAccount((acc) => __spreadProps(__spreadValues({}, acc), { skills: typeof val === "function" ? val(acc.skills) : val }));
    const setEquippedCards = (val) => updateCurrentAccount((acc) => __spreadProps(__spreadValues({}, acc), { equippedCards: typeof val === "function" ? val(acc.equippedCards) : val }));
    const setUnlockedMaps = (val) => updateCurrentAccount((acc) => __spreadProps(__spreadValues({}, acc), { unlockedMaps: typeof val === "function" ? val(acc.unlockedMaps) : val }));
    const setCompletedTrials = (val) => updateCurrentAccount((acc) => __spreadProps(__spreadValues({}, acc), { completedTrials: typeof val === "function" ? val(acc.completedTrials) : val }));

    const addLog = (text, type = "info") => {
      const safeText = String(text);
      setBattleLogs((prev) => [{ id: Date.now() + Math.random(), text: safeText, type }, ...prev.slice(0, 79)]);
    };

    (0, import_react3.useEffect)(() => {
      if (logContainerRef.current) logContainerRef.current.scrollTop = 0;
    }, [battleLogs]);

    const clearLogs = () => { AudioManager.btnClick(); setBattleLogs([]); };

    const calculateStats = () => {
      let eqAtk = 0;
      let eqDef = 0;
      let weaponDice = 12;
      Object.values(equipment).forEach((item) => {
        if (item) {
          eqAtk += (item.atk || 0) + (item.enhance || 0) * 3;
          eqDef += (item.def || 0) + (item.enhance || 0) * 2;
          if (item.slot === "weapon") {
weaponDice = 12 + (RARITY_MAP[item.rarity]?.val || 1) * 4 + (item.enhance || 0) * 2;
          }
        }
      });

      let passiveAtkMul = 0, passiveDefMul = 0, passiveHpMul = 0, passiveMpBonus = 0, passiveDodge = 0, passiveCritDmg = 0, hitBonus = 0;
      skills.filter((s) => s.learned).forEach((s) => {
        if (s.id === "sk_4") { passiveAtkMul += 0.2; passiveMpBonus += 100; }
        if (s.id === "sk_5") { passiveHpMul += 0.3; passiveDefMul += 0.3; passiveMpBonus += 200; }
        if (s.id === "sk_6") { passiveDodge += 0.15; hitBonus += 8; }
        if (s.id === "sk_8") { passiveHpMul += 0.25; passiveDefMul += 0.15; }
        if (s.id === "sk_9") { passiveAtkMul += 0.25; passiveDefMul += 0.25; passiveCritDmg += 0.35; }
        if (s.id === "sk_11") { passiveDefMul += 0.4; hitBonus += 12; }
      });

      let cardAtkMul = 0, cardDefMul = 0, cardHpMul = 0, cardMpAdd = 0, cardCritBonus = 0, cardCritDmgBonus = 0, comboChance = 0.08;
      const activeElements = [];
      equippedCards.slice(0, 2).forEach((cId) => {
        const c = CARDS_DATABASE.find((x) => x.id === cId);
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

      const isCodexEquipped = !!(codexBonus && codexBonus.equipped);
      const cxAtkMul = isCodexEquipped ? (Number(codexBonus.atkMultiplier) || 1) : 1;
      const cxHpMul = isCodexEquipped ? (Number(codexBonus.hpMultiplier) || 1) : 1;
      const cxMpMul = isCodexEquipped ? (Number(codexBonus.mpMultiplier) || 1) : 1;
      const cxCraftStat = isCodexEquipped ? (Number(codexBonus.stats?.craft) || 0) : 0;
      const cxTierVal = isCodexEquipped ? (Number(codexBonus.tier) || 0) : 0;
      const cxDefMul = isCodexEquipped ? (1 + cxCraftStat * 0.002 + cxTierVal * 0.05) : 1;
      const cxCritBonus = isCodexEquipped ? ((Number(codexBonus.critBonus) || 0) / 100) : 0;
      const cxDropBonus = isCodexEquipped ? (Number(codexBonus.dropBonus) || 0) : 0;

      const finalAtk = Math.floor((player.baseAtk + eqAtk) * (1 + passiveAtkMul + cardAtkMul) * cxAtkMul);
      const finalDef = Math.floor((player.baseDef + eqDef) * (1 + passiveDefMul + cardDefMul) * cxDefMul);
      const finalMaxHp = Math.floor(player.maxHp * (1 + passiveHpMul + cardHpMul) * cxHpMul);
      const finalMaxMp = Math.floor((player.maxMp + passiveMpBonus + cardMpAdd) * cxMpMul);
      const finalCrit = Math.min(0.95, player.critChance + cardCritBonus + cxCritBonus);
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
        activeElements,
        cxDropBonus,
        codexCombatPower: isCodexEquipped ? (Number(codexBonus.combatPower) || 0) : 0
      };
    };

    const stats = calculateStats();

    const triggerSaveNotification = () => {
      setSaveNotify(true);
      setTimeout(() => setSaveNotify(false), 1500);
    };

    (0, import_react3.useEffect)(() => {
      if (!dbLoaded || accounts.length === 0 || !isGameStarted) return;
      const timer = setInterval(() => {
        SaveManager.saveSaves(accounts, currentAccountId);
        triggerSaveNotification();
      }, 5000);

      const handleBeforeUnload = () => SaveManager.saveSaves(accounts, currentAccountId);
      window.addEventListener("beforeunload", handleBeforeUnload);
      return () => { clearInterval(timer); window.removeEventListener("beforeunload", handleBeforeUnload); };
    }, [accounts, currentAccountId, dbLoaded, isGameStarted]);

    const handleManualSave = () => __async(this, null, function* () {
      AudioManager.btnClick();
      yield SaveManager.saveSaves(accounts, currentAccountId);
      triggerSaveNotification();
      addLog("已手動將最新資料儲存至 IndexedDB！", "success");
    });

    const getItemCountInInventory = (itemId, itemName) => {
      return inventory.reduce((sum, item) => {
        if ((itemId && item.id === itemId) || (itemName && item.name === itemName)) {
          return sum + (item.count || 1);
        }
        return sum;
      }, 0);
    };

    const consumeInventoryItems = (reqs) => {
      let nextInv = inventory.map((i) => ({ ...i }));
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

    const rollQuestAndMaterialDrops = (monster, mapId) => {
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

    const addMaterialsToInventory = (prevInv, droppedMaterials) => {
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

    const claimTrialQuest = (trial) => {
      AudioManager.btnClick();
      if (player.level < trial.lv) {
        addLog(`境界未達 Lv.${trial.lv}，尚無法通過【${trial.title}】！`, "danger");
        return;
      }
      if (completedTrials.includes(trial.key)) {
        addLog(`你已完成【${trial.title}】！`, "info");
        return;
      }
      const nextInv = consumeInventoryItems(trial.reqs);
      if (!nextInv) {
        addLog(`【${trial.npc}】試煉信物不足，請收集齊全後再來！`, "danger");
        return;
      }
      setInventory(() => {
        const added = trial.rewards.map((rw) => ({
          ...rw,
          id: `${rw.id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          count: 1
        }));
        return [...nextInv, ...added];
      });
      setCompletedTrials((prev) => [...prev, trial.key]);
      AudioManager.levelUpSound();
      addLog(`✦ 通過【${trial.title}】！${trial.npc} 贈與：${trial.rewards.map((r) => r.name).join("、")}！`, "legend");
    };

    const exchangeNpcOption = (npcKey, optionItem) => {
      AudioManager.btnClick();
      const cfg = NPC_EXCHANGE_DB[npcKey];
      if (!cfg) return;
      const reqs = cfg.costId
        ? [{ id: cfg.costId, name: cfg.costName, need: 1 }]
        : cfg.reqs;
      const nextInv = consumeInventoryItems(reqs);
      if (!nextInv) {
        addLog(`【${cfg.npc}】兌換材料不足！`, "danger");
        return;
      }
      const rewardObj = {
        ...optionItem,
        id: `${optionItem.id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        type: "equip",
        enhance: 0,
        count: 1
      };
      setInventory([...nextInv, rewardObj]);
      AudioManager.levelUpSound();
      addLog(`✦ 與【${cfg.npc}】兌換成功，獲得【${rewardObj.name}】！`, "legend");
    };

    const runBailiSimulation = () => {
      AudioManager.btnClick();
      const selectedGans = [simPillarPre1.gan, simPillarPre2.gan, simPillarPost1.gan, simPillarPost2.gan];
      const ganCounts = {};
      selectedGans.forEach(g => { ganCounts[g] = (ganCounts[g] || 0) + 1; });

      const uniqueGans = Array.from(new Set(selectedGans));
      const reports = uniqueGans.map(gan => {
        const info = TIANGAN_HUMAN_BODY[gan];
        const cnt = ganCounts[gan];
        let statusText = cnt === 1 ? `【平和運轉】${info.normal}` : `【氣場過亢】${info.excess}`;
        let statusType = cnt === 1 ? "normal" : "excess";
        return { gan, count: cnt, info, statusText, statusType };
      });

      const missingGans = TIANGAN_LIST.filter(g => !selectedGans.includes(g)).slice(0, 3);
      const missingReports = missingGans.map(gan => ({
        gan,
        info: TIANGAN_HUMAN_BODY[gan],
        statusText: `【氣機不足】${TIANGAN_HUMAN_BODY[gan].defic}`
      }));

      setSimResult({
        reports,
        missingReports,
        summary: `前運【${simPillarPre1.gan}${simPillarPre1.zhi} / ${simPillarPre2.gan}${simPillarPre2.zhi}】 與 後運【${simPillarPost1.gan}${simPillarPost1.zhi} / ${simPillarPost2.gan}${simPillarPost2.zhi}】四柱交感運轉。`
      });
      addLog(`百里三卷八字九星模擬器測算完成：已分析前後運四柱天干在角色三力環境運行狀態！`, "legend");
    };

    const isMapMutexLocked = (map) => {
      if (map.mutexMapId && unlockedMaps.includes(map.mutexMapId)) return true;
      if (map.id === "map_5") {
        const sanQingMap = MAPS_DATABASE.find(m => m.id === "map_4");
        if (sanQingMap && sanQingMap.mutexMapId && unlockedMaps.includes(sanQingMap.mutexMapId)) return true;
      }
      return false;
    };

    const isMapPrereqMissing = (map) => {
      return map.id === "map_5" && !isMapMutexLocked(map) && !unlockedMaps.includes("map_4");
    };

    const selectMapAndPlay = (targetMap) => {
      AudioManager.btnClick();
      if (isMapMutexLocked(targetMap)) {
        if (targetMap.id === "map_5" || targetMap.id === "map_4") {
          addLog(`宗門永久封印：因已選擇【五蘊仙田】，【三清洞府】與【輪迴境考】皆已永久封印，無法進入！`, "danger");
        } else {
          addLog(`宗門永久封印：因已選擇【三清洞府】，【${targetMap.name}】已永久封印，無法進入！`, "danger");
        }
        return;
      }
      if (isMapPrereqMissing(targetMap)) {
        addLog(`道途未啟：須先解鎖並踏入【三清洞府】，方可開啟【輪迴境考】！`, "danger");
        return;
      }
      if (player.level < targetMap.reqLevel) {
        addLog(`等級不足！需到達 Lv.${targetMap.reqLevel} 方可進入此地圖。`, "danger");
        return;
      }
      if (!unlockedMaps.includes(targetMap.id)) setUnlockedMaps((prev) => [...prev, targetMap.id]);
      const idx = MAPS_DATABASE.findIndex(m => m.id === targetMap.id);
      if (idx !== -1) {
        if (idx !== currentMapIndex) {
          setAuditData(prev => {
const nextCnt = {};
prev.watch.forEach(w => { nextCnt[w] = 0; });
return { ...prev, startTime: Date.now(), exp: 0, coins: 0, kills: 0, equipDrops: 0, watchCnt: nextCnt };
          });
        }
        setCurrentMapIndex(idx);
        WuxiaVFX.cleanupAll();
        setInBattle(false);
        addLog(`成功踏入【${targetMap.name}】開始歷練修行。`, "success");
      }
    };

    const startBattle = () => {
      AudioManager.btnClick();
      const map = MAPS_DATABASE[currentMapIndex];
      if (player.level < map.reqLevel) {
        addLog(`等級不足！需到達 Lv.${map.reqLevel} 方可進入此地圖。`, "danger");
        return;
      }
      if (isMapMutexLocked(map)) {
        addLog(`宗門禁忌：此地已永久互斥封鎖！`, "danger");
        return;
      }
      const rawMonster = map.monsters[Math.floor(Math.random() * map.monsters.length)];
      const randomMonster = doMobTransform
        ? rawMonster
        : __spreadProps(__spreadValues({}, rawMonster), {
name: rawMonster.name.replace(/・初現$/, ""),
transformTo: null,
transformHpPct: null,
transformLogText: null
          });
      setCurrentMonster(__spreadProps(__spreadValues({}, randomMonster), { maxHp: randomMonster.hp, reqLevel: map.reqLevel }));
      setMonsterHp(randomMonster.hp);
      setInBattle(true);
      setDpsStats({ totalDmg: 0, startTime: Date.now(), dps: 0, strikes: 0 });
      addLog(`於【${map.name}】遭遇了《${randomMonster.name}》[屬性:${randomMonster.element || '無'}]！`, randomMonster.isBoss ? "danger" : "info");
    };

    const playerAttack = (usedSkill = null) => {
      if (!inBattle || !currentMonster) return;
      AudioManager.attackSound();
      let dmgPower = 1, skillCost = 0, mpSteal = 0;

      if (usedSkill) {
        if (player.mp < usedSkill.cost) {
          addLog("內力不足，別一直想著出大招！", "danger");
          return;
        }
        skillCost = usedSkill.cost;
        dmgPower = usedSkill.power;
        if (usedSkill.id === "sk_10") mpSteal = 25;
        setPlayer((p) => __spreadProps(__spreadValues({}, p), { mp: Math.min(stats.finalMaxMp, p.mp - skillCost + mpSteal) }));
      }

      const res = CombatCore.computePhysicalStrike({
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

      let totalRoundDmg = 0;
      let strikeCount = 0;

      if (!res.hit) {
        WuxiaVFX.playHitEffect({ dmg: 0, element: isElementSwitchAndColorUnlocked ? stats.activeElement : "none", isMiss: true });
        addLog(usedSkill ? `你施展【${usedSkill.name}】，但招式被《${currentMonster.name}》閃避未命中！` : `你發動吸氣吐氣，但未命中《${currentMonster.name}》！`, "info");
      } else {
        const hitElem = isElementSwitchAndColorUnlocked ? (res.triggeredElement || stats.activeElement) : "none";
        const elemAdvantageLabel = res.elemMult > 1 ? "五行剋制×1.4" : res.elemMult < 1 ? "五行被剋×0.6" : "";
        WuxiaVFX.playHitEffect({
          dmg: res.dmg,
          element: hitElem,
          isCrit: res.crit,
          isHeavy: res.heavy,
          isGraze: !!res.graze,
          label: elemAdvantageLabel
        });
        totalRoundDmg += res.dmg;
        strikeCount++;

        const tags = [];
        if (res.heavy) tags.push("重擊!");
        if (res.crit) tags.push("暴擊!");
        if (res.graze) tags.push("擦傷50%");
        if (res.elemMult > 1) tags.push("五行剋制×1.4");
        if (res.elemMult < 1) tags.push("五行被剋×0.6");
        const tagStr = tags.length > 0 ? ` (${tags.join(" · ")})` : "";

        if (usedSkill) {
          addLog(`你施展【${usedSkill.name}】！造成 ${res.dmg} 點轉化${tagStr}${mpSteal > 0 ? ` 並汲取 ${mpSteal} 點內力` : ""}`, res.crit || res.heavy ? "crit" : "player");
        } else {
          addLog(`你發動恢復吸氣吐氣一次，造成 ${res.dmg} 點轉化${tagStr}`, res.crit || res.heavy ? "crit" : "player");
        }

        if (isComboResonanceUnlocked && Math.random() < stats.comboChance) {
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
const comboElem = isElementSwitchAndColorUnlocked ? (comboRes.triggeredElement || stats.activeElements[1] || stats.activeElement) : "none";
setTimeout(() => {
  WuxiaVFX.playHitEffect({
    dmg: comboRes.dmg,
    element: comboElem,
    isCrit: comboRes.crit,
    isHeavy: comboRes.heavy,
    isGraze: !!comboRes.graze,
    label: "連環雙擊"
  });
}, 140);
addLog(`【雙擊】靈氣連環追擊《${currentMonster.name}》，追加 ${comboRes.dmg} 點轉化！`, "crit");
          }
        }
      }

      const resonanceChance = equippedCards.includes("card_water") ? 0.35 : 0.15;
      if (isComboResonanceUnlocked && Math.random() < resonanceChance) {
        const spCoef = CombatCore.magicDamageCoef(12 + Math.floor(player.level / 5), 0.1, 2);
        const lightDmg = Math.max(5, Math.floor((CombatCore.roll(2, 12) + stats.finalAtk * 0.4) * spCoef));
        totalRoundDmg += lightDmg;
        strikeCount++;
        const mpRecover = Math.max(2, Math.floor(lightDmg / 10));
        setPlayer((p) => __spreadProps(__spreadValues({}, p), { mp: Math.min(stats.finalMaxMp, p.mp + mpRecover) }));
        setTimeout(() => {
          WuxiaVFX.playHitEffect({ dmg: lightDmg, element: "water", isHeavy: true, label: "共鳴光束" });
        }, 220);
        addLog(`【共鳴】天地光束降臨，對《${currentMonster.name}》造成 ${lightDmg} 點無屬性魔法轉化並回復 ${mpRecover} 內力！`, "heal");
        setFishResonancePulseKey((k) => k + 1);
      }

      if (totalRoundDmg > 0) {
        setDpsStats(prev => {
          const nextTotal = prev.totalDmg + totalRoundDmg;
          const elapsed = Math.max(0.5, (Date.now() - prev.startTime) / 1000);
          return {
...prev,
totalDmg: nextTotal,
strikes: prev.strikes + strikeCount,
dps: Math.round(nextTotal / elapsed)
          };
        });
      }

      const newMonsterHp = Math.max(0, monsterHp - totalRoundDmg);

      if (isComboResonanceUnlocked && equippedCards.includes("card_water") && totalRoundDmg > 0) {
        const healAmt = Math.floor(totalRoundDmg * 0.1);
        if (healAmt > 0) setPlayer((p) => __spreadProps(__spreadValues({}, p), { hp: Math.min(stats.finalMaxHp, p.hp + healAmt) }));
      }

      const transformThreshold = currentMonster.transformHpPct || 0.5;
      if (doMobTransform && currentMonster.transformTo && newMonsterHp <= currentMonster.maxHp * transformThreshold) {
        const nextStage = currentMonster.transformTo;
        const nextMonsterObj = __spreadProps(__spreadValues({}, nextStage), {
          maxHp: nextStage.hp,
          reqLevel: currentMonster.reqLevel
        });
        addLog(
          currentMonster.transformLogText
? `⚡ 《${currentMonster.name}》${currentMonster.transformLogText}`
: `⚡ 《${currentMonster.name}》的身軀迸發妖力——變身為《${nextStage.name}》！`,
          "legend"
        );
        setCurrentMonster(nextMonsterObj);
        setMonsterHp(nextStage.hp);
        setFishResonancePulseKey((k) => k + 1);
        setTimeout(() => monsterAttack(nextStage.hp), 450);
        return;
      }

      setMonsterHp(newMonsterHp);
      if (newMonsterHp <= 0) battleWin();
      else setTimeout(() => monsterAttack(newMonsterHp), 400);
    };

    const monsterAttack = (currentMHp) => {
      if (currentMHp <= 0) return;
      if (Math.random() < stats.finalDodge) {
        WuxiaVFX.spawnPlayerStatusPopup({
          title: "✨ 體法輕靈 · 身法迴避",
          mainText: "完美閃避 DODGE",
          tone: "dodge"
        });
        addLog(`《${currentMonster.name}》發動攻擊，你體法敏捷閃避了傷害！`, "heal");
        return;
      }
      AudioManager.attackSound();
      WuxiaVFX.triggerScreenShake(true);
      let finalDmg = Math.max(1, Math.floor(currentMonster.atk - stats.finalDef * 0.5));

      WuxiaVFX.spawnPlayerStatusPopup({
        title: `🩸 遭《${currentMonster.name}》擊中`,
        mainText: `氣血受損 -${finalDmg.toLocaleString()}`,
        tone: "hurt"
      });

      setPlayer((p) => {
        const newHp = Math.max(0, p.hp - finalDmg);
        if (newHp <= 0) battleLose();
        return __spreadProps(__spreadValues({}, p), { hp: newHp });
      });

      addLog(`《${currentMonster.name}》發動攻擊，對你造成 ${finalDmg} 點傷害！`, "enemy");

      if (equippedCards.includes("card_wood")) {
        const woodRegen = Math.floor(stats.finalMaxHp * 0.06);
        setTimeout(() => {
          WuxiaVFX.spawnPlayerStatusPopup({
title: "🌿 木天靈根 · 生機回流",
mainText: `氣血回復 +${woodRegen.toLocaleString()}`,
tone: "heal"
          });
        }, 260);
        setPlayer((p) => __spreadProps(__spreadValues({}, p), { hp: Math.min(stats.finalMaxHp, p.hp + woodRegen) }));
        addLog(`【木天靈根·羈絆】觸發，回復 ${woodRegen} 點生命值！`, "heal");
      }
    };

    const battleWin = () => {
      const ending = CombatCore.getRandomDefeatEnding();
      const activeMap = MAPS_DATABASE[currentMapIndex];
      const isSamsaraFinalClear = activeMap && activeMap.id === "map_5" && (
        currentMonster.name === "前排境界的心魔・真身覺醒" || currentMonster.name === "前排境界的心魔" || currentMonster.isBoss
      );
      addLog(`【成功轉化】擊敗《${currentMonster.name}》！${ending}`, "success");
      const gainedExp = currentMonster.exp;
      const curveCoins = CombatCore.computeMonsterGold(currentMonster.reqLevel || player.level, currentMonster.isBoss);
      const gainedCoins = Math.max(currentMonster.coins, curveCoins);

      const todayKey = getLocalDateKey();
      updateCurrentAccount((acc) => {
        const p = acc.player;
        let newExp = p.exp + gainedExp, newLevel = p.level, newMaxExp = p.maxExp, newBaseAtk = p.baseAtk, newBaseDef = p.baseDef;
        while (newExp >= newMaxExp) {
          newExp -= newMaxExp;
          newLevel += 1;
          newMaxExp = Math.floor(newMaxExp * 1.3);
          newBaseAtk += 5;
          newBaseDef += 2;
          AudioManager.levelUpSound();
          addLog(`✦ 恭喜升級！到達 Lv.${newLevel}，基礎四維屬性已提升！`, "legend");
        }
        const prevDaily = acc.dailyActivity || {};
        const todayAct = prevDaily[todayKey] || { kills: 0, coins: 0, exp: 0, logins: 1 };
        const prevDays = Array.isArray(acc.activeDays) ? acc.activeDays : [];
        return __spreadProps(__spreadValues({}, acc), {
          reincarnation: isSamsaraFinalClear
? __spreadProps(__spreadValues({}, acc.reincarnation || {}), { clearedSamsaraMap: true })
: (acc.reincarnation || { isReincarnated: false, count: 0, hasLittleSpirit: false, clearedSamsaraMap: false }),
          activeDays: Array.from(new Set([...prevDays, todayKey])).sort(),
          totalKills: (acc.totalKills || 0) + 1,
          totalCoinsEarned: (acc.totalCoinsEarned || p.coins || 0) + gainedCoins,
          dailyActivity: {
...prevDaily,
[todayKey]: {
  kills: (todayAct.kills || 0) + 1,
  coins: (todayAct.coins || 0) + gainedCoins,
  exp: (todayAct.exp || 0) + gainedExp,
  logins: Math.max(1, todayAct.logins || 1)
}
          },
          player: __spreadProps(__spreadValues({}, p), {
level: newLevel,
exp: newExp,
maxExp: newMaxExp,
baseAtk: newBaseAtk,
baseDef: newBaseDef,
coins: p.coins + gainedCoins
          })
        });
      });

      addLog(`獲得獎勵：${gainedExp} 經驗值，${gainedCoins} 縷靈氣`, "heal");

      const dropLuckMul = 1 + (stats.cxDropBonus || 0) / 100;
      let droppedItem = null;
      if (Math.random() < Math.min(0.92, 0.45 * dropLuckMul)) {
        droppedItem = generateRandomEquip(currentMonster.isBoss);
        addLog(`戰利品掉落：【${droppedItem.name}】！`, "legend");
      }

      let droppedStone = false;
      const baseStoneRate = currentMonster.isBoss ? 0.35 : 0.12;
      if (Math.random() < Math.min(0.85, baseStoneRate * dropLuckMul)) {
        droppedStone = true;
        setPlayer((p) => __spreadProps(__spreadValues({}, p), { enhanceStones: p.enhanceStones + 1 }));
        addLog(`稀有掉落：【進階書】x1！`, "legend");
      }

      const droppedMaterials = rollQuestAndMaterialDrops(currentMonster, activeMap ? activeMap.id : "map_1");
      if (droppedMaterials.length > 0) {
        const dropSummary = droppedMaterials.map((m) => `${m.name} x${m.count}`).join("、");
        addLog(`✦ 獲得信物／材料：${dropSummary}！`, "legend");
      }

      setInventory((prev) => {
        let next = [...prev];
        if (droppedItem) next.push(droppedItem);
        if (droppedMaterials.length > 0) next = addMaterialsToInventory(next, droppedMaterials);
        return next;
      });

      setAuditData(prev => {
        const nextWatchCnt = { ...prev.watchCnt };
        prev.watch.forEach(target => {
          const tLow = target.toLowerCase();
          if (droppedItem && droppedItem.name.toLowerCase().includes(tLow)) {
nextWatchCnt[target] = (nextWatchCnt[target] || 0) + 1;
          }
          if (droppedStone && "進階書".includes(tLow)) {
nextWatchCnt[target] = (nextWatchCnt[target] || 0) + 1;
          }
          droppedMaterials.forEach((mat) => {
if (mat.name.toLowerCase().includes(tLow) || mat.id.toLowerCase().includes(tLow)) {
  nextWatchCnt[target] = (nextWatchCnt[target] || 0) + (mat.count || 1);
}
          });
        });
        return {
          ...prev,
          exp: prev.exp + gainedExp,
          coins: prev.coins + gainedCoins,
          kills: prev.kills + 1,
          equipDrops: prev.equipDrops + (droppedItem ? 1 : 0),
          totalSessionDmg: (prev.totalSessionDmg || 0) + (dpsStats.totalDmg || 0),
          watchCnt: nextWatchCnt
        };
      });

      setInBattle(false);
      setCurrentMonster(null);
      if (isSamsaraFinalClear) {
        addLog("✦【輪迴境考圓滿】你已斬破前排境界心魔！輪迴之門已為你敞開，可隨時踏入輪迴重塑真身！", "legend");
        setShowReincarnationModal(true);
      }
    };

    const battleLose = () => {
      addLog(`【不幸身亡】你被《${currentMonster.name}》重創倒地，狼狽逃回安全區調息...`, "danger");
      setPlayer((p) => __spreadProps(__spreadValues({}, p), { hp: Math.floor(stats.finalMaxHp * 0.3) }));
      setInBattle(false);
      setCurrentMonster(null);
    };

    const generateRandomEquip = (isBoss = false) => {
      const slots = Object.keys(SLOT_MAP);
      const slot = slots[Math.floor(Math.random() * slots.length)];
      const rarities = ["common", "uncommon", "rare", "epic", "legendary"];
      const rIdx = isBoss ? Math.floor(Math.random() * 3) + 2 : Math.floor(Math.random() * 3);
      const rarity = rarities[rIdx];
      const rarityInfo = RARITY_MAP[rarity];
      const baseVal = rarityInfo.val * 12;

      return {
        id: "eq_" + Date.now() + Math.random(),
        name: `${rarityInfo.name}的${SLOT_MAP[slot]}`,
        type: "equip",
        slot,
        rarity,
        atk: slot === "weapon" || slot === "ring" ? baseVal + 5 : 0,
        def: slot === "armor" || slot === "helmet" || slot === "boots" ? baseVal + 3 : 0,
        enhance: 0
      };
    };

    const equipItem = (item) => {
      AudioManager.btnClick();
      const oldItem = equipment[item.slot];
      setEquipment((prev) => __spreadProps(__spreadValues({}, prev), { [item.slot]: item }));
      setInventory((prev) => prev.filter((i) => i.id !== item.id).concat(oldItem ? [oldItem] : []));
      addLog(`裝備了【${item.name}】`, "info");
    };

    const unequipItem = (slot) => {
      AudioManager.btnClick();
      const item = equipment[slot];
      if (!item) return;
      setEquipment((prev) => __spreadProps(__spreadValues({}, prev), { [slot]: null }));
      setInventory((prev) => [...prev, item]);
      addLog(`卸下了【${item.name}】`, "info");
    };

    const autoEquipBest = () => {
      AudioManager.btnClick();
      let count = 0;
      Object.keys(SLOT_MAP).forEach((slot) => {
        const candidates = inventory.filter((i) => i.type === "equip" && i.slot === slot);
        if (candidates.length === 0) return;
        candidates.sort((a, b) => RARITY_MAP[b.rarity].val + b.atk + b.def - (RARITY_MAP[a.rarity].val + a.atk + a.def));
        const best = candidates[0];
        const current = equipment[slot];
        if (!current || RARITY_MAP[best.rarity].val + best.atk + best.def > RARITY_MAP[current.rarity].val + current.atk + current.def) {
          equipItem(best);
          count++;
        }
      });
      addLog(`一鍵裝備完成，共替換了 ${count} 件最高戰力裝備！`, "success");
    };

    const enhanceItem = (slot) => {
      AudioManager.btnClick();
      const item = equipment[slot];
      if (!item) return;
      const costStone = 1;
      const costCoins = (item.enhance + 1) * 100;
      if (player.enhanceStones < costStone || player.coins < costCoins) {
        addLog(`強化資源不足！需要 ${costStone} 進階書與 ${costCoins} 縷靈氣。`, "danger");
        return;
      }
      setPlayer((p) => __spreadProps(__spreadValues({}, p), { enhanceStones: p.enhanceStones - costStone, coins: p.coins - costCoins }));
      setEquipment((prev) => __spreadProps(__spreadValues({}, prev), { [slot]: __spreadProps(__spreadValues({}, item), { enhance: item.enhance + 1 }) }));
      addLog(`進階成功！【${item.name}】提升至 +${item.enhance + 1}！`, "success");
    };

    const usePotion = (item) => {
      AudioManager.btnClick();
      if (item.hpRestore) {
        setPlayer((p) => __spreadProps(__spreadValues({}, p), { hp: Math.min(stats.finalMaxHp, p.hp + item.hpRestore) }));
        addLog(`使用了【${item.name}】，回復 ${item.hpRestore} 生命！`, "heal");
      }
      if (item.mpRestore) {
        setPlayer((p) => __spreadProps(__spreadValues({}, p), { mp: Math.min(stats.finalMaxMp, p.mp + item.mpRestore) }));
        addLog(`使用了【${item.name}】，回復 ${item.mpRestore} 內力！`, "heal");
      }
      setInventory((prev) => prev.map((i) => i.id === item.id ? __spreadProps(__spreadValues({}, i), { count: i.count - 1 }) : i).filter((i) => i.count > 0));
    };

    const sellItem = (item) => {
      AudioManager.btnClick();
      const price = item.type === "equip" ? RARITY_MAP[item.rarity].val * 50 : 20;
      setPlayer((p) => __spreadProps(__spreadValues({}, p), { coins: p.coins + price }));
      setInventory((prev) => prev.filter((i) => i.id !== item.id));
      addLog(`賣出了【${item.name}】，獲得 ${price} 縷靈氣`, "info");
    };

    const latestBattleRef = (0, import_react3.useRef)({});
    latestBattleRef.current = {
      inBattle,
      currentMonster,
      monsterHp,
      battleWin,
      addLog,
      setMonsterHp,
      setDpsStats
    };

    const littleSpiritCount = reincarnation.hasLittleSpirit ? Math.max(1, reincarnation.count || 1) : 0;
    const spiritTotalFixedDmg = littleSpiritCount * 1000;

    (0, import_react3.useEffect)(() => {
      if (littleSpiritCount <= 0 || !inBattle || !currentMonster) {
        setSpiritCooldown(29);
        setSpiritPulseActive(false);
        return;
      }

      const timer = setInterval(() => {
        setSpiritCooldown((prev) => {
          if (prev <= 1) {
const state = latestBattleRef.current;
if (state.inBattle && state.currentMonster && state.monsterHp > 0) {
  const totalTrueDmg = spiritTotalFixedDmg;
  WuxiaVFX.triggerSpiritDomainVFX(totalTrueDmg, littleSpiritCount);
  setSpiritPulseActive(true);
  setFishResonancePulseKey((k) => k + 1);
  setTimeout(() => setSpiritPulseActive(false), 1150);

  state.setDpsStats((dPrev) => {
    const nextTotal = dPrev.totalDmg + totalTrueDmg;
    const elapsed = Math.max(0.5, (Date.now() - (dPrev.startTime || Date.now())) / 1000);
    return {
      ...dPrev,
      totalDmg: nextTotal,
      strikes: dPrev.strikes + littleSpiritCount,
      dps: Math.round(nextTotal / elapsed)
    };
  });

  const nextHp = Math.max(0, state.monsterHp - totalTrueDmg);
  const spiritDesc = littleSpiritCount > 1
    ? `${littleSpiritCount} 尊伴生小主靈（每尊 1,000 點）共鳴降臨`
    : `伴生小主靈紫金靈壓降臨戰場`;
  state.addLog(`✦【小主靈·場域威壓】${spiritDesc}，對《${state.currentMonster.name}》造成 ${totalTrueDmg.toLocaleString()} 點無視防禦固定真實傷害！`, "legend");
  state.setMonsterHp(nextHp);
  if (nextHp <= 0) {
    setTimeout(() => {
      if (latestBattleRef.current.inBattle) {
        latestBattleRef.current.battleWin();
      }
    }, 120);
  }
}
return 29;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }, [littleSpiritCount, spiritTotalFixedDmg, inBattle, currentMonster?.name]);

    const restAtInn = () => {
      AudioManager.btnClick();
      const { currentStreak } = getPlayDaysStats(currentAccount);
      const restCost = currentStreak >= 3 ? 15 : 30;
      if (player.coins < restCost) {
        addLog(`靈氣不足（需 ${restCost} 縷靈氣），無法在靜室打坐休養！`, "danger");
        return;
      }
      setPlayer((p) => __spreadProps(__spreadValues({}, p), { coins: p.coins - restCost, hp: stats.finalMaxHp, mp: stats.finalMaxMp }));
      addLog(`於靜室休養完畢（消耗 ${restCost} 縷靈氣${currentStreak >= 3 ? " · 連登三日半價" : ""}），生命與內力已全數恢復！`, "heal");
    };

    const REINCARNATION_SPIRIT_COST = 9999999;

    const enterReincarnationSystem = () => {
      AudioManager.btnClick();
      if (!reincarnation.clearedSamsaraMap) {
        addLog("尚未完成【輪迴境考】最終心魔考驗，無法踏入輪迴！", "danger");
        return;
      }
      if ((player.coins || 0) < REINCARNATION_SPIRIT_COST) {
        addLog(`靈氣不足！每轉一世需消耗 ${REINCARNATION_SPIRIT_COST.toLocaleString()} 縷靈氣（目前僅有 ${(player.coins || 0).toLocaleString()} 縷）！`, "danger");
        return;
      }
      const nextCount = (reincarnation.count || 0) + 1;
      updateCurrentAccount((acc) => {
        const p = acc.player;
        return __spreadProps(__spreadValues({}, acc), {
          reincarnation: {
isReincarnated: true,
count: nextCount,
hasLittleSpirit: true,
clearedSamsaraMap: false
          },
          player: __spreadProps(__spreadValues({}, p), {
coins: Math.max(0, (p.coins || 0) - REINCARNATION_SPIRIT_COST),
level: 1,
exp: 0,
maxExp: 100,
hp: stats.finalMaxHp,
mp: stats.finalMaxMp
          })
        });
      });
      WuxiaVFX.cleanupAll();
      WuxiaVFX.triggerTwelveSwordsAscensionVFX(nextCount);
      setInBattle(false);
      setCurrentMonster(null);
      setSpiritCooldown(29);
      setShowReincarnationModal(false);
      AudioManager.levelUpSound();
      addLog(`✦【輪迴轉世 · 第 ${nextCount} 世】消耗 ${REINCARNATION_SPIRIT_COST.toLocaleString()} 縷靈氣，第 ${nextCount} 柄輪迴白色小劍點亮！等級降至 Lv.1，全屬性完全保留，伴生「小主靈」增至 ${nextCount} 尊（每 29 秒發動場域威壓共造成 ${(nextCount * 1000).toLocaleString()} 點固定真實傷害）！`, "legend");
    };

    const handleCreateAccount = () => {
      AudioManager.btnClick();
      if (!inputName.trim()) return;
      const newAcc = createInitialAccount(inputName.trim(), inputTitle);
      setAccounts((prev) => [...prev, newAcc]);
      setCurrentAccountId(newAcc.id);
      SaveManager.saveSaves([...accounts, newAcc], newAcc.id);
      setInputName("");
      setShowAccountModal(false);
      setIsGameStarted(true);
      AudioManager.playBGM();
      addLog(`新魔幻夢境角色《${newAcc.player.name}》創立成功！`, "legend");
    };

    const deleteAccount = (id) => {
      AudioManager.btnClick();
      if (accounts.length <= 1) {
        addLog("至少需保留一個角色帳號！", "danger");
        return;
      }
      const nextAccs = accounts.filter((a) => a.id !== id);
      setAccounts(nextAccs);
      if (currentAccountId === id) setCurrentAccountId(nextAccs[0].id);
      SaveManager.saveSaves(nextAccs, nextAccs[0].id);
    };

    const handleUpdateNameAndTitle = () => {
      AudioManager.btnClick();
      if (!inputName.trim()) return;
      setPlayer((p) => __spreadProps(__spreadValues({}, p), { name: inputName.trim(), title: inputTitle }));
      setShowEditNameModal(false);
      addLog(`成功將名號變更為【${inputTitle} · ${inputName.trim()}】！`, "success");
    };

    const handleExportData = () => {
      AudioManager.btnClick();
      setExportedCode(encodeSaveString(accounts));
    };

    // =========================================================================
    // 📥 合併匯入邏輯（相容舊版欄位 + 保留現有帳號 + 防 ID 碰撞）
    // =========================================================================
    const handleImportData = () => {
      AudioManager.btnClick();
      if (!importJsonText.trim()) return;

      const decoded = decodeSaveString(importJsonText);
      const importedList = extractAccountsFromPayload(decoded);

      if (!importedList || importedList.length === 0) {
        addLog("無效的存檔密鑰！請檢查文字格式是否完整。", "danger");
        return;
      }

      const existingIds = new Set(accounts.map((acc) => acc.id));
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

      const nextAccounts = [...accounts, ...mergedImported];
      const nextActiveId = mergedImported[0]?.id || currentAccountId;

      setAccounts(nextAccounts);
      setCurrentAccountId(nextActiveId);
      WuxiaVFX.cleanupAll();
      setInBattle(false);
      setCurrentMonster(null);
      SaveManager.saveSaves(nextAccounts, nextActiveId);

      setShowBackupModal(false);
      setImportJsonText("");

      const importedNames = mergedImported.map((a) => a.player.name).join("、");
      addLog(`已將 ${mergedImported.length} 位角色（${importedNames}）合併加入帳號列表並同步至 IndexedDB！`, "legend");
    };

    const toggleAudioMute = () => setIsMutedState(AudioManager.toggleMute());

    const getPlayDays = (acc = currentAccount) => {
      const created = acc.createdAt || Date.now();
      return Math.floor((Date.now() - created) / (1000 * 60 * 60 * 24)) + 1;
    };

    const filteredInventory = inventory.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(inventorySearchQuery.toLowerCase()) || 
                (item.desc && item.desc.toLowerCase().includes(inventorySearchQuery.toLowerCase()));
      if (inventoryFilterType === "all") return matchesSearch;
      if (inventoryFilterType === "equip") return matchesSearch && item.type === "equip";
      if (inventoryFilterType === "potion") return matchesSearch && item.type === "potion";
      if (inventoryFilterType === "material") return matchesSearch && item.type === "material";
      return matchesSearch;
    });

    const currentPlayStats = getPlayDaysStats(currentAccount);
    const lingyinFullText = `開啟《靈引訣》面板`;
    const [lingyinTypedLen, setLingyinTypedLen] = (0, import_react3.useState)(0);
    const [lingyinTextHidden, setLingyinTextHidden] = (0, import_react3.useState)(false);

    (0, import_react3.useEffect)(() => {
      if (!isGameStarted) return;
      let cancelled = false;
      let timerId = null;

      const startTypewriter = () => {
        if (cancelled) return;
        setLingyinTextHidden(false);
        setLingyinTypedLen(0);
        let idx = 0;

        const step = () => {
          if (cancelled) return;
          idx += 1;
          setLingyinTypedLen(idx);
          if (idx < lingyinFullText.length) {
timerId = setTimeout(step, 120);
          } else {
// 打字機完成後停留 5 秒，接著文字消失
timerId = setTimeout(() => {
  if (cancelled) return;
  setLingyinTextHidden(true);
  setLingyinTypedLen(0);
  // 消失後 5 秒文字重新打字機出現
  timerId = setTimeout(() => {
    if (cancelled) return;
    startTypewriter();
  }, 2000);
}, 8000);
          }
        };

        timerId = setTimeout(step, 120);
      };

      startTypewriter();

      return () => {
        cancelled = true;
        if (timerId) clearTimeout(timerId);
      };
    }, [isGameStarted, lingyinFullText]);
    const isCultivationStatusUnlocked = currentPlayStats.activeDaysCount >= 7;
    const isNewbieCenterUnlocked = currentPlayStats.activeDaysCount >= 7;
    const isDropsUnlocked = currentPlayStats.activeDaysCount >= 10;
    const isDpsTrackerUnlocked = currentPlayStats.activeDaysCount >= 28;
    const isWuxiaVfxUnlocked = currentPlayStats.activeDaysCount >= 28;
    const isComboResonanceUnlocked = currentPlayStats.activeDaysCount >= 28;
    const doMobTransform = currentPlayStats.activeDaysCount >= 35;
    const isAuditUnlocked = currentPlayStats.activeDaysCount >= 35;
    const isElementSwitchAndColorUnlocked = currentPlayStats.activeDaysCount >= 61;
    const isNpcTrialUnlocked = currentPlayStats.activeDaysCount >= 126;

    (0, import_react3.useEffect)(() => {
      if (!dbLoaded) return;
      if (!isAuditUnlocked && activeTab === "audit") {
        setActiveTab("explore");
      }
      if (!isNpcTrialUnlocked && activeTab === "npc") {
        setActiveTab("explore");
      }
      if (!isNewbieCenterUnlocked && showNewbieCenterModal) {
        setShowNewbieCenterModal(false);
      }
    }, [dbLoaded, isAuditUnlocked, isNpcTrialUnlocked, isNewbieCenterUnlocked, showNewbieCenterModal, activeTab, currentAccountId]);

    (0, import_react3.useEffect)(() => {
      if (!dbLoaded) return;
      WuxiaVFX.setEnabled(isWuxiaVfxUnlocked);
    }, [dbLoaded, isWuxiaVfxUnlocked, currentAccountId]);

    (0, import_react3.useEffect)(() => {
      if (!dbLoaded) return;
      if (!isDropsUnlocked) {
        if (window.DropsConfig && window.DropsConfig.settings.autoStart) {
          window.DropsConfig.settings.autoStart = false;
        }
        setDropsState((prev) => prev.autoStart ? { ...prev, autoStart: false } : prev);
        setIsDropsPanelOpen(false);
      }
    }, [dbLoaded, isDropsUnlocked, currentAccountId]);

    const renderDropsControlPanel = () => e("div", { id: "v2-control-wrapper" },
      e("div", {
        id: window.DropsConfig.selectors.controlPanelId,
        className: isDropsPanelOpen ? "p-4 w-72 text-xs text-slate-200 space-y-3" : "v2-panel-hidden"
      },
        e("div", { className: "flex items-center justify-between border-b border-amber-500/30 pb-2" },
          e("div", { className: "flex items-center gap-1.5 font-bold text-amber-300" },
e(Droplets, { className: "w-4 h-4 text-amber-400" }),
e("span", null, `Drops v${window.DropsConfig.version} 靈氣陣法`)
          ),
          e("span", { id: window.DropsConfig.selectors.statsDisplayId, className: "font-mono text-[10px] text-amber-400/90" }, "FPS: 60")
        ),
        e("div", { className: "space-y-2.5" },
          e("div", { className: "flex items-center justify-between" },
e("span", { className: "text-slate-300" }, "陣法運行狀態"),
e("button", {
  disabled: !isDropsUnlocked,
  onClick: () => {
    if (!isDropsUnlocked) return;
    updateDropsParam("settings", "autoStart", !dropsState.autoStart);
  },
  className: `px-2.5 py-0.5 rounded font-bold transition-all ${!isDropsUnlocked ? "bg-slate-800 text-slate-500 cursor-not-allowed" : dropsState.autoStart ? "bg-emerald-600 text-white" : "bg-slate-700 text-slate-400"}`
}, !isDropsUnlocked ? `未滿10天 (${currentPlayStats.activeDaysCount}/10)` : (dropsState.autoStart ? "運轉中" : "已暫停"))
          ),
          e("div", { className: "flex items-center justify-between" },
e("span", { className: "text-slate-300" }, "金黃靈氣光暈"),
e("button", {
  onClick: () => updateDropsParam("settings", "enableShadows", !dropsState.enableShadows),
  className: `px-2.5 py-0.5 rounded font-bold transition-all ${dropsState.enableShadows ? "bg-amber-600 text-slate-950" : "bg-slate-700 text-slate-400"}`
}, dropsState.enableShadows ? "開啟" : "關閉")
          ),
          e("div", null,
e("div", { className: "flex justify-between mb-1 text-slate-300" },
  e("span", null, "靈氣粒子密度"),
  e("span", { className: "text-amber-300 uppercase font-mono" }, dropsState.particleDensity)
),
e("div", { className: "grid grid-cols-3 gap-1" },
  ["low", "medium", "high"].map((d) => e("button", {
    key: d,
    onClick: () => updateDropsParam("settings", "particleDensity", d),
    className: `py-1 rounded font-mono uppercase text-[10px] ${dropsState.particleDensity === d ? "bg-amber-600 text-slate-950 font-bold" : "bg-slate-800 text-slate-400"}`
  }, d))
)
          ),
          e("div", null,
e("div", { className: "flex justify-between text-slate-300" },
  e("span", null, "流速倍率 (Speed)"),
  e("span", { className: "text-amber-300 font-mono" }, `${dropsState.speedMultiplier.toFixed(1)}x`)
),
e("input", {
  type: "range", min: "0.2", max: "3.0", step: "0.1",
  value: dropsState.speedMultiplier,
  onChange: (ev) => updateDropsParam("dropBehaviors", "speedMultiplier", parseFloat(ev.target.value)),
  className: "w-full accent-amber-500 h-1.5 bg-slate-700 rounded-lg cursor-pointer"
})
          ),
          e("div", null,
e("div", { className: "flex justify-between text-slate-300" },
  e("span", null, "地脈重力 (Gravity)"),
  e("span", { className: "text-amber-300 font-mono" }, dropsState.gravity.toFixed(2))
),
e("input", {
  type: "range", min: "1.0", max: "25.0", step: "0.5",
  value: dropsState.gravity,
  onChange: (ev) => updateDropsParam("dropBehaviors", "gravity", parseFloat(ev.target.value)),
  className: "w-full accent-amber-500 h-1.5 bg-slate-700 rounded-lg cursor-pointer"
})
          ),
          e("div", null,
e("div", { className: "flex justify-between text-slate-300" },
  e("span", null, "天風偏移 (Wind)"),
  e("span", { className: "text-amber-300 font-mono" }, dropsState.windEffect.toFixed(2))
),
e("input", {
  type: "range", min: "-1.0", max: "1.0", step: "0.05",
  value: dropsState.windEffect,
  onChange: (ev) => updateDropsParam("dropBehaviors", "windEffect", parseFloat(ev.target.value)),
  className: "w-full accent-amber-500 h-1.5 bg-slate-700 rounded-lg cursor-pointer"
})
          )
        )
      ),
      e("button", {
        onClick: () => {
          AudioManager.btnClick();
          if (!isDropsUnlocked) {
setIsDropsPanelOpen(false);
if (isGameStarted) {
  addLog(`🔒 活躍天數未滿 10 天（目前 ${currentPlayStats.activeDaysCount}/10 天），v2.0 修行介面◆靈氣水滴物理畫布已關閉！`, "danger");
}
return;
          }
          setIsDropsPanelOpen(!isDropsPanelOpen);
        },
        title: isDropsUnlocked
          ? "開啟或收起 v2.0 修行介面◆靈氣水滴物理畫布設定"
          : `未到活躍天數 10（目前 ${currentPlayStats.activeDaysCount}/10 天），v2.0 修行介面◆靈氣水滴物理畫布已關閉`,
        className: isDropsUnlocked
          ? "px-3.5 py-2 bg-amber-600/90 hover:bg-amber-500 text-slate-950 border border-amber-300/60 rounded-full text-xs font-bold shadow-2xl flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95"
          : "px-3.5 py-2 bg-slate-900/90 text-slate-400 border border-slate-700/80 rounded-full text-xs font-bold shadow-xl flex items-center gap-2 cursor-not-allowed opacity-85"
      },
        e(Sliders, { className: "w-3.5 h-3.5" }),
        e("span", null, isDropsUnlocked
          ? (isDropsPanelOpen ? "收起靈氣陣法" : "v2.0 靈氣水滴畫布")
          : `🔒 靈氣水滴畫布 (活躍 ${currentPlayStats.activeDaysCount}/10天)`)
      )
    );

    const renderAccountModal = () => showAccountModal && e("div", { className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" },
      e("div", { className: "bg-slate-900 border border-amber-600/60 rounded-2xl p-6 max-w-md w-full shadow-2xl relative" },
        isGameStarted && e("button", { onClick: () => { AudioManager.btnClick(); setShowAccountModal(false); }, className: "absolute top-4 right-4 text-slate-400 hover:text-white" },
          e(X, { className: "w-5 h-5" })
        ),
        e("h3", { className: "text-xl font-bold text-amber-300 mb-4 flex items-center gap-2" },
          e(Users, { className: "w-5 h-5" }),
          e("span", null, "選擇紅塵過客登場 / 創建角色")
        ),
        e("div", { className: "space-y-3 mb-6 max-h-60 overflow-y-auto pr-1" },
          accounts.map((acc) => {
const isCur = acc.id === currentAccountId;
const accLearnedCount = (acc.skills || []).filter((s) => s.learned).length;
const accPlayDays = getPlayDays(acc);
return e("div", {
  key: acc.id,
  onClick: () => {
    AudioManager.btnClick();
    setCurrentAccountId(acc.id);
    SaveManager.saveSaves(accounts, acc.id);
  },
  className: `p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
    isCur ? "bg-amber-950/40 border-amber-500 shadow-[0_0_15px_rgba(217,119,6,0.3)]" : "bg-slate-800/40 border-slate-700 hover:border-slate-500"
  }`
},
  e("div", null,
    e("div", { className: "flex items-center gap-2" },
      e("span", { className: "text-xs text-amber-400 border border-amber-500/40 px-1.5 py-0.5 rounded" }, acc.player.title),
      e("span", { className: "font-bold text-slate-100" }, acc.player.name),
      e("span", { className: "text-xs text-slate-400" }, "Lv." + acc.player.level)
    ),
    e("div", { className: "text-[11px] text-slate-400 mt-1 flex items-center gap-3" },
      e("span", null, "靈氣: " + acc.player.coins),
      e("span", null, `武功: ${accLearnedCount}/${SKILLS_DATABASE.length}`),
      e("span", null, `歷練: 第${accPlayDays}天`)
    )
  ),
  e("div", { className: "flex items-center gap-2" },
    isCur && e(UserCheck, { className: "w-5 h-5 text-amber-400" }),
    accounts.length > 1 && e("button", {
      onClick: (ev) => { ev.stopPropagation(); deleteAccount(acc.id); },
      className: "p-1 text-red-400 hover:text-red-300 hover:bg-red-950/50 rounded"
    }, e(Trash2, { className: "w-4 h-4" }))
  )
);
          })
        ),
        e("div", { className: "border-t border-slate-800 pt-4" },
          e("h4", { className: "text-xs text-slate-400 mb-2" }, "創建新魔幻夢境角色帳號"),
          e("div", { className: "flex gap-2 mb-3" },
e("input", {
  type: "text",
  value: inputName,
  onChange: (ev) => setInputName(ev.target.value),
  placeholder: "輸入暱稱",
  className: "flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
}),
e("button", {
  onClick: () => { AudioManager.btnClick(); setInputName(RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)]); },
  className: "px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs flex items-center gap-1"
},
  e(Shuffle, { className: "w-3.5 h-3.5" }),
  e("span", null, "隨機")
)
          ),
          e("div", { className: "flex gap-2" },
e("button", {
  onClick: handleCreateAccount,
  className: "flex-1 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-sm flex items-center justify-center gap-1"
},
  e(UserPlus, { className: "w-4 h-4" }),
  e("span", null, "創建新角色")
),
e("button", {
  onClick: () => {
    AudioManager.btnClick();
    setShowAccountModal(false);
    if (!isGameStarted) {
      setIsGameStarted(true);
      AudioManager.playBGM();
    } else {
      addLog(`已切換為角色【${currentAccount.player.title} · ${currentAccount.player.name}】！`, "success");
    }
  },
  className: "flex-1 py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg text-sm flex items-center justify-center gap-1"
},
  e(UserCheck, { className: "w-4 h-4" }),
  e("span", null, "以當前角色登場")
)
          )
        )
      )
    );

    if (!dbLoaded) {
      return e("div", { className: "min-h-screen flex flex-col items-center justify-center text-amber-200" },
        e(RefreshCw, { className: "w-8 h-8 animate-spin mb-3 text-amber-500" }),
        e("p", { className: "text-sm font-bold tracking-widest font-mono" }, "正在讀取 IndexedDB (WuxiaDB) 本機最新存檔...")
      );
    }

    if (!isGameStarted) {
      return e("div", { className: "min-h-screen text-slate-100 flex flex-col items-center justify-center p-4 relative overflow-hidden selection:bg-amber-600 selection:text-white" },
        renderDropsControlPanel(),
        e("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900/40 via-slate-950/80 to-black pointer-events-none" }),
        e("div", { className: "absolute inset-0 flex items-center justify-center pointer-events-none opacity-15 overflow-hidden" },
          e("svg", { className: "w-[650px] h-[650px] text-amber-500 animate-[spin_45s_linear_infinite] filter drop-shadow-[0_0_60px_rgba(217,119,6,0.5)]", viewBox: "0 0 200 200", fill: "currentColor" },
e("path", { d: "M 100,0 A 100,100 0 0,0 100,200 A 50,50 0 0,1 100,100 A 50,50 0 0,0 100,0 Z", fill: "currentColor" }),
e("path", { d: "M 100,0 A 100,100 0 0,1 100,200 A 50,50 0 0,0 100,100 A 50,50 0 0,1 100,0 Z", fill: "#020617" }),
e("circle", { cx: "100", cy: "50", r: "12", fill: "#020617" }),
e("circle", { cx: "100", cy: "150", r: "12", fill: "currentColor" })
          )
        ),
        e("div", { className: "relative z-20 -mb-10 flex flex-col items-center" },
          e("div", { className: "relative overflow-hidden rounded-full p-1 bg-gradient-to-r from-amber-400 via-white to-amber-500 shadow-[0_0_35px_rgba(217,119,6,0.6)] animate-pulse" },
e("div", { className: "absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.8)_50%,transparent_75%)] animate-[shine_2.5s_infinite] pointer-events-none z-10" }),
e("div", { className: "w-24 h-24 rounded-full bg-gradient-to-br from-amber-500 via-red-600 to-amber-700 flex items-center justify-center font-bold text-5xl text-amber-100 border-4 border-amber-300/80 shadow-inner relative z-0" }, "道")
          )
        ),
        e("div", { className: "max-w-md w-full bg-slate-900/90 border border-amber-900/60 rounded-3xl pt-14 pb-8 px-8 shadow-2xl backdrop-blur relative z-10 flex flex-col items-center text-center" },
          e("h1", { className: "text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 tracking-widest mb-1 filter drop-shadow" }, "紅塵內功"),
          e("div", { className: "relative w-full py-2 my-2 flex items-center justify-center overflow-visible" },
e("div", { className: "absolute w-44 h-12 bg-gradient-to-r from-black via-slate-950 to-transparent rounded-full blur-md opacity-80 animate-[pulse_3.5s_ease-in-out_infinite]" }),
e("div", { className: "relative z-10 flex items-center gap-3 bg-slate-950/60 border border-slate-800/80 px-4 py-1.5 rounded-full shadow-inner" },
  e("div", { className: "filter drop-shadow-[0_0_12px_rgba(245,158,11,0.5)] animate-[pulse_3.2s_ease-in-out_infinite]" },
    e("svg", { className: "w-8 h-8 text-slate-950 stroke-slate-800", viewBox: "0 0 100 100", fill: "none" },
      e("path", { d: "M15 45 L85 45 L80 82 L20 82 Z", fill: "#020617", stroke: "#334155", strokeWidth: "3", strokeLinejoin: "round" }),
      e("path", { d: "M15 45 C15 28 85 28 85 45 Z", fill: "#090d16", stroke: "#475569", strokeWidth: "3", strokeLinejoin: "round" }),
      e("path", { d: "M22 45 L78 45", stroke: "#1e293b", strokeWidth: "2.5" }),
      e("path", { d: "M25 45 L25 81 M75 45 L75 81", stroke: "#334155", strokeWidth: "3" }),
      e("rect", { x: "44", y: "42", width: "12", height: "15", rx: "2", fill: "#020617", stroke: "#f59e0b", strokeWidth: "2" }),
      e("circle", { cx: "50", cy: "49.5", r: "2", fill: "#f59e0b", opacity: "0.9", className: "animate-ping" })
    )
  ),
  e("span", {
    key: currentSkillTextIdx,
    className: "font-extrabold text-base text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 font-mono tracking-wider filter drop-shadow-[0_0_10px_rgba(245,158,11,0.7)] animate-[fadeInOut_2.8s_ease-in-out_infinite] whitespace-nowrap"
  }, WUXIA_SKILL_TEXTS[currentSkillTextIdx])
)
          ),
          e("p", { className: "text-xs text-amber-500/80 font-mono tracking-widest mb-8 uppercase" }, "天上地下 ‧ 道法自然 ‧ v6 地圖統計 × WuxiaVFX 整合版"),
          e("button", {
onClick: () => { AudioManager.btnClick(); setShowAccountModal(true); },
className: "w-full py-4 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-bold rounded-2xl shadow-[0_0_25px_rgba(217,119,6,0.5)] border border-amber-300 transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-lg flex items-center justify-center gap-2 font-mono"
          },
e("span", null, "登入道家重地"),
e(ChevronRight, { className: "w-5 h-5" })
          )
        ),
      

      renderAccountModal()
      );
    }

    const learnedCount = skills.filter((s) => s.learned).length;

    return e("div", { className: "min-h-screen text-slate-100 flex flex-col font-sans selection:bg-amber-600 selection:text-white pb-6" },
      renderDropsControlPanel(),

      e("div", { id: "discord-floating-wrapper" },
        e("div", {
          id: "discord-widget-container",
          className: isDiscordWidgetOpen ? "" : "discord-widget-hidden"
        },
          e("iframe", {
src: "https://discord.com/widget?id=1093676338566664264&theme=dark",
width: 350,
height: 480,
allowtransparency: "true",
frameBorder: "0",
sandbox: "allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
          })
        ),
        e("button", {
          onClick: () => { AudioManager.btnClick(); setIsDiscordWidgetOpen(!isDiscordWidgetOpen); },
          className: "px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white border border-indigo-400/50 rounded-full text-xs font-bold shadow-2xl flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95"
        },
          e(MessageSquare, { className: "w-4 h-4" }),
          e("span", null, isDiscordWidgetOpen ? "收起 Discord 社群" : "Discord 社群"),
          isDiscordWidgetOpen ? e(ChevronDown, { className: "w-3.5 h-3.5" }) : e(ChevronUp, { className: "w-3.5 h-3.5" })
        )
      ),

      isNewbieCenterUnlocked && showNewbieCenterModal && (() => {
        const claimedPacks = currentAccount.claimedNewbiePacks || [];
        const newbieGifts = [
          {
id: "nb_starter_supplies",
title: "初入明堂・新手運氣包",
desc: "獲得 500 縷靈氣、進階書 x2、緗蛋吐司 x3",
action: () => {
  updateCurrentAccount((acc) => {
    const nextInv = [...acc.inventory];
    const toastIdx = nextInv.findIndex((i) => i.id === "pot_1");
    if (toastIdx !== -1) {
      nextInv[toastIdx] = { ...nextInv[toastIdx], count: (nextInv[toastIdx].count || 1) + 3 };
    } else {
      nextInv.push({ id: "pot_1", name: "緗蛋吐司", type: "potion", hpRestore: 250, count: 3, desc: "回復 250 點生命值" });
    }
    return {
      ...acc,
      claimedNewbiePacks: [...(acc.claimedNewbiePacks || []), "nb_starter_supplies"],
      totalCoinsEarned: (acc.totalCoinsEarned || acc.player.coins || 0) + 500,
      inventory: nextInv,
      player: {
        ...acc.player,
        coins: acc.player.coins + 500,
        enhanceStones: acc.player.enhanceStones + 2
      }
    };
  });
  AudioManager.levelUpSound();
  addLog("🎁 已於【新手中心】領取《初入明堂・新手運氣包》：靈氣 +500、進階書 x2、緗蛋吐司 x3！", "legend");
}
          },
          {
id: "nb_weapon_gift",
title: "道門護身・新手入門",
desc: "獲得紀念品手持法寶【新手紀念品✧丹道風水貼紙】(攻+29 防+20)",
action: () => {
  const swordItem = {
    id: "eq_nb_sword_" + Date.now(),
    name: "新手紀念品✧丹道風水貼紙",
    type: "equip",
    slot: "weapon",
    rarity: "uncommon",
    atk: 29,
    def: 20,
    enhance: 0
  };
  updateCurrentAccount((acc) => ({
    ...acc,
    claimedNewbiePacks: [...(acc.claimedNewbiePacks || []), "nb_weapon_gift"],
    inventory: [...acc.inventory, swordItem]
  }));
  AudioManager.levelUpSound();
  addLog("⚔️ 已於【新手中心】領取《新手紀念品✧丹道風水貼紙》(攻+29 防+20)，請至靜室空間或角色裝備穿戴！", "legend");
}
          }
        ];

        return e("div", {
          className: "wuxia-dialog-overlay",
          onClick: () => { AudioManager.btnClick(); setShowNewbieCenterModal(false); }
        },
          e("div", {
className: "wuxia-dialog-box border-emerald-500/70 shadow-[0_0_40px_rgba(16,185,129,0.25)] max-w-lg",
onClick: (ev) => ev.stopPropagation()
          },
e("div", { className: "flex items-center justify-between border-b border-emerald-500/35 pb-3 mb-3" },
  e("div", { className: "flex items-center gap-2" },
    e(Compass, { className: "w-5 h-5 text-emerald-400" }),
    e("h3", { className: "text-lg font-bold text-emerald-300 tracking-wider" }, "職業新手中心 · 歷練引導")
  ),
  e("button", {
    onClick: () => { AudioManager.btnClick(); setShowNewbieCenterModal(false); },
    className: "text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-all"
  }, e(X, { className: "w-5 h-5" }))
),
e("div", { className: "space-y-3 mb-4 text-xs text-slate-200 leading-relaxed" },
  e("div", { className: "bg-emerald-950/30 border border-emerald-500/35 rounded-xl p-3 space-y-1.5" },
    e("div", { className: "font-bold text-emerald-300 flex items-center justify-between" },
      e("span", null, "✦ 新手歷練指南"),
      e("span", { className: "font-mono text-[11px] text-amber-300" }, `已達成活躍 ${currentPlayStats.activeDaysCount} 天解鎖`)
    ),
    e("p", { className: "text-slate-300" }, "1. 【境界歷練】：先於「新手村明堂」累積修為與靈氣，達 Lv.99 後前往「紅塵地界」。"),
    e("p", { className: "text-slate-300" }, "2. 【宗門抉擇】：中階地圖「五蘊仙田」與「三清洞府」互斥二選一；欲挑戰「輪迴境考」須選「三清洞府」。"),
    e("p", { className: "text-slate-300" }, "3. 【戰力提升】：記得至「武功秘籍」領悟被動心法，並於「五行天靈根」裝備雙靈根共鳴。")
  ),
  e("div", { className: "bg-slate-950/80 border border-slate-800 rounded-xl p-3 flex items-center justify-between gap-2" },
    e("div", null,
      e("div", { className: "font-bold text-amber-300" }, "🌿 新手義診・免費調息"),
      e("div", { className: "text-[11px] text-slate-400 mt-0.5" }, "在新手中心免費回復全部生命 HP 與內力 MP（不消耗靈氣）")
    ),
    e("button", {
      onClick: () => {
        AudioManager.btnClick();
        setPlayer((p) => ({ ...p, hp: stats.finalMaxHp, mp: stats.finalMaxMp }));
        addLog("🌿 已於【新手中心】完成免費義診調息，生命與內力已全數回復！", "heal");
      },
      className: "px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs shrink-0 shadow transition-all"
    }, "免費全回復")
  ),
  e("div", { className: "space-y-2" },
    e("div", { className: "font-bold text-amber-200" }, "🎁 新手專屬福利領取"),
    newbieGifts.map((gift) => {
      const isDone = claimedPacks.includes(gift.id);
      return e("div", {
        key: gift.id,
        className: `p-2.5 rounded-xl border flex items-center justify-between gap-2 ${
          isDone ? "bg-slate-950/50 border-slate-800 opacity-75" : "bg-amber-950/25 border-amber-500/40"
        }`
      },
        e("div", null,
          e("div", { className: "font-bold text-amber-300 text-xs" }, gift.title),
          e("div", { className: "text-[11px] text-slate-300 mt-0.5" }, gift.desc)
        ),
        e("button", {
          disabled: isDone,
          onClick: () => { AudioManager.btnClick(); if (!isDone) gift.action(); },
          className: `px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-all ${
            isDone
              ? "bg-slate-800 text-emerald-400 cursor-default"
              : "bg-amber-500 hover:bg-amber-400 text-slate-950 shadow"
          }`
        }, isDone ? "✓ 已領取" : "領取")
      );
    })
  )
),
e("button", {
  onClick: () => { AudioManager.btnClick(); setShowNewbieCenterModal(false); },
  className: "w-full py-2 bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold rounded-xl text-xs border border-slate-700 transition-all"
}, "關閉新手中心")
          )
        );
      })(),

      selectedMapForDialog && e("div", {
        className: "wuxia-dialog-overlay",
        onClick: () => { AudioManager.btnClick(); setSelectedMapForDialog(null); }
      },
        e("div", { className: "wuxia-dialog-box", onClick: (ev) => ev.stopPropagation() },
          e("div", { className: "flex items-center justify-between border-b border-amber-600/40 pb-3 mb-3" },
e("div", { className: "flex items-center gap-2" },
  e(MapIcon, { className: "w-5 h-5 text-amber-400" }),
  e("h3", { className: "text-lg font-bold text-amber-300 tracking-wider" }, selectedMapForDialog.name)
),
e("button", {
  ref: dialogCloseBtnRef,
  onClick: () => { AudioManager.btnClick(); setSelectedMapForDialog(null); },
  className: "text-amber-400/70 hover:text-amber-200 p-1 rounded-lg hover:bg-amber-950/50 transition-all"
}, e(X, { className: "w-5 h-5" }))
          ),
          e("div", { className: "space-y-3 mb-6" },
e("div", { className: "text-xs font-mono text-amber-400/90 border border-amber-600/30 bg-amber-950/20 px-3 py-1.5 rounded-lg flex items-center justify-between" },
  e("span", null, `歷練門檻：需達到 Lv.${selectedMapForDialog.reqLevel}`),
  (selectedMapForDialog.mutexMapId || selectedMapForDialog.id === "map_5") && e("span", { className: "text-red-400 font-bold" }, "🔒 二宗一途")
),
e("div", { className: "text-sm text-amber-100/90 whitespace-pre-line leading-relaxed font-sans" }, selectedMapForDialog.wuxiaStory),
isMapMutexLocked(selectedMapForDialog) && e("div", { className: "p-2.5 bg-red-950/50 border border-red-600/60 rounded-xl text-xs text-red-300 font-bold text-center leading-relaxed" },
  (selectedMapForDialog.id === "map_5" || selectedMapForDialog.id === "map_4")
    ? "⚠️ 因已選擇【五蘊仙田】，【三清洞府】與【輪迴境考】兩者皆已永久封印！"
    : "⚠️ 因已選擇【三清洞府】，【五蘊仙田】已永久封印！"
),
isMapPrereqMissing(selectedMapForDialog) && e("div", { className: "p-2.5 bg-amber-950/60 border border-amber-500/60 rounded-xl text-xs text-amber-200 font-bold text-center leading-relaxed" },
  "⚠️ 須先解鎖並踏入【三清洞府】，方可開啟【輪迴境考】"
)
          ),
          e("div", { className: "flex gap-2" },
e("button", {
  onClick: () => { AudioManager.btnClick(); setSelectedMapForDialog(null); },
  className: "flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold rounded-xl text-xs border border-slate-700 transition-all"
}, "返回"),
!isMapMutexLocked(selectedMapForDialog) && !isMapPrereqMissing(selectedMapForDialog) && e("button", {
  onClick: () => { selectMapAndPlay(selectedMapForDialog); setSelectedMapForDialog(null); },
  className: "flex-1 py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-bold rounded-xl text-xs shadow-[0_0_15px_rgba(217,119,6,0.4)] transition-all"
}, "定下誓約·前往修行")
          )
        )
      ),

selectedSkillForDialog && e("div", {
        className: "wuxia-dialog-overlay",
        onClick: () => { AudioManager.btnClick(); setSelectedSkillForDialog(null); }
      },
        e("div", {
          className: "wuxia-book-modal",
          onClick: (ev) => ev.stopPropagation()
        },
          /* 書頁頂部：書名、流派、關閉鈕 */
          e("div", { className: "flex items-start justify-between gap-3 border-b border-amber-500/35 pb-3 mb-3" },
e("div", { className: "space-y-1.5" },
  e("div", { className: "flex items-center gap-2 flex-wrap" },
    e(Scroll, { className: "w-5 h-5 text-amber-400 flex-shrink-0" }),
    e("h3", { className: "text-xl font-bold text-amber-200 tracking-wider font-iansui" }, `《${selectedSkillForDialog.name}》`),
    e("span", { className: "text-xs text-amber-200 bg-amber-900/60 border border-amber-500/40 px-2 py-0.5 rounded-md font-iansui" }, selectedSkillForDialog.typeText),
    selectedSkillForDialog.school && e("span", { className: "text-xs text-amber-300/90 bg-slate-900/80 border border-amber-700/40 px-2 py-0.5 rounded-md font-iansui" }, selectedSkillForDialog.school)
  ),
  e("div", { className: "text-xs text-amber-300/80 font-mono flex items-center gap-3 flex-wrap" },
    selectedSkillForDialog.type === "active"
      ? e("span", null, `耗氣 ${selectedSkillForDialog.cost} ｜ 倍率 ${Math.round((selectedSkillForDialog.power || 1) * 100)}%`)
      : e("span", null, "心法類型：常駐被動增益"),
    e("span", null, `參悟所需：${selectedSkillForDialog.price} 靈氣`)
  )
),
e("button", {
  type: "button",
  onClick: () => { AudioManager.btnClick(); setSelectedSkillForDialog(null); },
  className: "text-amber-300/75 hover:text-amber-100 p-1.5 rounded-lg hover:bg-amber-900/40 transition-all"
}, e(X, { className: "w-5 h-5" }))
          ),

          /* 翻頁切換列 */
          e("div", { className: "flex gap-2 mb-3 font-iansui" },
[
  { id: "notes", label: "Ⅰ. 口訣與註解" },
  { id: "history", label: "Ⅱ. 淵源與傳承" }
].map((pg) => e("button", {
  key: pg.id,
  type: "button",
  onClick: () => { AudioManager.btnClick(); setBookPage(pg.id); },
  className: `flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all ${
    bookPage === pg.id
      ? "bg-amber-500/25 border-amber-400 text-amber-200 shadow-[0_0_12px_rgba(245,158,11,0.2)]"
      : "bg-slate-950/50 border-amber-900/40 text-amber-400/70 hover:text-amber-200"
  }`
}, pg.label))
          ),

          /* 書頁內容區 */
          e("div", { className: "space-y-3 mb-5 font-iansui" },
bookPage === "notes" ? [
  e("div", { key: "eff", className: "wuxia-page-card" },
    e("div", { className: "text-xs font-bold text-amber-400 mb-1" }, "✦ 招式／心法功效"),
    e("p", { className: "text-sm text-amber-100 leading-relaxed" }, selectedSkillForDialog.desc)
  ),
  selectedSkillForDialog.mantra && e("div", { key: "man", className: "wuxia-page-card bg-amber-950/35 border-amber-500/40" },
    e("div", { className: "text-xs font-bold text-amber-300 mb-1" }, "◈ 秘笈口訣"),
    e("p", { className: "text-sm text-amber-200 leading-relaxed" }, selectedSkillForDialog.mantra)
  ),
  selectedSkillForDialog.notes && e("div", { key: "not", className: "wuxia-page-card" },
    e("div", { className: "text-xs font-bold text-amber-400/90 mb-1" }, "✎ 眉批註解"),
    e("p", { className: "text-xs sm:text-sm text-slate-200/95 leading-relaxed" }, selectedSkillForDialog.notes)
  )
] : [
  e("div", { key: "his", className: "wuxia-page-card" },
    e("div", { className: "text-xs font-bold text-amber-400 mb-1.5" }, "📜 秘笈歷史淵源"),
    e("p", { className: "text-sm text-amber-100/95 leading-relaxed whitespace-pre-line" },
      selectedSkillForDialog.history || "此乃道門秘傳古卷，歷經歲月流轉至今。"
    )
  ),
  (selectedSkillForDialog.videoUrl || selectedSkillForDialog.webUrl) && e("div", { key: "links", className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5" },
    selectedSkillForDialog.videoUrl && e("a", {
      href: selectedSkillForDialog.videoUrl, target: "_blank", rel: "noopener noreferrer",
      onClick: () => AudioManager.btnClick(),
      className: "py-2.5 px-3 bg-red-950/75 hover:bg-red-900/90 border border-red-500/50 rounded-xl text-xs font-bold text-red-200 flex items-center justify-center gap-2 transition-all"
    }, e("span", null, "🎬"), e("span", null, "觀看演練影片")),
    selectedSkillForDialog.webUrl && e("a", {
      href: selectedSkillForDialog.webUrl, target: "_blank", rel: "noopener noreferrer",
      onClick: () => AudioManager.btnClick(),
      className: "py-2.5 px-3 bg-indigo-950/75 hover:bg-indigo-900/90 border border-indigo-500/50 rounded-xl text-xs font-bold text-indigo-200 flex items-center justify-center gap-2 transition-all"
    }, e("span", null, "🌐"), e("span", null, "查閱秘笈資料"))
  )
]
          ),

          /* 底部操作列 */
          e("div", { className: "flex gap-2.5 pt-1" },
e("button", {
  type: "button",
  onClick: () => { AudioManager.btnClick(); setSelectedSkillForDialog(null); },
  className: "px-4 py-2.5 bg-slate-900/90 hover:bg-slate-800 text-amber-300 font-bold rounded-xl text-xs border border-amber-700/40 transition-all"
}, "合上秘笈"),
selectedSkillForDialog.learned
  ? e("div", { className: "flex-1 py-2.5 bg-emerald-950/50 border border-emerald-600/50 text-emerald-300 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5" },
      e(Check, { className: "w-4 h-4" }), e("span", null, "已領悟此功法"))
  : e("button", {
      type: "button",
      onClick: () => {
        AudioManager.btnClick();
        if (player.coins < selectedSkillForDialog.price) {
          addLog("靈石不足，無法購買此秘籍！", "danger");
          return;
        }
        setPlayer((p) => __spreadProps(__spreadValues({}, p), { coins: p.coins - selectedSkillForDialog.price }));
        setSkills((prev) => prev.map((s) => s.id === selectedSkillForDialog.id ? __spreadProps(__spreadValues({}, s), { learned: true }) : s));
        addLog(`研讀秘笈後成功修練【${selectedSkillForDialog.name}】！`, "legend");
        setSelectedSkillForDialog(null);
      },
      className: "flex-1 py-2.5 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold rounded-xl text-xs shadow-[0_0_18px_rgba(245,158,11,0.45)] transition-all"
    }, `修練領悟 (${selectedSkillForDialog.price} 靈石)`)
          )
        )
      ),

            showBailiSimulatorModal && e("div", { className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" },
        e("div", { className: "bg-slate-900 border-2 border-amber-500/70 rounded-2xl p-5 max-w-xl w-full shadow-[0_0_40px_rgba(217,119,6,0.3)] relative text-slate-100 max-h-[90vh] overflow-y-auto" },
          e("button", {
onClick: () => { AudioManager.btnClick(); setShowBailiSimulatorModal(false); },
className: "absolute top-4 right-4 text-slate-400 hover:text-white"
          }, e(X, { className: "w-5 h-5" })),
          e("div", { className: "flex items-center gap-2 border-b border-amber-900/50 pb-3 mb-4" },
e(Compass, { className: "w-6 h-6 text-amber-400 animate-spin-slow" }),
e("h3", { className: "text-lg font-bold text-amber-300 tracking-wider font-iansui" }, "百里三卷八字九星模擬器")
          ),
          e("p", { className: "text-xs text-amber-400/80 mb-4 leading-relaxed font-iansui" }, "輸入前運2柱與後運2柱（十天干與十二地支），模擬運算不同天干氣場在人體五臟六腑與經絡環境中的盛衰運行狀態。"),
          e("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4" },
[
  { label: "前運 1 柱", state: simPillarPre1, setter: setSimPillarPre1 },
  { label: "前運 2 柱", state: simPillarPre2, setter: setSimPillarPre2 },
  { label: "後運 1 柱", state: simPillarPost1, setter: setSimPillarPost1 },
  { label: "後運 2 柱", state: simPillarPost2, setter: setSimPillarPost2 }
].map((p, pIdx) => e("div", { key: pIdx, className: "bg-slate-950/80 p-2.5 rounded-xl border border-amber-900/40 text-center" },
  e("div", { className: "text-[11px] text-amber-400 font-bold mb-1.5" }, p.label),
  e("div", { className: "flex gap-1" },
    e("select", {
      value: p.state.gan,
      onChange: (ev) => p.setter({ ...p.state, gan: ev.target.value }),
      className: "w-full bg-slate-900 border border-slate-700 rounded px-1.5 py-1 text-xs text-amber-200 font-bold focus:border-amber-500"
    }, TIANGAN_LIST.map(g => e("option", { key: g, value: g }, g))),
    e("select", {
      value: p.state.zhi,
      onChange: (ev) => p.setter({ ...p.state, zhi: ev.target.value }),
      className: "w-full bg-slate-900 border border-slate-700 rounded px-1.5 py-1 text-xs text-slate-300 font-bold focus:border-amber-500"
    }, DIZHI_LIST.map(z => e("option", { key: z, value: z }, z)))
  )
))
          ),
          e("button", {
onClick: runBailiSimulation,
className: "w-full py-2.5 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-bold rounded-xl shadow-[0_0_20px_rgba(217,119,6,0.4)] border border-amber-300 text-sm flex items-center justify-center gap-2 mb-4 font-iansui"
          },
e(Sparkles, { className: "w-4 h-4" }),
e("span", null, "測算人體天干環境運行")
          ),
          simResult && e("div", { className: "space-y-3 border-t border-slate-800 pt-3" },
e("div", { className: "text-xs font-mono text-amber-300/90 bg-amber-950/30 p-2 rounded-lg border border-amber-700/30" }, simResult.summary),
e("div", { className: "space-y-2 max-h-60 overflow-y-auto pr-1" },
  simResult.reports.map((rep, idx) => e("div", {
    key: idx,
    className: `p-3 rounded-xl border text-xs space-y-1 ${rep.statusType === 'excess' ? 'bg-red-950/30 border-red-700/50' : 'bg-slate-950/80 border-slate-800'}`
  },
    e("div", { className: "flex items-center justify-between font-bold" },
      e("span", { className: "text-amber-300 text-sm" }, `天干【${rep.gan}】(${rep.info.elem})`),
      e("span", { className: "text-slate-400" }, `對應器官：${rep.info.organ}`)
    ),
    e("div", { className: "text-slate-300 font-iansui" }, `✦ 人體運轉機理：${rep.info.state}`),
    e("div", { className: `font-bold font-iansui ${rep.statusType === 'excess' ? 'text-red-300' : 'text-emerald-300'}` }, rep.statusText)
  )),
  simResult.missingReports.map((mRep, idx) => e("div", {
    key: 'miss_' + idx,
    className: "p-2.5 bg-blue-950/20 border border-blue-800/40 rounded-xl text-xs space-y-1 opacity-80"
  },
    e("div", { className: "flex items-center justify-between font-bold" },
      e("span", { className: "text-blue-300" }, `缺失天干【${mRep.gan}】(${mRep.info.elem})`),
      e("span", { className: "text-slate-400" }, `凡人剋應：${mRep.info.excess}`)
    ),
    e("div", { className: "text-blue-200/90 font-iansui" }, mRep.statusText)
  ))
)
          )
        )
      ),

      e("header", { className: "bg-slate-900/90 backdrop-blur-md border-b border-amber-900/40 px-4 py-2.5 flex items-center justify-between sticky top-0 z-30 shadow-lg" },
        e("div", { className: "flex items-center gap-3" },
          e("div", { className: "w-9 h-9 rounded-full bg-gradient-to-br from-amber-500 to-red-700 flex items-center justify-center font-bold text-amber-100 border border-amber-400 shadow" }, "道"),
          e("div", null,
e("div", { className: "flex items-center gap-2" },
  e("span", { className: "text-xs text-amber-400 font-mono border border-amber-500/40 px-1.5 py-0.5 rounded" }, player.title),
  e("span", { className: "font-bold text-amber-100 text-base" }, player.name),
  e("button", {
    onClick: () => { AudioManager.btnClick(); setInputName(player.name); setInputTitle(player.title); setShowEditNameModal(true); },
    className: "text-slate-400 hover:text-amber-300 p-0.5"
  }, e(PenLine, { className: "w-3.5 h-3.5" })),
  e("button", {
    type: "button",
    onClick: () => {
      AudioManager.btnClick();
      if (typeof window.openClassCodexOverlay === "function") {
        window.openClassCodexOverlay();
      }
    },
    title: "點擊開啟【都市靈能 · 萬界轉職圖鑑】切換命格與查看六維戰力加成",
    className: `hidden md:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-[11px] font-bold transition-all ${
      codexBonus?.equipped
        ? "bg-sky-950/75 hover:bg-sky-900/90 border-sky-400/50 text-sky-200 shadow-[0_0_10px_rgba(56,189,248,0.25)]"
        : "bg-slate-800/80 hover:bg-slate-700 border-slate-600 text-slate-400"
    }`
  },
    e("span", null, codexBonus?.equipped ? `${codexBonus.gender === "female" ? "♀" : "♂"} ${codexBonus.exactString}` : "🚫 無覺醒者"),
    codexBonus?.equipped && e("span", { className: "font-mono text-amber-300" }, `CP ${(codexBonus.combatPower || 0).toLocaleString()}`)
  )
),
e("div", { className: "flex items-center gap-3 text-xs text-slate-400 mt-0.5 font-mono" },
  e("span", { className: "text-amber-300 font-bold" }, "Lv." + player.level),
  reincarnation.isReincarnated && e("span", {
    className: "text-[10px] px-1.5 py-0.5 rounded bg-purple-950/90 border border-white/60 text-white font-bold shadow-[0_0_10px_rgba(255,255,255,0.45)]",
    title: `已點亮 ${reincarnation.count} 柄輪迴白色小劍，屬性完全保留並覺醒伴生小主靈`
  }, `⚔️ 輪迴·${reincarnation.count}世`),
  reincarnation.clearedSamsaraMap && e("button", {
    onClick: () => { AudioManager.btnClick(); setShowReincarnationModal(true); },
    className: "text-[10px] px-2 py-0.5 rounded-full bg-gradient-to-r from-purple-600 to-amber-500 text-slate-950 font-extrabold animate-pulse shadow"
  }, "✦ 踏入輪迴"),
  e("div", { className: "w-20 sm:w-28 bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700 relative" },
    e("div", {
      className: "bg-gradient-to-r from-amber-500 to-yellow-400 h-full transition-all duration-300",
      style: { width: `${Math.min(100, (player.exp / player.maxExp) * 100)}%` }
    })
  ),
  e("span", { className: "text-[10px] text-amber-400/90" }, `${player.exp}/${player.maxExp}`)
)
          )
        ),
        e("div", { className: "flex items-center gap-2 sm:gap-4" },
          e("button", {
onClick: toggleAudioMute,
className: `p-1.5 rounded-lg border text-xs flex items-center gap-1 transition-all ${
  isMutedState ? "bg-slate-800/80 border-slate-700 text-slate-400" : "bg-amber-950/60 border-amber-500/60 text-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.2)]"
}`,
title: isMutedState ? "開啟背景音樂與音效" : "靜音"
          },
isMutedState ? e(VolumeX, { className: "w-4 h-4 text-slate-400" }) : e(Volume2, { className: "w-4 h-4 text-amber-400" }),
e("span", { className: "hidden sm:inline text-xs font-bold" }, isMutedState ? "靜音" : "音樂中")
          ),
          e("a", {
href: "https://discord.com/channels/1093676338566664264/1112651180963803146",
target: "_blank",
rel: "noopener noreferrer",
onClick: () => AudioManager.btnClick(),
className: "px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 border border-indigo-500/60 rounded-lg text-xs text-white flex items-center gap-1.5 transition-all shadow"
          },
e(MessageSquare, { className: "w-3.5 h-3.5 text-white" }),
e("span", { className: "hidden sm:inline" }, "Discord 頻道")
          ),
          e("button", {
onClick: () => { AudioManager.btnClick(); AudioManager.stopBGM(); SaveManager.saveSaves(accounts, currentAccountId); WuxiaVFX.cleanupAll(); setInBattle(false); setIsGameStarted(false); },
className: "px-2.5 py-1 bg-red-950/60 hover:bg-red-900/80 border border-red-800/60 rounded-lg text-xs text-red-300 flex items-center gap-1.5 transition-all"
          },
e(LogOut, { className: "w-3.5 h-3.5 text-red-400" }),
e("span", { className: "hidden sm:inline" }, "登出")
          ),
          e("button", {
onClick: () => {
  AudioManager.btnClick();
  SaveManager.saveSaves(accounts, currentAccountId);
  WuxiaVFX.cleanupAll();
  setInBattle(false);
  setShowAccountModal(true);
},
className: "px-2.5 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-lg text-xs text-amber-200 flex items-center gap-1.5"
          },
e(Users, { className: "w-3.5 h-3.5 text-amber-400" }),
e("span", { className: "hidden sm:inline" }, "切換角色")
          ),
          e("div", { className: "text-xs text-slate-300 bg-slate-800/80 px-2 py-1 rounded border border-slate-700 hidden sm:flex items-center gap-2" },
e("span", null, "武功: ", e("strong", { className: "text-amber-300" }, `${learnedCount}/${skills.length}`)),
e("span", { className: "text-slate-600" }, "|"),
e("span", null, "歷練: ", e("strong", { className: "text-amber-300" }, `第${getPlayDays()}天`))
          ),
          e("div", { className: "w-[110px] h-[26px] bg-slate-950/80 border border-slate-800 rounded flex items-center justify-center font-mono text-[11px] text-amber-400/90 shadow-inner" },
saveNotify ? e("span", { className: "animate-pulse text-amber-400 flex items-center gap-1" }, e(Sparkles, { className: "w-3 h-3" }), "✦ 已存檔 ✦") : e("span", { className: "text-slate-500 text-[10px]" }, "IDB 自動同步")
          )
        )
      ),

      e("nav", { className: "bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-4 py-2 flex items-center gap-2 overflow-x-auto shadow-inner" },
        [
          { id: "explore", label: "三界境界", icon: MapIcon },
          { id: "character", label: "角色裝備", icon: Shield },
          { id: "skills", label: "武功秘籍", icon: Scroll },
          { id: "cards", label: "五行天靈根", icon: Sparkles },
          { id: "inventory", label: "靜室空間", icon: Package },
          { id: "npc", label: "空界 試煉", icon: Award, locked: !isNpcTrialUnlocked, reqDays: 126, lockMsg: "空界試煉與宗門高人兌換" },
          { id: "audit", label: "效率統計", icon: BarChart3, locked: !isAuditUnlocked, reqDays: 35, lockMsg: "本圖效率統計與自訂掉落追蹤" }
        ].map((tab) => {
          const Icon2 = tab.icon;
          const active = activeTab === tab.id;
          const isLocked = !!tab.locked;
          const reqDays = tab.reqDays || 35;
          const lockMsg = tab.lockMsg || tab.label;
          return e("button", {
key: tab.id,
onClick: () => {
  AudioManager.btnClick();
  if (isLocked) {
    addLog(`🔒 活躍天數未滿 ${reqDays} 天（目前 ${currentPlayStats.activeDaysCount}/${reqDays} 天），${lockMsg}已關閉！`, "danger");
    return;
  }
  setActiveTab(tab.id);
},
title: isLocked ? `未到活躍天數 ${reqDays}（目前 ${currentPlayStats.activeDaysCount}/${reqDays} 天），已關閉${lockMsg}` : undefined,
className: `px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
  isLocked
    ? "bg-slate-900/60 text-slate-500 border border-slate-800/80 cursor-not-allowed opacity-75"
    : active
      ? "bg-amber-600 text-slate-950 shadow-[0_0_15px_rgba(217,119,6,0.4)]"
      : "bg-slate-800/50 text-slate-400 hover:text-slate-200 hover:bg-slate-800"
}`
          },
e(Icon2, { className: "w-4 h-4" }),
e("span", null, isLocked ? `🔒 ${tab.label} (活躍 ${currentPlayStats.activeDaysCount}/${reqDays}天)` : tab.label)
          );
        })
      ),

      e("div", { className: "flex-1 max-w-7xl w-full mx-auto p-4 grid grid-cols-1 lg:grid-cols-3 gap-4" },
        e("div", { className: "lg:col-span-2 space-y-4" },
          activeTab === "explore" && e("div", { className: "bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-4 shadow-xl" },
e("div", { className: "flex items-center justify-between mb-3" },
  e("h2", { className: "text-lg font-bold text-amber-300 flex items-center gap-2" },
    e(MapIcon, { className: "w-5 h-5" }),
    e("span", null, "地圖歷練┌( ಠ‿ಠ)┘ (仙田、洞府二選一)")
  ),
  e("div", { className: "flex items-center gap-2 flex-wrap" },
    e("button", {
      onClick: () => {
        AudioManager.btnClick();
        if (!isNewbieCenterUnlocked) {
          addLog(`🔒 活躍天數未滿 7 天（目前 ${currentPlayStats.activeDaysCount}/7 天），新手中心已關閉！`, "danger");
          return;
        }
        setShowNewbieCenterModal(true);
      },
      title: isNewbieCenterUnlocked
        ? "開啟地圖新手中心（新手引導、免費回氣調息與新手補給）"
        : `未到活躍天數 7（目前 ${currentPlayStats.activeDaysCount}/7 天），新手中心已關閉`,
      className: isNewbieCenterUnlocked
        ? "px-2.5 py-1 bg-emerald-950/80 hover:bg-emerald-900/90 text-emerald-300 border border-emerald-500/50 rounded-lg text-xs font-bold flex items-center gap-1 shadow-[0_0_12px_rgba(16,185,129,0.25)] transition-all"
        : "px-2.5 py-1 bg-slate-900/70 text-slate-500 border border-slate-800 rounded-lg text-xs font-mono flex items-center gap-1 cursor-not-allowed opacity-75"
    },
      e(Compass, { className: "w-3.5 h-3.5" }),
      e("span", null, isNewbieCenterUnlocked ? "新手中心" : `🔒 新手中心 (${currentPlayStats.activeDaysCount}/7天)`)
    ),
    e("button", {
      onClick: () => { AudioManager.btnClick(); setIsMapListOpen(!isMapListOpen); },
      className: "px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-amber-400 hover:text-amber-300 border border-slate-700 rounded-lg text-xs font-mono flex items-center gap-1 transition-all"
    },
      e("span", null, isMapListOpen ? "收起地圖列表" : "打開地圖列表"),
      isMapListOpen ? e(ChevronUp, { className: "w-3.5 h-3.5" }) : e(ChevronDown, { className: "w-3.5 h-3.5" })
    )
  )
),
isElementSwitchAndColorUnlocked && e("div", { className: "flex items-center justify-between flex-wrap gap-2 mb-3 px-3 py-2 rounded-xl bg-slate-950/75 border border-amber-500/25 text-xs" },
  e("div", { className: "flex items-center gap-1.5 text-amber-300 font-bold" },
    e(Sparkles, { className: "w-3.5 h-3.5 text-amber-400" }),
    e("span", null, `五行天靈根雙修切換 (${equippedCards.length}/2)：`)
  ),
  e("div", { className: "flex items-center gap-1.5 flex-wrap" },
    CARDS_DATABASE.map((c) => {
      const slotIdx = equippedCards.indexOf(c.id);
      const isActive = slotIdx !== -1;
      const elemLabel = { fire: "火", earth: "土", gold: "金", wood: "木", water: "水" }[c.element] || c.element;
      return e("button", {
        key: c.id,
        onClick: () => {
          AudioManager.btnClick();
          if (!isElementSwitchAndColorUnlocked) return;
          if (isActive) {
            setEquippedCards((prev) => prev.filter((id) => id !== c.id));
            addLog(`卸下天靈根【${c.name}】`, "info");
          } else if (equippedCards.length < 2) {
            const roleName = equippedCards.length === 0 ? "主修" : "副修";
            setEquippedCards((prev) => [...prev, c.id]);
            addLog(`裝載${roleName}天靈根【${c.name}】，雙靈根共鳴已啟動！`, "legend");
          } else {
            const replaced = CARDS_DATABASE.find((x) => x.id === equippedCards[0]);
            setEquippedCards((prev) => [prev[1], c.id]);
            addLog(`已達 2 張上限，替換【${replaced ? replaced.name : "舊靈根"}】為【${c.name}】！`, "legend");
          }
        },
        className: `px-2.5 py-1 rounded-lg font-bold transition-all border ${
          isActive
            ? "bg-amber-500 text-slate-950 border-amber-200 shadow-[0_0_12px_rgba(245,158,11,0.6)] scale-105"
            : "bg-slate-900/90 text-slate-300 border-slate-700 hover:border-amber-500/50"
        }`
      }, isActive ? `${elemLabel}靈根·${slotIdx === 0 ? "主" : "副"}` : `${elemLabel}靈根`);
    })
  )
),
MAPS_DATABASE[currentMapIndex]?.id === "map_5" && (() => {
  const totalPassedWorlds = reincarnation.count || 0;
  const displaySlots = Math.max(12, totalPassedWorlds);
  const isTwelveComplete = totalPassedWorlds >= 12;
  return e("div", {
    className: "mb-3 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-slate-950/90 via-purple-950/35 to-slate-950/90 border border-white/25 shadow-[0_0_20px_rgba(255,255,255,0.08)] space-y-2.5"
  },
    e("div", { className: "flex flex-wrap items-center justify-between gap-2 text-xs" },
      e("div", { className: "flex items-center gap-2 font-bold text-slate-100" },
        e("span", { className: "text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]" }, "⚔️ 輪迴境考・歷世劍陣"),
        e("span", { className: `text-[11px] font-mono px-2 py-0.5 rounded-full border ${isTwelveComplete ? "bg-amber-400/25 text-amber-200 border-amber-300/70 shadow-[0_0_12px_rgba(251,191,36,0.5)]" : "bg-white/15 text-white border-white/30"}` },
          isTwelveComplete ? `✦ 十二輪迴盡化劍圓滿 (${totalPassedWorlds}世)` : `已亮起 ${totalPassedWorlds} / 12 世白劍`
        )
      ),
      e("div", { className: "flex items-center gap-2 text-[11px] font-mono text-amber-300" },
        e("span", null, `每轉一世消耗：${REINCARNATION_SPIRIT_COST.toLocaleString()} 靈氣`),
        reincarnation.clearedSamsaraMap && e("button", {
          onClick: () => { AudioManager.btnClick(); setShowReincarnationModal(true); },
          className: "px-2.5 py-0.5 rounded-full bg-white text-slate-950 font-extrabold hover:bg-amber-200 transition-all shadow-[0_0_12px_rgba(255,255,255,0.8)]"
        }, "✦ 耗靈氣轉世點亮下一劍")
      )
    ),
    e("div", { className: "flex flex-col sm:flex-row items-center gap-3 pt-0.5" },
      e("div", {
        className: "relative shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden border border-white/40 bg-slate-950/80 shadow-[0_0_18px_rgba(192,132,252,0.45)] flex items-center justify-center group"
      },
        e("img", {
          src: "https://lh3.googleusercontent.com/pw/AP1GczNs_2QVMMfEzqqDNKXSINNLIn53Ird63TGKthVY525WoYNfNjb5kyqGjCDb5fgM7GTGqPu-iDMntVNZzzRpKHh0wjjx2WjeAu3u82rNPiEcyKTS77U=w2400",
          alt: "輪迴境考・歷世劍陣法相",
          className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        }),
        e("div", {
          className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent py-0.5 px-1.5 text-center"
        },
          e("span", { className: "text-[9px] font-mono tracking-wider text-amber-200/95 font-bold" }, "十二輪迴盡化劍")
        )
      ),
      e("div", { className: "flex-1 flex items-center gap-2 flex-wrap justify-center sm:justify-start" },
      Array.from({ length: displaySlots }, (_, idx) => {
        const worldNum = idx + 1;
        const isLit = worldNum <= totalPassedWorlds;
        const isReadyNext = !isLit && worldNum === totalPassedWorlds + 1 && reincarnation.clearedSamsaraMap;
        return e("div", {
          key: worldNum,
          onClick: () => {
            if (isReadyNext) {
              AudioManager.btnClick();
              setShowReincarnationModal(true);
            }
          },
          title: isLit
            ? `第 ${worldNum} 世：已達成輪迴轉世（白色小劍已點亮｜+1 小主靈）`
            : isReadyNext
              ? `第 ${worldNum} 世：已通過輪迴境考，點擊消耗 ${REINCARNATION_SPIRIT_COST.toLocaleString()} 靈氣轉世並點亮白劍！`
              : `第 ${worldNum} 世：尚未達成`,
          className: `flex flex-col items-center justify-center px-2 py-1.5 rounded-lg border transition-all select-none ${
            isLit
              ? "bg-white/15 border-white/80 text-white shadow-[0_0_14px_rgba(255,255,255,0.45)]"
              : isReadyNext
                ? "bg-amber-500/20 border-amber-300/80 text-amber-200 cursor-pointer animate-pulse"
                : "bg-slate-900/60 border-slate-800 text-slate-600 opacity-55"
          }`
        },
          e("svg", {
            className: `w-4 h-6 ${isLit ? "white-sword-lit text-white" : isReadyNext ? "text-amber-300" : "text-slate-600"}`,
            viewBox: "0 0 24 36",
            fill: "none"
          },
            e("path", {
              d: "M12 2 L15 8 L14 24 L10 24 L9 8 Z",
              fill: isLit ? "#ffffff" : "currentColor"
            }),
            e("rect", {
              x: "6", y: "24", width: "12", height: "2.5", rx: "1",
              fill: isLit ? "#ffffff" : "currentColor"
            }),
            e("rect", {
              x: "10.7", y: "26.5", width: "2.6", height: "5.5", rx: "0.8",
              fill: isLit ? "#e2e8f0" : "currentColor"
            }),
            e("circle", {
              cx: "12", cy: "33.5", r: "1.6",
              fill: isLit ? "#ffffff" : "currentColor"
            })
          ),
          e("span", { className: "text-[9px] font-mono font-bold mt-0.5" }, `第${worldNum}世`)
        );
      })
      )
    )
  );
})(),
isMapListOpen && e("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4 transition-all duration-300" },
  MAPS_DATABASE.map((map, idx) => {
    const locked = player.level < map.reqLevel;
    const mutexLocked = isMapMutexLocked(map);
    const prereqMissing = isMapPrereqMissing(map);
    const selected = currentMapIndex === idx;
    return e("button", {
      key: map.id,
      onClick: () => { AudioManager.btnClick(); setSelectedMapForDialog(map); },
      className: `p-3 rounded-xl border text-left transition-all relative overflow-hidden ${
        selected ? "bg-gradient-to-br from-amber-950/60 to-slate-900 border-amber-500 shadow-lg" : mutexLocked ? "bg-red-950/20 border-red-900/50 opacity-65" : (locked || prereqMissing) ? "bg-slate-950/40 border-slate-800 opacity-75" : "bg-slate-900 border-slate-700 hover:border-amber-500/60"
      }`
    },
      e("div", { className: "flex items-center justify-between" },
        e("div", { className: "font-bold text-amber-200 text-sm truncate" }, map.name),
        selected && e("span", { className: "text-[10px] bg-amber-600 text-slate-950 px-1.5 py-0.5 rounded font-bold" }, "當前")
      ),
      e("div", { className: "text-xs text-slate-400 mt-1" }, "需 Lv." + map.reqLevel),
      mutexLocked && e("div", { className: "text-[10px] text-red-400 font-bold mt-1" }, "🔒 宗門永久封印"),
      !mutexLocked && prereqMissing && e("div", { className: "text-[10px] text-amber-400 font-bold mt-1" }, "⚠️ 須先踏入【三清洞府】"),
      !mutexLocked && !prereqMissing && locked && e("div", { className: "text-[10px] text-red-400 font-bold mt-1" }, "境界尚未解鎖")
    );
  })
),
e("div", { id: "battle-view", className: "flex items-center justify-center p-2 relative" },
  e("div", { 
    id: "active-monster-box",
    className: `relative w-full max-w-[420px] aspect-square rounded-full border-4 border-amber-600/60 p-6 bg-gradient-to-b ${MAPS_DATABASE[currentMapIndex].bg} shadow-[0_0_50px_rgba(217,119,6,0.25)] flex flex-col items-center justify-between text-center overflow-visible transition-all duration-500 ${isWuxiaVfxUnlocked && inBattle && currentMonster && currentMonster.isBoss ? 'vfx-boss-aura boss-shake-effect border-red-500/80' : ''}` 
  },
    e("div", { 
      className: "absolute -inset-3 pointer-events-none z-20 overflow-visible",
      style: { animation: "counterClockwiseSpin 9.33s linear infinite" }
    },
      e("svg", { className: "w-full h-full", viewBox: "0 0 226 226", fill: "none" },
        e("defs", null,
          e("linearGradient", { id: "trailGlow", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
            e("stop", { offset: "0%", stopColor: "#ffffff", stopOpacity: "0.85" }),
            e("stop", { offset: "50%", stopColor: "#38bdf8", stopOpacity: "0.4" }),
            e("stop", { offset: "100%", stopColor: "#818cf8", stopOpacity: "0" })
          ),
          e("filter", { id: "arcShadow", x: "-20%", y: "-20%", width: "140%", height: "140%" },
            e("feDropShadow", { dx: "0", dy: "3", stdDeviation: "3", floodColor: "#000000", floodOpacity: "0.6" })
          )
        ),
        e("path", { d: "M 113 5 A 108 108 0 0 0 34 34", stroke: "url(#trailGlow)", strokeWidth: "3.5", strokeLinecap: "round", opacity: "0.8", filter: "url(#arcShadow) drop-shadow(0 0 8px rgba(56, 189, 248, 0.75))" }),
        e("path", { d: "M 221 113 A 108 108 0 0 0 192 34", stroke: "url(#trailGlow)", strokeWidth: "3.5", strokeLinecap: "round", opacity: "0.8", filter: "url(#arcShadow) drop-shadow(0 0 8px rgba(56, 189, 248, 0.75))" }),
        e("path", { d: "M 113 221 A 108 108 0 0 0 192 192", stroke: "url(#trailGlow)", strokeWidth: "3.5", strokeLinecap: "round", opacity: "0.8", filter: "url(#arcShadow) drop-shadow(0 0 8px rgba(56, 189, 248, 0.75))" }),
        e("path", { d: "M 5 113 A 108 108 0 0 0 34 192", stroke: "url(#trailGlow)", strokeWidth: "3.5", strokeLinecap: "round", opacity: "0.8", filter: "url(#arcShadow) drop-shadow(0 0 8px rgba(56, 189, 248, 0.75))" })
      )
    ),
    e(WanderingFishGroup, { playerLevel: player.level, activeElements: stats.activeElements, reincarnationCount: reincarnation.count || 0, inBattle, resonancePulseKey: fishResonancePulseKey }),
    isWuxiaVfxUnlocked && spiritPulseActive && e("div", { className: "vfx-spirit-domain-wave" }),
    littleSpiritCount > 0 && e("div", {
      title: `伴生小主靈 ×${littleSpiritCount} 尊（輪迴第 ${reincarnation.count || 1} 世）｜每 29 秒發動場域威壓，共造成 ${spiritTotalFixedDmg.toLocaleString()} 點無視防禦固定真實傷害`,
      className: `little-spirit-orb ${spiritPulseActive ? "is-casting" : ""} absolute -top-3 -left-3 sm:top-2 sm:left-2 z-40 flex items-center gap-2 bg-slate-950/90 border border-purple-400/80 rounded-full pl-1.5 pr-3 py-1 shadow-[0_0_22px_rgba(192,132,252,0.8)] select-none`
    },
      e("div", { className: "relative w-9 h-9 flex items-center justify-center shrink-0" },
        e("svg", { className: "w-9 h-9 -rotate-90 absolute inset-0 z-10 pointer-events-none", viewBox: "0 0 36 36" },
          e("circle", { cx: "18", cy: "18", r: "16", fill: "none", stroke: "rgba(250, 204, 21, 0.25)", strokeWidth: "2.5" }),
          e("circle", {
            cx: "18", cy: "18", r: "16", fill: "none",
            stroke: spiritCooldown <= 5 ? "#facc15" : "#c084fc",
            strokeWidth: "2.5",
            strokeDasharray: "100.5",
            strokeDashoffset: `${100.5 * (spiritCooldown / 29)}`,
            strokeLinecap: "round",
            style: { transition: "stroke-dashoffset 0.9s linear" }
          })
        ),
        e("div", { className: "w-7 h-7 rounded-full overflow-hidden bg-purple-950 flex items-center justify-center border border-amber-300/60" },
          e("img", {
            src: "https://lh3.googleusercontent.com/pw/AP1GczMpVT9t9l_Jibo8Dqni9fHod_zREWcQzFm4mLhO7GECHWyw1cKw6oirx7_iGTs_Ned236dWcADnHZNhCpeVbRteNCqRgVgGrwFDXphr5gsJzFjVHsc=w2400",
            alt: "小主靈",
            className: "little-spirit-avatar",
            onError: (ev) => {
              ev.currentTarget.style.display = "none";
              if (ev.currentTarget.nextSibling) ev.currentTarget.nextSibling.style.display = "inline";
            }
          }),
          e("span", {
            style: { display: "none" },
            className: "little-spirit-halo text-[11px] font-extrabold text-amber-200 drop-shadow-[0_0_6px_rgba(250,204,21,0.95)]"
          }, "靈")
        ),
        littleSpiritCount > 1 && e("span", {
          className: "absolute -bottom-1 -right-1 z-20 px-1 rounded-full bg-amber-400 text-slate-950 text-[9px] font-black leading-tight shadow"
        }, `×${littleSpiritCount}`)
      ),
      e("div", { className: "text-left leading-tight" },
        e("div", { className: "text-[10px] font-bold text-purple-200 flex items-center gap-1" },
          e("span", null, littleSpiritCount > 1 ? `小主靈×${littleSpiritCount}` : "小主靈"),
          e("span", { className: "text-[9px] text-amber-300 font-mono" }, `真傷${spiritTotalFixedDmg.toLocaleString()}`)
        ),
        e("div", { className: "text-[10px] font-mono text-amber-300 font-bold flex items-center gap-1" },
          e("span", null, inBattle ? `蓄力 ${spiritCooldown}s` : "待戰 29s"),
          littleSpiritCount > 1 && e("span", { className: "text-[9px] text-purple-300" }, `(${Array.from({ length: Math.min(5, littleSpiritCount) }, () => "✦").join("")}${littleSpiritCount > 5 ? "+" : ""})`)
        )
      )
    ),
    e("div", { className: "absolute inset-0 rounded-full border border-amber-300/20 animate-pulse pointer-events-none" }),
    e("div", { className: "absolute -inset-1 rounded-full bg-gradient-to-r from-amber-500/10 via-red-500/10 to-amber-500/10 blur-xl pointer-events-none" }),
    !inBattle ? e("div", { className: "flex flex-col items-center justify-center my-auto space-y-3 z-10 px-4" },
      e("div", { className: "w-16 h-16 rounded-full bg-amber-950/80 border-2 border-amber-500 flex items-center justify-center text-amber-300 font-bold text-2xl shadow-[0_0_20px_rgba(217,119,6,0.5)] animate-pulse" }, "陣"),
      e("h3", { className: "text-xl font-bold text-amber-200" }, MAPS_DATABASE[currentMapIndex].name),
      e("div", { className: "text-xs text-slate-300 max-w-xs whitespace-pre-line leading-relaxed" }, MAPS_DATABASE[currentMapIndex].desc),
      e("button", {
        onClick: startBattle,
        className: "px-6 py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-bold rounded-full shadow-[0_0_20px_rgba(217,119,6,0.5)] border border-amber-200 transition-all transform hover:scale-105"
      }, "轉化對決"),
      MAPS_DATABASE[currentMapIndex].id === "map_5" && reincarnation.clearedSamsaraMap && e("button", {
        onClick: () => { AudioManager.btnClick(); setShowReincarnationModal(true); },
        className: "px-5 py-2 bg-gradient-to-r from-purple-600 via-fuchsia-500 to-amber-500 hover:brightness-110 text-white font-extrabold rounded-full shadow-[0_0_25px_rgba(192,132,252,0.8)] border border-amber-200 text-xs animate-bounce"
      }, "✦ 完成考驗・進入輪迴系統")
    ) : e("div", { className: "w-full h-full flex flex-col justify-between py-2 z-10" },
      e("div", { className: "flex flex-col items-center bg-slate-950/80 p-3 rounded-2xl border border-amber-500/40 shadow-md" },
        e("div", { className: "flex items-center gap-1.5" },
          e("span", { className: "text-[11px] text-red-400 font-bold" }, currentMonster.isBoss ? "【頭目 Boss】" : "【野生怪物】"),
          doMobTransform && currentMonster.isBoss && currentMonster.transformTo && e("span", { className: "text-[10px] px-1.5 py-0.2 rounded bg-purple-950/90 text-purple-200 border border-purple-400/50 font-mono" }, "⚡ 多段變身"),
          currentMonster.element && e("span", { className: "text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-amber-300 border border-amber-500/30 font-mono" }, `屬性:${currentMonster.element}`)
        ),
        e("span", { className: "font-bold text-slate-100 text-base" }, currentMonster.name),
        e("div", { className: "w-full mt-1" },
          e("div", { className: "flex justify-between text-[10px] text-slate-400 font-mono mb-0.5" },
            e("span", null, "血量 HP"),
            e("span", null, `${monsterHp} / ${currentMonster.maxHp}`)
          ),
          e("div", { className: "w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-700" },
            e("div", { className: "bg-gradient-to-r from-red-600 to-red-400 h-full transition-all duration-300", style: { width: `${(monsterHp / currentMonster.maxHp) * 100}%` } })
          )
        )
      ),
      e("div", { className: "my-auto flex flex-col items-center justify-center gap-1" },
        currentMonster.image ? e("img", {
          src: currentMonster.image,
          alt: currentMonster.name,
          className: "w-20 h-20 object-cover rounded-full border-2 border-amber-400 shadow-[0_0_25px_rgba(217,119,6,0.5)]"
        }) : e("div", { className: "w-20 h-20 rounded-full border-2 border-amber-400/50 flex items-center justify-center bg-slate-950/90 shadow-[0_0_25px_rgba(217,119,6,0.4)] animate-[spin_30s_linear_infinite]" },
          e("svg", { className: "w-12 h-12 text-amber-500", viewBox: "0 0 200 200", fill: "currentColor" },
            e("path", { d: "M 100,0 A 100,100 0 0,0 100,200 A 50,50 0 0,1 100,100 A 50,50 0 0,0 100,0 Z" }),
            e("circle", { cx: "100", cy: "50", r: "12", fill: "#020617" }),
            e("circle", { cx: "100", cy: "150", r: "12", fill: "currentColor" })
          )
        )
      ),
      e("div", { className: "space-y-1.5" },
        e("button", {
          onClick: () => playerAttack(),
          className: "w-full py-2 bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1 shadow-md border border-red-400/30"
        },
          e(Sword, { className: "w-3.5 h-3.5" }),
          e("span", null, "恢復◓吸氣吐氣一次")
        ),
        e("div", { className: "grid grid-cols-2 gap-1.5" },
          skills.filter((s) => s.learned && s.type === "active").map((sk) => e("button", {
            key: sk.id,
            onClick: () => playerAttack(sk),
            className: "py-1.5 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg text-[11px] flex items-center justify-center gap-1 shadow truncate px-1"
          },
            e(Zap, { className: "w-3 h-3 flex-shrink-0" }),
            e("span", { className: "truncate" }, sk.name)
          ))
        )
      )
    )
  )
)
          ),

          activeTab === "character" && e("div", { className: "bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4" },
e("div", { className: "flex items-center justify-between border-b border-slate-800 pb-3" },
  e("h2", { className: "text-lg font-bold text-amber-300 flex items-center gap-2" },
    e(Shield, { className: "w-5 h-5" }),
    e("span", null, "角色屬性與裝備"),
    e("button", {
      onClick: () => { AudioManager.btnClick(); setShowStatHelpModal(true); },
      className: "ml-2 text-slate-400 hover:text-amber-300 transition-all",
      title: "屬性說明"
    }, e(HelpCircle, { className: "w-4 h-4" }))
  ),
  e("button", {
    onClick: autoEquipBest,
    className: "px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg text-xs shadow transition-all"
  }, "一鍵最高戰力穿戴")
),
e("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" },
  e("div", { className: "bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-2.5" },
    e("div", { className: "flex items-center justify-between border-b border-slate-800 pb-1" },
      e("h3", { className: "font-bold text-amber-200 text-sm" }, "當前戰鬥屬性 (引擎)"),
      e("button", {
        onClick: () => { AudioManager.btnClick(); setShowStatHelpModal(true); },
        className: "text-[11px] text-amber-400 hover:underline flex items-center gap-1"
      }, "查看屬性說明")
    ),
    e("div", { className: "grid grid-cols-2 gap-2 text-xs font-mono" },
      e("div", { className: "bg-slate-900/80 p-2 rounded border border-slate-800" },
        e("span", { className: "text-slate-400 block" }, "攻擊力 (ATK + 骰)"),
        e("span", { className: "text-amber-400 font-bold text-sm" }, `${stats.finalAtk} + 1D${stats.weaponDice}`)
      ),
      e("div", { className: "bg-slate-900/80 p-2 rounded border border-slate-800" },
        e("span", { className: "text-slate-400 block" }, "防禦力 / 命中"),
        e("span", { className: "text-blue-400 font-bold text-sm" }, `${stats.finalDef} / +${stats.hitBonus}`)
      ),
      e("div", { className: "bg-slate-900/80 p-2 rounded border border-slate-800" },
        e("span", { className: "text-slate-400 block" }, "最大生命 (HP)"),
        e("span", { className: "text-red-400 font-bold text-sm" }, `${player.hp} / ${stats.finalMaxHp}`)
      ),
      e("div", { className: "bg-slate-900/80 p-2 rounded border border-slate-800" },
        e("span", { className: "text-slate-400 block" }, "最大內力 (MP)"),
        e("span", { className: "text-cyan-400 font-bold text-sm" }, `${player.mp} / ${stats.finalMaxMp}`)
      ),
      e("div", { className: "bg-slate-900/80 p-2 rounded border border-slate-800" },
        e("span", { className: "text-slate-400 block" }, isComboResonanceUnlocked ? "暴擊率 / 雙擊率" : "暴擊率 / 暴擊傷害"),
        e("span", { className: "text-yellow-400 font-bold text-sm" }, isComboResonanceUnlocked
          ? `${(stats.finalCrit * 100).toFixed(0)}% / ${(stats.comboChance * 100).toFixed(0)}%`
          : `${(stats.finalCrit * 100).toFixed(0)}% / ${(stats.finalCritDmg * 100).toFixed(0)}%`)
      ),
      e("div", { className: "bg-slate-900/80 p-2 rounded border border-slate-800" },
        e("span", { className: "text-slate-400 block" }, "閃避 / 雙靈根屬性"),
        e("span", { className: "text-emerald-400 font-bold text-sm" }, `${(stats.finalDodge * 100).toFixed(0)}% / ${stats.activeElements.length > 0 ? stats.activeElements.join("+") : "none"}`)
      ),
      e("div", { className: "col-span-2 bg-purple-950/30 p-2 rounded border border-purple-500/35 flex items-center justify-between" },
        e("span", { className: "text-purple-200" }, `輪迴世數：第 ${reincarnation.count || 0} 世（伴生小主靈 ×${littleSpiritCount}）`),
        e("span", { className: "text-amber-300 font-bold" }, littleSpiritCount > 0 ? `每 29s 場域真傷 ${spiritTotalFixedDmg.toLocaleString()}` : "未輪迴 (0 真傷)")
      )
    )
  ),
  e("div", { className: "grid grid-cols-2 gap-2" },
    Object.keys(SLOT_MAP).map((slot) => {
      const item = equipment[slot];
      return e("div", { key: slot, className: "bg-slate-950/70 p-2.5 rounded-xl border border-slate-800 flex flex-col justify-between" },
        e("div", { className: "flex items-center justify-between text-xs mb-1" },
          e("span", { className: "text-slate-400" }, SLOT_MAP[slot]),
          item && e("button", {
            onClick: () => enhanceItem(slot),
            className: "text-[10px] bg-slate-800 hover:bg-amber-950 text-amber-300 px-1.5 py-0.5 rounded border border-slate-700"
          }, "進階 +" + item.enhance)
        ),
        item ? e("div", null,
          e("div", { className: `font-bold text-xs ${RARITY_MAP[item.rarity].color}` }, `${item.name} ${item.enhance > 0 ? "+" + item.enhance : ""}`),
          e("button", { onClick: () => unequipItem(slot), className: "mt-1 text-[10px] text-red-400 hover:underline" }, "卸下")
        ) : e("div", { className: "text-xs text-slate-600 font-italic py-1" }, "未裝備")
      );
    })
  )
)
          ),

          activeTab === "skills" && (() => {
const filteredSkills = skills.filter((sk) => {
  const q = skillSearchQuery.trim().toLowerCase();
  const matchSearch = !q ||
    sk.name.toLowerCase().includes(q) ||
    (sk.desc && sk.desc.toLowerCase().includes(q)) ||
    (sk.school && sk.school.toLowerCase().includes(q)) ||
    (sk.mantra && sk.mantra.toLowerCase().includes(q)) ||
    (sk.notes && sk.notes.toLowerCase().includes(q)) ||
    (sk.history && sk.history.toLowerCase().includes(q));
  if (skillFilterType === "all") return matchSearch;
  if (skillFilterType === "learned") return matchSearch && sk.learned;
  return matchSearch && sk.type === skillFilterType;
});

return e("div", { className: "bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3" },
  e("div", { className: "flex items-center justify-between flex-wrap gap-2" },
    e("h2", { className: "text-lg font-bold text-amber-300 flex items-center gap-2" },
      e(Scroll, { className: "w-5 h-5" }),
      e("span", null, "武功修練與領悟 ❋ 靈氣復甦 1折活動中 ❋")
    ),
    e("span", { className: "text-xs text-amber-400/90 font-mono" }, `已領悟 ${learnedCount} / ${skills.length}`)
  ),
  e("div", { className: "flex flex-col sm:flex-row gap-2 items-center" },
    e("div", { className: "relative flex-1 w-full" },
      e(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-2.5" }),
      e("input", {
        type: "text",
        value: skillSearchQuery,
        onChange: (ev) => setSkillSearchQuery(ev.target.value),
        placeholder: "搜尋功法名稱、流派、口訣或註解...",
        className: "w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-100 focus:border-amber-500"
      })
    ),
    e("div", { className: "flex gap-1.5 w-full sm:w-auto overflow-x-auto pb-0.5" },
      [
        { id: "all", label: "全部" },
        { id: "active", label: "主動招式" },
        { id: "passive", label: "被動心法" },
        { id: "learned", label: "已領悟" }
      ].map((ft) => e("button", {
        key: ft.id,
        type: "button",
        onClick: () => { AudioManager.btnClick(); setSkillFilterType(ft.id); },
        className: `px-2.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
          skillFilterType === ft.id ? "bg-amber-600 text-slate-950" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
        }`
      }, ft.label))
    )
  ),
  e("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[600px] overflow-y-auto pr-1" },
    filteredSkills.length === 0
      ? e("div", { className: "col-span-2 text-center text-slate-500 py-8 text-sm" }, "沒有找到符合條件的武功秘籍")
      : filteredSkills.map((skill) => e("div", { key: skill.id, className: "bg-slate-950/80 border border-slate-800 p-3 rounded-xl flex flex-col justify-between space-y-2.5" },
        e("div", null,
          e("div", { className: "flex items-center justify-between gap-2 mb-1" },
            e("span", { className: "font-bold text-amber-200 text-sm" }, skill.name),
            e("div", { className: "flex items-center gap-1" },
              skill.school && e("span", { className: "text-[10px] text-amber-400/90 bg-amber-950/50 border border-amber-700/40 px-1.5 py-0.5 rounded font-iansui" }, skill.school),
              e("span", { className: "text-xs text-slate-400 border border-slate-700 px-1.5 py-0.5 rounded" }, skill.typeText)
            )
          ),
          e("p", { className: "text-xs text-slate-400" }, skill.desc)
        ),
        e("div", { className: "grid grid-cols-2 gap-1.5 pt-1 items-stretch" },
          e("button", {
            type: "button",
            onClick: () => { AudioManager.btnClick(); setSelectedSkillForDialog(skill); },
            className: "btn-open-scroll w-full py-1.5 px-2 font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 whitespace-nowrap"
          },
            e(Scroll, { className: "w-3.5 h-3.5 text-amber-400 scroll-icon flex-shrink-0" }),
            e("span", { className: "font-iansui tracking-wider" }, "翻開秘笈")
          ),
          skill.learned ? e("div", { className: "text-xs text-emerald-400 font-bold flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-emerald-950/35 border border-emerald-700/40 whitespace-nowrap" },
            e(Check, { className: "w-3.5 h-3.5 flex-shrink-0" }),
            e("span", null, "已領悟功法")
          ) : e("button", {
            type: "button",
            onClick: () => {
              AudioManager.btnClick();
              if (player.coins < skill.price) {
                addLog("靈石不足，無法購買此秘籍！", "danger");
                return;
              }
              setPlayer((p) => __spreadProps(__spreadValues({}, p), { coins: p.coins - skill.price }));
              setSkills((prev) => prev.map((s) => s.id === skill.id ? __spreadProps(__spreadValues({}, s), { learned: true }) : s));
              addLog(`成功修練【${skill.name}】！`, "legend");
            },
            className: "w-full py-1.5 px-2 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs rounded-lg transition-all whitespace-nowrap"
          }, `修練領悟 (${skill.price} 靈石)`)
        )
      ))
  )
);
          })(),activeTab === "cards" && e("div", { className: "bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4" },
e("div", { className: "flex flex-wrap items-center justify-between gap-2" },
  e("div", { className: "flex items-center gap-2 flex-wrap" },
    e("h2", { className: "text-lg font-bold text-amber-300 flex items-center gap-2" },
      e(Sparkles, { className: "w-5 h-5" }),
      e("span", null, "五行天靈根 (可任選 2 種雙修共鳴)")
    ),
    e("span", { className: "text-xs font-mono px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40 font-bold" },
      `已裝備 ${equippedCards.length} / 2 種`
    )
  ),
  e("button", {
    onClick: () => { AudioManager.btnClick(); setShowBailiSimulatorModal(true); },
    className: "px-3 py-1.5 bg-gradient-to-r from-amber-600/80 to-amber-500/80 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-bold rounded-xl text-xs shadow border border-amber-300/60 flex items-center gap-1.5 font-iansui"
  },
    e(Compass, { className: "w-3.5 h-3.5" }),
    e("span", null, "百里三卷八字九星模擬器")
  )
),
e("div", { className: "flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-950/75 border border-amber-500/25 text-xs text-slate-300" },
  e("div", { className: "flex items-center gap-2 flex-wrap" },
    e("span", { className: "text-amber-300 font-bold" }, "當前雙修配置："),
    [0, 1].map((idx) => {
      const cid = equippedCards[idx];
      const cardObj = cid ? CARDS_DATABASE.find((x) => x.id === cid) : null;
      return e("span", {
        key: idx,
        className: `px-2.5 py-0.5 rounded-lg border font-bold ${
          cardObj
            ? "bg-amber-950/70 border-amber-400/60 text-amber-200"
            : "bg-slate-900 border-slate-700 text-slate-500"
        }`
      }, `${idx === 0 ? "靈根位①（主修）" : "靈根位②（副修）"}：${cardObj ? cardObj.name : "未選擇"}`);
    })
  ),
  equippedCards.length > 0 && e("button", {
    onClick: () => {
      AudioManager.btnClick();
      setEquippedCards([]);
      addLog("已清空全部天靈根配置。", "info");
    },
    className: "text-[11px] text-slate-400 hover:text-red-300 underline"
  }, "全部卸下")
),
e("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3" },
  CARDS_DATABASE.map((c) => {
    const slotIdx = equippedCards.indexOf(c.id);
    const isEq = slotIdx !== -1;
    const CardIcon = ICON_MAP[c.iconName] || Sparkles;
    return e("div", {
      key: c.id,
      onClick: () => {
        AudioManager.btnClick();
        if (isEq) {
          setEquippedCards((prev) => prev.filter((id) => id !== c.id));
          addLog(`卸下天靈根【${c.name}】`, "info");
        } else if (equippedCards.length < 2) {
          const roleName = equippedCards.length === 0 ? "主修（靈根位①）" : "副修（靈根位②）";
          setEquippedCards((prev) => [...prev, c.id]);
          addLog(`裝載${roleName}天靈根【${c.name}】，雙靈根加成與共鳴已連動！`, "legend");
        } else {
          const replaced = CARDS_DATABASE.find((x) => x.id === equippedCards[0]);
          setEquippedCards((prev) => [prev[1], c.id]);
          addLog(`已滿 2 種靈根，自動替換【${replaced ? replaced.name : "舊靈根"}】為【${c.name}】！`, "legend");
        }
      },
      className: `p-4 rounded-2xl border cursor-pointer transition-all bg-gradient-to-br ${c.color} ${
        isEq ? "border-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.4)] scale-[1.02]" : "border-slate-700/60 opacity-80 hover:opacity-100"
      }`
    },
      e("div", { className: "flex items-center justify-between mb-2" },
        e("div", { className: "flex items-center gap-2" },
          e(CardIcon, { className: "w-5 h-5 text-white" }),
          e("span", { className: "font-bold text-white text-sm" }, c.name)
        ),
        isEq
          ? e("span", { className: "text-[10px] bg-amber-400 text-slate-950 font-extrabold px-2 py-0.5 rounded-full" }, slotIdx === 0 ? "靈根① · 主修" : "靈根② · 副修")
          : e("span", { className: "text-[10px] bg-black/40 text-slate-200 px-2 py-0.5 rounded-full border border-white/15" }, equippedCards.length < 2 ? "點擊裝備" : "點擊替換")
      ),
      e("p", { className: "text-xs text-slate-100/90 font-medium" },
        isComboResonanceUnlocked
          ? c.effect
          : (c.id === "card_gold"
              ? "暴擊率 +15%（賦予金屬性攻擊，剋木）"
              : c.id === "card_water"
                ? "內力上限 +150（賦予水屬性攻擊，剋火）"
                : c.effect)
      )
    );
  })
)
          ),

          activeTab === "inventory" && e("div", { className: "bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4" },
e("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2" },
  e("h2", { className: "text-lg font-bold text-amber-300 flex items-center gap-2" },
    e(Package, { className: "w-5 h-5" }),
    e("span", null, "靜室空間")
  ),
  e("button", {
    onClick: restAtInn,
    className: "px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold rounded-xl text-xs shadow"
  }, "靜室打坐 (30縷靈氣全回復)")
),
e("div", { className: "flex flex-col sm:flex-row gap-2" },
  e("div", { className: "relative flex-1" },
    e(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" }),
    e("input", {
      type: "text",
      value: inventorySearchQuery,
      onChange: (ev) => setInventorySearchQuery(ev.target.value),
      placeholder: "搜尋法寶、輔品或試煉...",
      className: "w-full bg-slate-950/80 border border-slate-700 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
    })
  ),
  e("div", { className: "flex gap-1.5" },
    [
      { id: "all", label: "全部" },
      { id: "equip", label: "法寶" },
      { id: "potion", label: "輔品" },
      { id: "material", label: "試煉/材料" }
    ].map((f) => e("button", {
      key: f.id,
      onClick: () => { AudioManager.btnClick(); setInventoryFilterType(f.id); },
      className: `px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
        inventoryFilterType === f.id ? "bg-amber-600 text-slate-950" : "bg-slate-800 text-slate-400 hover:text-slate-200"
      }`
    }, f.label))
  )
),
filteredInventory.length === 0 ? e("div", { className: "text-center text-slate-500 py-8 text-sm" }, "靜室空空如也，快去歷練轉化搜刮法寶吧！") : e("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3" },
  filteredInventory.map((item) => e("div", { key: item.id, className: "bg-slate-950/70 p-3 rounded-xl border border-slate-800 flex items-center justify-between" },
    e("div", null,
      e("div", { className: `font-bold text-xs ${item.rarity ? RARITY_MAP[item.rarity].color : item.type === "material" ? "text-cyan-300" : "text-amber-300"}` },
        item.name,
        item.count > 1 && e("span", { className: "text-slate-400 ml-1" }, "x" + item.count)
      ),
      e("div", { className: "text-[11px] text-slate-400 mt-0.5" },
        item.type === "equip" ? `${SLOT_MAP[item.slot]} · 攻+${item.atk} 防+${item.def}` : item.desc
      )
    ),
    e("div", { className: "flex gap-1.5" },
      item.type === "equip" && e("button", { onClick: () => equipItem(item), className: "px-2.5 py-1 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded text-xs" }, "裝備"),
      item.type === "potion" && e("button", { onClick: () => usePotion(item), className: "px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded text-xs" }, "使用"),
      item.type !== "material" && e("button", { onClick: () => sellItem(item), className: "px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-400 rounded text-xs" }, "出售")
    )
  ))
)
          ),

          activeTab === "npc" && isNpcTrialUnlocked && e("div", { className: "bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-4 shadow-xl space-y-5" },
e("div", { className: "border-b border-slate-800 pb-3" },
  e("h2", { className: "text-lg font-bold text-amber-300 flex items-center gap-2" },
    e(Award, { className: "w-5 h-5" }),
    e("span", null, "境界試煉與宗門高人兌換")
  ),
  e("p", { className: "text-xs text-slate-400 mt-1" }, "收集各境界妖邪信物完成試煉，或向隱世高人兌換傳說神裝。")
),
e("div", { className: "space-y-2.5" },
  e("h3", { className: "text-sm font-bold text-amber-200" }, "✦ 境界試煉任務 (Lv.15 ～ Lv.300)"),
  e("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3" },
    TRIAL_QUESTS_DB.map((trial) => {
      const isDone = completedTrials.includes(trial.key);
      const lvOk = player.level >= trial.lv;
      const reqsOk = trial.reqs.every((r) => getItemCountInInventory(r.id, r.name) >= r.need);
      return e("div", {
        key: trial.key,
        className: `p-3.5 rounded-xl border flex flex-col justify-between gap-2.5 ${
          isDone ? "bg-emerald-950/20 border-emerald-700/50" : "bg-slate-950/70 border-slate-800"
        }`
      },
        e("div", { className: "space-y-1.5" },
          e("div", { className: "flex items-center justify-between gap-1" },
            e("span", { className: "text-xs font-bold text-amber-300" }, trial.title),
            isDone
              ? e("span", { className: "text-[10px] px-1.5 py-0.5 rounded bg-emerald-900/80 text-emerald-300 font-bold" }, "已完成")
              : e("span", { className: `text-[10px] px-1.5 py-0.5 rounded font-mono ${lvOk ? "bg-amber-950 text-amber-300" : "bg-red-950 text-red-400"}` }, `需 Lv.${trial.lv}`)
          ),
          e("div", { className: "text-[11px] text-slate-400" }, `引導人：${trial.npc}`),
          e("div", { className: "space-y-1 pt-1" },
            trial.reqs.map((r) => {
              const have = getItemCountInInventory(r.id, r.name);
              const enough = have >= r.need;
              return e("div", { key: r.id, className: "flex items-center justify-between text-xs font-mono bg-slate-900/90 px-2 py-1 rounded border border-slate-800" },
                e("span", { className: "text-slate-300" }, r.name),
                e("span", { className: enough ? "text-emerald-400 font-bold" : "text-amber-400" }, `${have} / ${r.need}`)
              );
            })
          ),
          e("div", { className: "text-[11px] text-amber-200/90 pt-1" },
            `賜寶：${trial.rewards.map((rw) => `${rw.name} (攻+${rw.atk} 防+${rw.def})`).join("、")}`
          )
        ),
        e("button", {
          disabled: isDone || !lvOk || !reqsOk,
          onClick: () => claimTrialQuest(trial),
          className: `w-full py-1.5 rounded-lg text-xs font-bold transition-all ${
            isDone
              ? "bg-emerald-900/50 text-emerald-300 cursor-default"
              : lvOk && reqsOk
                ? "bg-amber-600 hover:bg-amber-500 text-slate-950 shadow"
                : "bg-slate-800 text-slate-500 cursor-not-allowed"
          }`
        }, isDone ? "已領取試煉賜寶" : !lvOk ? `境界未達 Lv.${trial.lv}` : !reqsOk ? "信物尚未齊全" : "完成試煉・領取賜寶")
      );
    })
  )
),
e("div", { className: "space-y-2.5 pt-2 border-t border-slate-800" },
  e("h3", { className: "text-sm font-bold text-amber-200" }, "✦ 古物與奇珍兌換"),
  e("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3" },
    Object.entries(NPC_EXCHANGE_DB).map(([npcKey, cfg]) => {
      const reqs = cfg.costId ? [{ id: cfg.costId, name: cfg.costName, need: 1 }] : cfg.reqs;
      const canAfford = reqs.every((r) => getItemCountInInventory(r.id, r.name) >= r.need);
      const opts = cfg.options || (cfg.reward ? [cfg.reward] : []);
      return e("div", { key: npcKey, className: "p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col justify-between gap-2" },
        e("div", { className: "space-y-1.5" },
          e("div", { className: "font-bold text-xs text-amber-300" }, cfg.npc),
          reqs.map((r) => {
            const have = getItemCountInInventory(r.id, r.name);
            return e("div", { key: r.id, className: "flex items-center justify-between text-[11px] font-mono text-slate-300" },
              e("span", null, r.name),
              e("span", { className: have >= r.need ? "text-emerald-400" : "text-slate-500" }, `${have}/${r.need}`)
            );
          })
        ),
        e("div", { className: "space-y-1.5 pt-1" },
          opts.map((opt) => e("button", {
            key: opt.id,
            disabled: !canAfford,
            onClick: () => exchangeNpcOption(npcKey, opt),
            className: `w-full py-1.5 px-2 rounded-lg text-[11px] font-bold text-left flex items-center justify-between transition-all ${
              canAfford
                ? "bg-amber-600/90 hover:bg-amber-500 text-slate-950"
                : "bg-slate-800 text-slate-500 cursor-not-allowed"
            }`
          },
            e("span", { className: "truncate" }, opt.name),
            e("span", { className: "font-mono ml-1 shrink-0" }, `攻${opt.atk}/防${opt.def}`)
          ))
        )
      );
    })
  )
)
          ),

          activeTab === "audit" && isAuditUnlocked && e("div", { className: "bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4" },
e("div", { className: "flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3" },
  e("div", { className: "flex items-center gap-2" },
    e(BarChart3, { className: "w-5 h-5 text-amber-400" }),
    e("h2", { className: "text-lg font-bold text-amber-300" }, "本圖效率與掉落追蹤"),
    e("span", { className: "text-xs font-mono px-2 py-0.5 rounded bg-amber-950/70 text-amber-300 border border-amber-600/30" }, MAPS_DATABASE[currentMapIndex]?.name || "")
  ),
  e("div", { className: "flex items-center gap-1.5" },
    e("button", {
      onClick: () => { AudioManager.btnClick(); setAuditView("stats"); },
      className: `px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${auditView === "stats" ? "bg-amber-600 text-slate-950" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`
    }, "效率統計"),
    e("button", {
      onClick: () => { AudioManager.btnClick(); setAuditView("watch"); },
      className: `px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${auditView === "watch" ? "bg-amber-600 text-slate-950" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`
    }, `掉落追蹤 (${auditData.watch.length})`),
    e("button", {
      onClick: resetAuditStats,
      className: "px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-800 hover:bg-red-950/70 text-slate-300 hover:text-red-300 border border-slate-700 transition-all"
    }, "重置統計")
  )
),

auditView === "stats" ? (() => {
  const elapsedSec = Math.max(1, Math.floor((auditNow - auditData.startTime) / 1000));
  const mins = Math.floor(elapsedSec / 60);
  const secs = elapsedSec % 60;
  const expPerMin = ((auditData.exp / elapsedSec) * 60).toFixed(1);
  const coinsPerMin = ((auditData.coins / elapsedSec) * 60).toFixed(1);

  const { totalDays, activeDaysCount, activeRate, uniqueDays, currentStreak, maxStreak } = getPlayDaysStats(currentAccount);
  const denomDays = efficiencyBasis === "active" ? activeDaysCount : totalDays;
  const learnedSkillCount = skills.filter((s) => s.learned).length;
  const totalSkillLevel = skills.reduce((sum, s) => sum + (s.learned ? (s.level || 1) : 0), 0);
  const avgLevelPerDay = ((player.level - 1) / denomDays).toFixed(2);
  const totalCoinsVal = Math.max(player.coins || 0, currentAccount.totalCoinsEarned || 0);
  const totalKillsVal = Math.max(auditData.kills || 0, currentAccount.totalKills || 0);
  const avgCoinsPerDay = Math.round(totalCoinsVal / denomDays).toLocaleString();
  const avgKillsPerDay = (totalKillsVal / denomDays).toFixed(1);
  const avgSkillsPerDay = (learnedSkillCount / denomDays).toFixed(2);

  // 建立近 84 天（12 週）日曆熱力圖資料矩陣（週日至週六為列，12 週為欄）
  const dailyMap = currentAccount.dailyActivity || {};
  const activeSet = new Set(uniqueDays);
  const todayObj = new Date();
  const todayDow = todayObj.getDay(); // 0=Sun..6=Sat
  const totalWeeks = 12;
  const gridEndDate = new Date(todayObj);
  gridEndDate.setDate(todayObj.getDate() + (6 - todayDow));
  const gridStartDate = new Date(gridEndDate);
  gridStartDate.setDate(gridEndDate.getDate() - (totalWeeks * 7 - 1));

  const heatmapWeeks = [];
  const cursorDate = new Date(gridStartDate);
  for (let w = 0; w < totalWeeks; w++) {
    const weekCells = [];
    for (let d = 0; d < 7; d++) {
      const key = getLocalDateKey(cursorDate.getTime());
      const isFuture = cursorDate > todayObj;
      const act = dailyMap[key];
      const isActive = activeSet.has(key) || !!act;
      const kills = act?.kills || 0;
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
        isToday: key === getLocalDateKey(todayObj.getTime()),
        isActive,
        kills,
        coins: act?.coins || 0,
        exp: act?.exp || 0,
        intensity
      });
      cursorDate.setDate(cursorDate.getDate() + 1);
    }
    heatmapWeeks.push(weekCells);
  }

  const claimedMilestones = currentAccount.claimedStreakMilestones || [];

  return e("div", { className: "space-y-3" },
    e("div", { className: "bg-slate-900/90 border border-amber-500/30 rounded-2xl p-3.5 space-y-3" },
      e("div", { className: "flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2" },
        e("div", { className: "flex items-center gap-2 flex-wrap" },
          e("span", { className: "text-amber-300 font-bold text-xs tracking-wide" }, "📅 歷練天數與日均效率分析"),
          e("span", { className: "text-[11px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 font-mono" },
            `活躍率 ${activeRate}%`
          ),
          e("span", { className: "text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono" },
            `🔥 連登 ${currentStreak} 天 (最高 ${maxStreak} 天)`
          )
        ),
        e("div", { className: "flex items-center gap-1 bg-slate-950 p-0.5 rounded-lg border border-slate-800 text-[11px]" },
          e("button", {
            onClick: () => { AudioManager.btnClick(); setEfficiencyBasis("active"); },
            className: `px-2 py-0.5 rounded-md font-bold transition-all ${efficiencyBasis === "active" ? "bg-amber-600 text-slate-950" : "text-slate-400 hover:text-slate-200"}`
          }, `依活躍天數 (${activeDaysCount}日)`),
          e("button", {
            onClick: () => { AudioManager.btnClick(); setEfficiencyBasis("total"); },
            className: `px-2 py-0.5 rounded-md font-bold transition-all ${efficiencyBasis === "total" ? "bg-amber-600 text-slate-950" : "text-slate-400 hover:text-slate-200"}`
          }, `依歷練總天數 (${totalDays}日)`)
        )
      ),
      e("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs" },
        e("div", { className: "bg-slate-950/80 p-2.5 rounded-xl border border-slate-800" },
          e("span", { className: "text-slate-400 block text-[11px]" }, "歷練總天數 / 活躍天數"),
          e("span", { className: "text-amber-300 font-bold text-sm" }, `${totalDays} 天 / ${activeDaysCount} 天`)
        ),
        e("div", { className: "bg-slate-950/80 p-2.5 rounded-xl border border-slate-800" },
          e("span", { className: "text-slate-400 block text-[11px]" }, "日均境界推進"),
          e("span", { className: "text-emerald-400 font-bold text-sm" }, `+${avgLevelPerDay} 級 / 日`)
        ),
        e("div", { className: "bg-slate-950/80 p-2.5 rounded-xl border border-slate-800" },
          e("span", { className: "text-slate-400 block text-[11px]" }, "日均靈氣積累"),
          e("span", { className: "text-cyan-300 font-bold text-sm" }, `${avgCoinsPerDay} / 日`)
        ),
        e("div", { className: "bg-slate-950/80 p-2.5 rounded-xl border border-slate-800" },
          e("span", { className: "text-slate-400 block text-[11px]" }, "日均悟道 / 降妖"),
          e("span", { className: "text-purple-300 font-bold text-sm" }, `${avgSkillsPerDay} 技 · ${avgKillsPerDay} 妖/日`)
        )
      ),

      // 視覺化日曆熱力圖 (近 12 週活躍熱度)
      e("div", { className: "bg-slate-950/80 p-3 rounded-xl border border-slate-800 space-y-2" },
        e("div", { className: "flex flex-wrap items-center justify-between gap-2 text-[11px]" },
          e("span", { className: "text-amber-200 font-bold" }, "🗓️ 修行活躍日曆熱力圖（近 12 週）"),
          e("div", { className: "flex items-center gap-1 text-[10px] text-slate-400" },
            e("span", null, "未登入"),
            e("span", { className: "w-2.5 h-2.5 rounded-sm bg-slate-800/90 border border-slate-700 inline-block" }),
            e("span", { className: "w-2.5 h-2.5 rounded-sm bg-emerald-900 border border-emerald-700/60 inline-block" }),
            e("span", { className: "w-2.5 h-2.5 rounded-sm bg-emerald-600 border border-emerald-400/60 inline-block" }),
            e("span", { className: "w-2.5 h-2.5 rounded-sm bg-amber-500 border border-amber-300/70 inline-block" }),
            e("span", { className: "w-2.5 h-2.5 rounded-sm bg-amber-300 border border-white/80 shadow-[0_0_6px_rgba(251,191,36,0.7)] inline-block" }),
            e("span", null, "精進")
          )
        ),
        e("div", { className: "flex items-start gap-1.5 overflow-x-auto pb-1" },
          e("div", { className: "grid grid-rows-7 gap-1 text-[9px] text-slate-500 font-mono pr-1 pt-0.5 select-none" },
            ["日", "一", "二", "三", "四", "五", "六"].map((wLabel, idx) =>
              e("span", { key: idx, className: "h-3.5 leading-[14px]" }, idx % 2 === 1 ? wLabel : "")
            )
          ),
          e("div", { className: "grid grid-flow-col gap-1 flex-1" },
            heatmapWeeks.map((week, wIdx) =>
              e("div", { key: wIdx, className: "grid grid-rows-7 gap-1" },
                week.map((cell) => {
                  const levelStyles = [
                    "bg-slate-800/70 border-slate-700/60",
                    "bg-emerald-900/90 border-emerald-600/60",
                    "bg-emerald-600 border-emerald-400/70",
                    "bg-amber-500 border-amber-300/80",
                    "bg-amber-300 border-white shadow-[0_0_8px_rgba(251,191,36,0.75)]"
                  ];
                  const boxClass = cell.isFuture
                    ? "bg-slate-950/30 border-slate-800/30 opacity-30"
                    : levelStyles[cell.intensity];
                  const tipText = cell.isFuture
                    ? `${cell.key}（未來日期）`
                    : cell.isActive
                      ? `${cell.key}｜已簽到 · 降妖 ${cell.kills} 隻 · 靈氣 +${cell.coins} · 修為 +${cell.exp}`
                      : `${cell.key}｜未上線修行`;
                  return e("div", {
                    key: cell.key,
                    title: tipText,
                    className: `w-3.5 h-3.5 rounded-[3px] border transition-transform hover:scale-125 cursor-pointer ${boxClass} ${cell.isToday ? "ring-1 ring-amber-300 ring-offset-1 ring-offset-slate-950" : ""}`
                  });
                })
              )
            )
          )
        )
      ),

      // 連續登入里程碑獎勵區
      e("div", { className: "bg-slate-950/80 p-3 rounded-xl border border-amber-500/25 space-y-2" },
        e("div", { className: "flex flex-wrap items-center justify-between gap-2" },
          e("span", { className: "text-xs font-bold text-amber-300" }, "🎁 連續登入修道獎勵（連登滿 3 日享靜室打坐半價）"),
          e("span", { className: "text-[11px] font-mono text-emerald-300" }, `當前連續：${currentStreak} 日`)
        ),
        e("div", { className: "grid grid-cols-1 sm:grid-cols-5 gap-2" },
          STREAK_MILESTONES.map((ms) => {
            const isClaimed = claimedMilestones.includes(ms.days);
            const canClaim = currentStreak >= ms.days && !isClaimed;
            return e("div", {
              key: ms.days,
              className: `p-2 rounded-xl border flex flex-col justify-between gap-1.5 text-[11px] ${
                isClaimed
                  ? "bg-emerald-950/25 border-emerald-700/40 opacity-80"
                  : canClaim
                    ? "bg-amber-950/40 border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.25)]"
                    : "bg-slate-900/80 border-slate-800"
              }`
            },
              e("div", null,
                e("div", { className: "flex items-center justify-between font-mono font-bold" },
                  e("span", { className: "text-amber-300" }, `連登 ${ms.days} 天`),
                  isClaimed && e("span", { className: "text-[10px] text-emerald-400" }, "✓ 已領")
                ),
                e("div", { className: "text-[10px] text-slate-300 mt-0.5 leading-snug" }, ms.desc)
              ),
              e("button", {
                disabled: !canClaim,
                onClick: () => claimStreakReward(ms),
                className: `w-full py-1 rounded-lg text-[10px] font-bold transition-all ${
                  isClaimed
                    ? "bg-emerald-900/40 text-emerald-300 cursor-default"
                    : canClaim
                      ? "bg-amber-500 hover:bg-amber-400 text-slate-950 shadow"
                      : "bg-slate-800 text-slate-500 cursor-not-allowed"
                }`
              }, isClaimed ? "已領取" : canClaim ? "領取獎勵" : `差 ${ms.days - currentStreak} 天`)
            );
          })
        )
      ),

      e("div", { className: "flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 pt-1" },
        e("span", null, `累計降妖 ${totalKillsVal.toLocaleString()} 隻 · 累計靈氣 ${totalCoinsVal.toLocaleString()} · 解鎖地圖 ${unlockedMaps.length}/${MAPS_DATABASE.length} · 試煉通過 ${completedTrials.length} 項 · 功法總重數 ${totalSkillLevel} 重`)
      )
    ),
    e("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-2.5 font-mono text-xs" },
      e("div", { className: "bg-slate-950/80 p-3 rounded-xl border border-slate-800" },
        e("span", { className: "text-slate-400 block text-[11px]" }, "本圖歷練時長"),
        e("span", { className: "text-amber-300 font-bold text-sm" }, `${mins}分 ${secs}秒`)
      ),
      e("div", { className: "bg-slate-950/80 p-3 rounded-xl border border-slate-800" },
        e("span", { className: "text-slate-400 block text-[11px]" }, "完成數 / 裝備掉率"),
        e("span", { className: "text-emerald-400 font-bold text-sm" }, `${auditData.kills} 隻 / ${auditData.equipDrops} 件`)
      ),
      e("div", { className: "bg-slate-950/80 p-3 rounded-xl border border-slate-800" },
        e("span", { className: "text-slate-400 block text-[11px]" }, "即時秒傷 (DPS)"),
        e("span", { className: "text-red-400 font-bold text-sm" }, `${dpsStats.dps} /s`)
      ),
      e("div", { className: "bg-slate-950/80 p-3 rounded-xl border border-slate-800" },
        e("span", { className: "text-slate-400 block text-[11px]" }, "本圖累計修為"),
        e("span", { className: "text-cyan-300 font-bold text-sm" }, `+${auditData.exp}`)
      ),
      e("div", { className: "bg-slate-950/80 p-3 rounded-xl border border-slate-800" },
        e("span", { className: "text-slate-400 block text-[11px]" }, "修為效率 / 分"),
        e("span", { className: "text-cyan-400 font-bold text-sm" }, `${expPerMin} /m`)
      ),
      e("div", { className: "bg-slate-950/80 p-3 rounded-xl border border-slate-800" },
        e("span", { className: "text-slate-400 block text-[11px]" }, "靈氣效率 / 分"),
        e("span", { className: "text-amber-400 font-bold text-sm" }, `${coinsPerMin} /m`)
      )
    ),
    e("div", { className: "text-[11px] text-slate-400 bg-slate-950/50 px-3 py-2 rounded-xl border border-slate-800/80 font-mono flex items-center justify-between" },
      e("span", null, `本圖累計靈氣：+${auditData.coins}`),
      e("span", null, `本局累計轉化：${dpsStats.totalDmg} (${dpsStats.strikes} 擊)`)
    )
  );
})() : e("div", { className: "space-y-3" },
  e("div", { className: "flex gap-2" },
    e("input", {
      type: "text",
      value: auditWatchInput,
      onChange: (ev) => setAuditWatchInput(ev.target.value),
      onKeyDown: (ev) => { if (ev.key === "Enter") addAuditWatchTarget(); },
      placeholder: "輸入追蹤關鍵字（如：全新、福利品、進階書、地煞妖核）",
      className: "flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
    }),
    e("button", {
      onClick: addAuditWatchTarget,
      className: "px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-xl text-xs transition-all"
    }, "新增追蹤")
  ),
  auditData.watch.length === 0
    ? e("div", { className: "text-center text-slate-500 py-6 text-xs" }, "尚未設定掉落追蹤目標。")
    : e("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5" },
        auditData.watch.map((wName) => e("div", {
          key: wName,
          className: "bg-slate-950/80 p-3 rounded-xl border border-slate-800 flex items-center justify-between"
        },
          e("div", null,
            e("span", { className: "text-xs font-bold text-amber-200" }, wName),
            e("span", { className: "block text-[11px] text-slate-400 font-mono mt-0.5" }, `本圖已獲得：${auditData.watchCnt[wName] || 0} 次/個`)
          ),
          e("button", {
            onClick: () => removeAuditWatchTarget(wName),
            className: "p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-950/40 rounded-lg transition-all",
            title: "移除追蹤"
          }, e(Trash2, { className: "w-3.5 h-3.5" }))
        ))
      )
)
          )
        ),

        e("div", { className: "space-y-4" },
          e("div", { className: "bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3" },
e("div", { className: "flex items-center gap-2.5" },
  e("div", { className: "relative w-1/3 shrink-0 overflow-hidden rounded-xl border border-amber-500/35 bg-slate-950/75 shadow-inner" },
    e("img", {
      src: "https://lh3.googleusercontent.com/pw/AP1GczN9RwmrGC3tVyvH0b1QUljtGIKOIN0s8ZDOtoxoM7zM-8VtuqDXLFzq_cN5-OkqGSnm9woxrie4CxxTWN_wUiRItu8Z6r4TREut5Wta2t4hKnOo8Ek=w2400",
      alt: "修為狀態意象圖",
      className: "w-full h-[34px] sm:h-[50px] object-cover object-center transition-transform duration-500 hover:scale-105"
    }),
    e("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" })
  ),
  e("a", {
    href: "https://14reply.github.io/DANTAOYTactive/",
    target: "_blank",
    rel: "noopener noreferrer",
    onClick: () => AudioManager.btnClick(),
    title: lingyinFullText,
    className: "btn-lingyin-magic flex-1 h-[34px] sm:h-[50px] px-3 text-amber-200 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 select-none"
  },
    !lingyinTextHidden && e("span", {
      className: "tracking-wide font-mono text-amber-200 whitespace-nowrap flex items-center gap-1.5"
    },
      e(ScanBox, { className: "w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-amber-400/85" }),
      e("span", null, lingyinFullText.slice(0, lingyinTypedLen)),
      e("span", { className: "lingyin-typewriter-cursor" })
    )
  )
),
e("div", { className: "flex items-center justify-between gap-2" },
  e("h3", { className: "font-bold text-amber-300 text-sm flex items-center gap-1.5" },
    e(Activity, { className: "w-4 h-4 text-red-400" }),
    e("span", null, "修為狀態")
  ),
  isCultivationStatusUnlocked
    ? e("div", { className: "flex items-center gap-2 font-mono text-xs" },
        e("span", { className: "text-amber-400 font-bold" }, player.coins + " 靈氣"),
        e("span", { className: "text-slate-600" }, "|"),
        e("span", { className: "text-purple-400 font-bold" }, player.enhanceStones + " 進階書")
      )
    : e("div", {
        title: `活躍天數達 7 天後解鎖顯示靈氣與進階書（目前進度：${currentPlayStats.activeDaysCount}/7 天）`,
        className: "flex items-center gap-1.5 font-mono text-[11px] text-slate-500"
      },
        e("span", null, "🔒 靈氣 / 進階書"),
        e("span", { className: "text-amber-400/90 font-bold" }, `(${currentPlayStats.activeDaysCount}/7天)`)
      )
),
isCultivationStatusUnlocked
  ? [
      e("div", { key: "hp-bar" },
        e("div", { className: "flex justify-between text-xs mb-1 font-mono" },
          e("span", { className: "text-red-400 font-bold" }, "生命 HP"),
          e("span", { className: "text-slate-300" }, `${player.hp} / ${stats.finalMaxHp}`)
        ),
        e("div", { className: "w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800" },
          e("div", { className: "bg-gradient-to-r from-red-600 to-rose-500 h-full transition-all duration-300", style: { width: `${Math.min(100, (player.hp / stats.finalMaxHp) * 100)}%` } })
        )
      ),
      e("div", { key: "mp-bar" },
        e("div", { className: "flex justify-between text-xs mb-1 font-mono" },
          e("span", { className: "text-cyan-400 font-bold" }, "內力 MP"),
          e("span", { className: "text-slate-300" }, `${player.mp} / ${stats.finalMaxMp}`)
        ),
        e("div", { className: "w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800" },
          e("div", { className: "bg-gradient-to-r from-cyan-600 to-blue-500 h-full transition-all duration-300", style: { width: `${Math.min(100, (player.mp / stats.finalMaxMp) * 100)}%` } })
        )
      )
    ]
  : e("div", {
      title: `活躍天數達 7 天後自動解鎖並開啟修為狀態中的靈氣、進階書、生命 HP、內力 MP（目前進度：${currentPlayStats.activeDaysCount}/7 天）`,
      className: "bg-slate-950/75 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-400 font-mono flex items-center justify-between gap-2"
    },
      e("span", null, "🔒 靈氣 · 進階書 · 生命 HP · 內力 MP 已關閉"),
      e("span", { className: "text-amber-400/90 font-bold shrink-0" }, `活躍 ${currentPlayStats.activeDaysCount}/7 天`)
    ),
e("div", { className: "grid grid-cols-2 gap-2 pt-1" },
  e("button", {
    onClick: handleManualSave,
    className: "py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all"
  },
    e(RefreshCw, { className: "w-3.5 h-3.5" }),
    e("span", null, "立即存檔")
  ),
  e("button", {
    onClick: () => { AudioManager.btnClick(); setExportedCode(""); setImportJsonText(""); setShowBackupModal(true); },
    className: "py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all"
  },
    e(Package, { className: "w-3.5 h-3.5" }),
    e("span", null, "存檔備份")
  )
)
          ),

          !isWuxiaVfxUnlocked && e("div", {
title: `活躍天數達 28 天後自動解鎖並開啟：雙擊追擊與靈氣共鳴（含獨立暴擊與吸血）、WuxiaVFX 打擊特效、即時 DPS 追蹤器（目前進度：${currentPlayStats.activeDaysCount}/28 天）`,
className: "bg-slate-900/75 border border-slate-800 rounded-2xl px-3.5 py-2.5 shadow flex items-center justify-between gap-2 text-xs text-slate-400 font-mono"
          },
e("span", null, "🔒 雙擊共鳴連擊 · WuxiaVFX · DPS 追蹤器"),
e("span", { className: "text-amber-400/90 font-bold shrink-0" }, `活躍 ${currentPlayStats.activeDaysCount}/28 天`)
          ),

          !isElementSwitchAndColorUnlocked && e("div", {
title: `活躍天數達 61 天後自動解鎖並開啟：三界境界五行天靈根即時切換列與 WuxiaVFX 傷害色彩連動（目前進度：${currentPlayStats.activeDaysCount}/61 天）`,
className: "bg-slate-900/75 border border-slate-800 rounded-2xl px-3.5 py-2.5 shadow flex items-center justify-between gap-2 text-xs text-slate-400 font-mono"
          },
e("span", null, "🔒 五行天靈根即時切換 · 傷害色彩連動"),
e("span", { className: "text-amber-400/90 font-bold shrink-0" }, `活躍 ${currentPlayStats.activeDaysCount}/61 天`)
          ),

          !isNpcTrialUnlocked && e("div", {
title: `活躍天數達 126 天後自動解鎖並開啟：空界試煉（境界試煉任務與隱世高人奇珍兌換）（目前進度：${currentPlayStats.activeDaysCount}/126 天）`,
className: "bg-slate-900/75 border border-slate-800 rounded-2xl px-3.5 py-2.5 shadow flex items-center justify-between gap-2 text-xs text-slate-400 font-mono"
          },
e("span", null, "🔒 空界試煉 · 境界試煉與高人兌換"),
e("span", { className: "text-amber-400/90 font-bold shrink-0" }, `活躍 ${currentPlayStats.activeDaysCount}/126 天`)
          ),

          isDpsTrackerUnlocked && e("div", { className: "bg-slate-900/90 backdrop-blur-md border border-amber-500/35 rounded-2xl p-3.5 shadow-xl space-y-2.5" },
e("div", { className: "flex items-center justify-between border-b border-slate-800 pb-2" },
  e("div", { className: "flex items-center gap-1.5" },
    e(Zap, { className: "w-4 h-4 text-amber-400" }),
    e("h3", { className: "font-bold text-amber-300 text-sm" }, "轉化效率監控 · DPS 追蹤器")
  ),
  e("div", { className: "flex items-center gap-2" },
    e("span", {
      className: `text-[10px] font-mono px-2 py-0.5 rounded-full border font-bold ${
        inBattle
          ? "bg-emerald-950/80 text-emerald-300 border-emerald-500/40 animate-pulse"
          : "bg-slate-800/80 text-slate-400 border-slate-700"
      }`
    }, inBattle ? `交戰中 · ${Math.max(0, Math.floor((auditNow - (dpsStats.startTime || auditNow)) / 1000))}s` : "待戰中"),
    e("button", {
      onClick: () => {
        AudioManager.btnClick();
        setDpsStats({ totalDmg: 0, startTime: inBattle ? Date.now() : 0, dps: 0, strikes: 0 });
      },
      title: "重置即時 DPS 與累計總傷計數",
      className: "text-[10px] px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all"
    }, "歸零")
  )
),
e("div", { className: "grid grid-cols-2 gap-2 font-mono" },
  e("div", { className: "bg-slate-950/85 p-2.5 rounded-xl border border-red-500/30 relative overflow-hidden" },
    e("span", { className: "text-[10px] text-slate-400 block" }, "即時 DPS (每秒轉化)"),
    e("div", { className: "flex items-baseline gap-1 mt-0.5" },
      e("span", { className: "text-lg font-extrabold text-red-400 tracking-tight" }, (dpsStats.dps || 0).toLocaleString()),
      e("span", { className: "text-[10px] text-red-300/80" }, "/s")
    )
  ),
  e("div", { className: "bg-slate-950/85 p-2.5 rounded-xl border border-amber-500/30 relative overflow-hidden" },
    e("span", { className: "text-[10px] text-slate-400 block" }, "本局累計總傷"),
    e("div", { className: "flex items-baseline justify-between gap-1 mt-0.5" },
      e("span", { className: "text-lg font-extrabold text-amber-300 tracking-tight" }, (dpsStats.totalDmg || 0).toLocaleString()),
      e("span", { className: "text-[10px] text-slate-400" }, `${dpsStats.strikes || 0} 擊`)
    )
  )
),
e("div", { className: "flex items-center justify-between text-[11px] font-mono text-slate-400 bg-slate-950/60 px-2.5 py-1.5 rounded-lg border border-slate-800/80" },
  e("span", null, `平均單擊轉化：${dpsStats.strikes > 0 ? Math.round(dpsStats.totalDmg / dpsStats.strikes).toLocaleString() : 0}`),
  e("span", { className: "text-amber-300/90" }, `歷練總轉化：${((auditData.totalSessionDmg || 0) + (dpsStats.totalDmg || 0)).toLocaleString()}`)
)
          ),

          e("div", { className: "bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col h-[360px]" },
e("div", { className: "flex items-center justify-between border-b border-slate-800 pb-2 mb-2" },
  e("h3", { className: "font-bold text-amber-300 text-sm flex items-center gap-1.5" },
    e(Scroll, { className: "w-4 h-4 text-amber-400" }),
    e("span", null, "仙風道骨 · 戰鬥日誌")
  ),
  e("button", { onClick: clearLogs, className: "text-[11px] text-slate-500 hover:text-slate-300" }, "清空")
),
e("div", { ref: logContainerRef, className: "flex-1 overflow-y-auto space-y-1.5 pr-1 text-xs font-mono" },
  battleLogs.length === 0 ? e("div", { className: "text-slate-600 text-center py-10" }, "尚無歷練記錄") : battleLogs.map((log) => {
    let colorClass = "text-slate-300";
    if (log.type === "player") colorClass = "text-amber-300";
    if (log.type === "crit") colorClass = "text-yellow-300 font-bold";
    if (log.type === "enemy") colorClass = "text-red-400";
    if (log.type === "heal") colorClass = "text-emerald-400";
    if (log.type === "success") colorClass = "text-green-400 font-bold";
    if (log.type === "danger") colorClass = "text-red-500 font-bold";
    if (log.type === "legend") colorClass = "text-amber-400 font-bold bg-amber-950/30 p-1 rounded border border-amber-500/20";
    return e("div", { key: log.id, className: `${colorClass} leading-snug break-words` }, log.text);
  })
)
          )
        )
      ),

      showEditNameModal && e("div", { className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" },
        e("div", { className: "bg-slate-900 border border-amber-600/60 rounded-2xl p-6 max-w-sm w-full shadow-2xl relative" },
          e("button", { onClick: () => { AudioManager.btnClick(); setShowEditNameModal(false); }, className: "absolute top-4 right-4 text-slate-400 hover:text-white" },
e(X, { className: "w-5 h-5" })
          ),
          e("h3", { className: "text-lg font-bold text-amber-300 mb-4" }, "修改名號與稱號"),
          e("div", { className: "space-y-3 mb-4" },
e("div", null,
  e("label", { className: "text-xs text-slate-400 block mb-1" }, "角色暱稱"),
  e("input", {
    type: "text",
    value: inputName,
    onChange: (ev) => setInputName(ev.target.value),
    className: "w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
  })
),
e("div", null,
  e("label", { className: "text-xs text-slate-400 block mb-1" }, "道號稱謂"),
  e("select", {
    value: inputTitle,
    onChange: (ev) => setInputTitle(ev.target.value),
    className: "w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-amber-300 focus:outline-none focus:border-amber-500"
  }, TITLE_LIST.map((t) => e("option", { key: t, value: t }, t)))
)
          ),
          e("button", {
onClick: handleUpdateNameAndTitle,
className: "w-full py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-xl text-sm"
          }, "確認修改")
        )
      ),

      showBackupModal && e("div", { className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" },
        e("div", { className: "bg-slate-900 border border-amber-600/60 rounded-2xl p-6 max-w-lg w-full shadow-2xl relative space-y-4" },
          e("button", { onClick: () => { AudioManager.btnClick(); setShowBackupModal(false); }, className: "absolute top-4 right-4 text-slate-400 hover:text-white" },
e(X, { className: "w-5 h-5" })
          ),
          e("h3", { className: "text-lg font-bold text-amber-300" }, "存檔匯出 / 合併匯入"),
          e("div", { className: "space-y-2" },
e("div", { className: "flex items-center justify-between" },
  e("span", { className: "text-xs text-slate-300 font-bold" }, "匯出當前全部帳號密鑰"),
  e("button", { onClick: handleExportData, className: "px-3 py-1 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded text-xs" }, "生成密鑰")
),
exportedCode && e("textarea", {
  readOnly: true,
  value: exportedCode,
  rows: 3,
  onClick: (ev) => ev.target.select(),
  className: "w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-[11px] font-mono text-amber-300"
})
          ),
          e("div", { className: "space-y-2 border-t border-slate-800 pt-3" },
e("span", { className: "text-xs text-slate-300 font-bold block" }, "貼上存檔密鑰合併匯入（保留現有帳號，自動避免 ID 衝突）"),
e("textarea", {
  value: importJsonText,
  onChange: (ev) => setImportJsonText(ev.target.value),
  rows: 3,
  placeholder: "在此貼上匯出的存檔密鑰...",
  className: "w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-[11px] font-mono text-slate-100 focus:outline-none focus:border-amber-500"
}),
e("button", {
  onClick: handleImportData,
  className: "w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs"
}, "合併匯入至帳號列表")
          )
        )
      ),

      showStatHelpModal && e("div", { className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" },
        e("div", { className: "bg-slate-900 border border-amber-600/60 rounded-2xl p-6 max-w-md w-full shadow-2xl relative space-y-3 text-xs text-slate-300" },
          e("button", { onClick: () => { AudioManager.btnClick(); setShowStatHelpModal(false); }, className: "absolute top-4 right-4 text-slate-400 hover:text-white" },
e(X, { className: "w-5 h-5" })
          ),
          e("h3", { className: "text-base font-bold text-amber-300" }, "戰鬥運算與五行剋制說明"),
          e("p", null, "• 物理命中採 20 面骰判定，結合角色等級、命中加成、目標防禦與重擊/擦傷規則計算。"),
          e("p", null, "• 五行相剋：金剋木、木剋土、土剋水、水剋火、火剋金（剋制造成 1.4 倍傷害，被剋為 0.6 倍）。"),
          e("p", null, "• 裝備可消耗【進階書】與【靈氣】進行進階強化，提升基礎攻防與武器骰面上限。"),
          e("button", {
onClick: () => { AudioManager.btnClick(); setShowStatHelpModal(false); },
className: "w-full py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-xl text-xs mt-2"
          }, "知道了")
        )
      ),

        showReincarnationModal && e("div", {
        className: "wuxia-dialog-overlay",
        onClick: () => { AudioManager.btnClick(); setShowReincarnationModal(false); }
      },
        e("div", {
          className: "wuxia-dialog-box border-purple-400/80 shadow-[0_0_50px_rgba(168,85,247,0.5)]",
          onClick: (ev) => ev.stopPropagation()
        },
          e("div", { className: "flex items-center justify-between border-b border-purple-500/40 pb-3 mb-4" },
e("div", { className: "flex items-center gap-2" },
  e(Sparkles, { className: "w-5 h-5 text-purple-300 animate-spin" }),
  e("h3", { className: "text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-amber-200 to-purple-300" }, "輪迴境考圓滿 · 踏入輪迴系統")
),
e("button", {
  onClick: () => { AudioManager.btnClick(); setShowReincarnationModal(false); },
  className: "text-slate-400 hover:text-white p-1"
}, e(X, { className: "w-5 h-5" }))
          ),
          e("div", { className: "space-y-3 text-xs text-slate-200 leading-relaxed mb-5" },
e("p", { className: "text-amber-200 font-bold text-sm" }, "你已通過【輪迴境考】最終心魔試煉，神魂與天地輪迴盤產生共鳴！"),
e("div", { className: "bg-slate-950/85 border border-purple-500/40 rounded-xl p-3 space-y-2" },
  e("div", { className: "flex items-center justify-between" },
    e("span", { className: "text-slate-400" }, "1. 每轉一世靈氣獻祭："),
    e("span", {
      className: `font-mono font-bold ${(player.coins || 0) >= REINCARNATION_SPIRIT_COST ? "text-amber-300" : "text-red-400"}`
    }, `扣除 ${REINCARNATION_SPIRIT_COST.toLocaleString()} 靈氣（目前：${(player.coins || 0).toLocaleString()}）`)
  ),
  e("div", { className: "flex items-center justify-between" },
    e("span", { className: "text-slate-400" }, "2. 基礎屬性與修為底蘊："),
    e("span", { className: "text-emerald-400 font-bold" }, "100% 完整保留（攻/防/血/內/功法/裝備不變）")
  ),
  e("div", { className: "flex items-center justify-between" },
    e("span", { className: "text-slate-400" }, "3. 角色境界等級重置："),
    e("span", { className: "text-amber-300 font-bold" }, `Lv.${player.level} ➔ 降為 Lv.1（可再次升級疊加屬性）`)
  ),
  e("div", { className: "flex items-center justify-between" },
    e("span", { className: "text-slate-400" }, "4. 伴生小主靈 & 歷世白劍："),
    e("span", { className: "text-white font-bold" }, `${littleSpiritCount} 尊 ➔ ${(reincarnation.count || 0) + 1} 尊（點亮第 ${(reincarnation.count || 0) + 1} 世白劍）`)
  )
),
e("div", { className: "p-3 rounded-xl bg-purple-950/40 border border-purple-400/40 text-purple-100" },
  e("div", { className: "font-bold text-amber-300 mb-1" }, "✦ 輪迴疊加神通【場域威壓】（每世 +1 小主靈 & +1,000 真傷）："),
  e("p", null, `每消耗 ${REINCARNATION_SPIRIT_COST.toLocaleString()} 靈氣完成 1 世輪迴，即點亮 1 柄白色小劍並額外增加 1 尊伴生小主靈；戰鬥中每 29 秒自動釋放場域威壓，每尊造成 1,000 點無視防禦固定真實傷害（本次轉世後共 ${(((reincarnation.count || 0) + 1) * 1000).toLocaleString()} 點真傷）！`)
)
          ),
          e("div", { className: "flex gap-2.5" },
e("button", {
  onClick: () => { AudioManager.btnClick(); setShowReincarnationModal(false); },
  className: "flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl text-xs border border-slate-700"
}, "稍後再轉世"),
e("button", {
  disabled: (player.coins || 0) < REINCARNATION_SPIRIT_COST,
  onClick: enterReincarnationSystem,
  className: `flex-1 py-2.5 font-extrabold rounded-xl text-xs transition-all ${
    (player.coins || 0) >= REINCARNATION_SPIRIT_COST
      ? "bg-gradient-to-r from-purple-600 via-fuchsia-500 to-amber-500 hover:brightness-110 text-white shadow-[0_0_20px_rgba(192,132,252,0.6)]"
      : "bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed"
  }`
}, (player.coins || 0) >= REINCARNATION_SPIRIT_COST
  ? `消耗 ${REINCARNATION_SPIRIT_COST.toLocaleString()} 靈氣轉世（點亮第 ${(reincarnation.count || 0) + 1} 世白劍）`
  : `靈氣不足（需 ${REINCARNATION_SPIRIT_COST.toLocaleString()}）`)
          )
        )
      ),
      renderAccountModal()
    );
  }

  return stdin_exports.default;
})();

const rootElement = document.getElementById("root");
ReactDOM.createRoot(rootElement).render(React.createElement(App));
