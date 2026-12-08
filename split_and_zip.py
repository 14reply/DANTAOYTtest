import os
import zipfile

# 請確認此檔名與你本機的 HTML 檔名一致
SRC_HTML = "v18_修為狀態新增靈引訣按鈕版_3.html"
if not os.path.exists(SRC_HTML):
    SRC_HTML = "v18_修為狀態新增靈引訣按鈕版.html"

with open(SRC_HTML, "r", encoding="utf-8") as f:
    lines = f.readlines()

def get_slice(start_line, end_line):
    return "".join(lines[start_line - 1 : end_line])

os.makedirs("js", exist_ok=True)

files_to_write = {}

# 1. drops-configuration.js
files_to_write["js/drops-configuration.js"] = get_slice(14, 46)

# 2. wuxia-vfx.js (將 const 改為 window.WuxiaVFX 確保全域可存取)
vfx_code = get_slice(716, 1078).replace("const WuxiaVFX = (() => {", "window.WuxiaVFX = (() => {", 1)
files_to_write["js/wuxia-vfx.js"] = vfx_code

# 3. combat-core.js (將 const 改為 window.CombatCore 確保全域可存取)
combat_code = get_slice(1080, 1277).replace("const CombatCore = (() => {", "window.CombatCore = (() => {", 1)
files_to_write["js/combat-core.js"] = combat_code

# 4. 12-npc-quests.js
files_to_write["js/12-npc-quests.js"] = get_slice(1279, 1442)

# 5. audio-manager.js
files_to_write["js/audio-manager.js"] = get_slice(1530, 1699)

# 6. game-data.js (補上 __spreadProps / __spreadValues 輔助函式供 createInitialAccount 使用)
helpers_prefix = """var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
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
"""
files_to_write["js/game-data.js"] = helpers_prefix + "\n" + get_slice(1903, 2233)

# 7. save-manager.js
files_to_write["js/save-manager.js"] = get_slice(1796, 1899) + "\n" + get_slice(2235, 2340)

# 8. app.js (組合 React 閉包主體並掛載 #root)
app_code = (
    get_slice(1447, 1528)
    + "\n"
    + get_slice(1701, 1794)
    + "\n"
    + get_slice(1901, 1901)
    + "\n"
    + get_slice(2342, 6018)
)
files_to_write["js/app.js"] = app_code

# 9. drops-canvas.js
files_to_write["js/drops-canvas.js"] = get_slice(6020, 6155)

# 10. 重組乾淨的 index.html
head_part1 = get_slice(1, 12)
head_part2 = get_slice(48, 705)
body_top = get_slice(706, 714)

new_index_html = f"""{head_part1}        <!-- 整合 drops_configuration.js 配置檔 -->
        <script src="./js/drops-configuration.js"></script>
{head_part2}
{body_top}
        <!-- 1. 靜態資料庫與任務規則 -->
        <script src="./js/game-data.js"></script>
        <script src="./js/12-npc-quests.js"></script>

        <!-- 2. 獨立工具與核心引擎 -->
        <script src="./js/audio-manager.js"></script>
        <script src="./js/wuxia-vfx.js"></script>
        <script src="./js/combat-core.js"></script>
        <script src="./js/save-manager.js"></script>

        <!-- 3. 畫面特效與 React 主應用 -->
        <script src="./js/drops-canvas.js"></script>
        <script src="./js/app.js"></script>
    </body>
</html>
"""

files_to_write["index.html"] = new_index_html

# 寫入所有檔案並打包成 ZIP
with zipfile.ZipFile("wuxia_project.zip", "w", zipfile.ZIP_DEFLATED) as zf:
    for filepath, content in files_to_write.items():
        with open(filepath, "w", encoding="utf-8") as out_f:
            out_f.write(content)
        zf.write(filepath)
        print(f"已產生並加入壓縮檔: {filepath}")

print("\n✅ 全部完成！已成功打包為 wuxia_project.zip")