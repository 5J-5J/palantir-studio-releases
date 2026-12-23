# 文案去「人机感」改写记录（Copywriting Revision Log）

本次改写基于最新 `main`（`v0.1.0`，commit `271e1e3`），针对 **Palantír Studio** 对外交互的全部中英文文案与项目说明，从**摄影师 / 修图师的真实使用场景与痛点**出发，结合产品核心功能点，全面重写了偏工程师术语、AI 翻译腔以及过度宏大奇幻叙事的命名与描述；同时**完整保留了 `v0.1.0` 的全部发布链接、Windows 启动方式（`Start-PalantirStudio.cmd` / 43.4 MB）与 `?v=0.1.0` 缓存清理配置**。

---

## 一、改写背景与核心原则

### 1. 原文案存在的 5 类典型「人机感」问题

1. **底层技术术语与开发黑话残留**：依然充斥「宿主」「重启宿主即可」「本机回环」「拉帘」「实机界面」「Live frame telemetry」「闭源商业桌面客户端」「本地宿主桥接」「非破坏性写入」等开发者术语，普通摄影师读起来有明显距离感。
2. **过度宏大叙事与 AI 味四字口号**：在 `v0.1.0` 叙事改版中出现了大量脱离实际修图语境的奇幻口号与四字堆砌，例如「洞见光影，执掌后期」「承名自中土的真知晶球」「一瞥，即见成片」「纤毫毕现，所见即所得」「一球在手，暗房皆通」「秘境守界」「三档隐私境界随心切换」「三步，唤醒你的暗房」「真知，只为你显现」。用户读完仍要二次反应“它到底怎么帮我省时间”。
3. **生硬翻译腔与 AI 形容词堆砌**：如「所有的原片处理都是在本地进行」「建筑立面转入暖琥珀日光感，天空收敛柔和」「呈现克制低反差的杂志建筑哑光影调」。
4. **命名与真实操作预期不匹配**：如首屏与核心能力区没有第一时间直白点出「不用手抄 AI 参数，直接连进 LR/PS 动滑块」的最大卖点；下载区仅写 `Apple Silicon` 与 `含 Start-PalantirStudio.cmd`，未顺带说明「M 系列芯片」「解压即用版」。
5. **`README.md` 缺少用户视角开场**：第一句直接说「本仓库仅用于分发官方编译安装包，不包含任何源代码」，访客打开仓库时甚至还不知道软件是干嘛的。

### 2. 本次改写遵循的原则

- **用户视角优先，直接说人话**：把空泛口号与底层术语翻译成摄影师听得懂的真实收益（例如：不用对着聊天框一个个抄滑块，说出想要的感觉，AI 直接在你电脑里的 LR / PS / NX Studio 调好）。
- **结合功能点重命名**：所有导航、板块标题、功能卡片名称均紧扣具体功能（三端直连、因图制宜配方、无损防覆盖、直方图控光、本机权限安全、开源底座），一眼看懂。
- **严守技术与发布事实边界**：完整保留 `v0.1.0` 下载直链、`Start-PalantirStudio.cmd`（43.4 MB）、`LRDevelopAgent.lrplugin`、`.palantir-recipe.json`、`.palantir.bak`、`127.0.0.1`、`palantir-mcp`（Apache-2.0）、Tier 0/1/2（含 Tier 2 视觉调色与蒙版）、`≤1536px sRGB`、`macOS (Apple Silicon)` 及商业许可条款。
- **中英文各自地道**：英文与中文分别按母语表达习惯撰写，不互相硬译。

---

## 二、修改文件总览

| 文件路径 | 改动内容说明 |
| --- | --- |
| `docs/app.js` | 保留 `v0.1.0` 下载配置与脚本逻辑，重写 `I18N.zh` 与 `I18N.en` 全量 104 组界面文案，重写 `RECIPES` 4 组调色配方名称、说明与参数名 |
| `docs/index.html` | 保留 `v0.1.0` 发布链接与 `?v=0.1.0` 资源版本号，同步更新 `<title>`、SEO / OG / Twitter 分享摘要、首屏静态文案、`alt` / `aria-label`、补齐 `data-i18n="faq.eyebrow"` 与 `.nowrap-group` 防折行包裹 |
| `docs/styles.css` | 为行内 `code` 增加 `white-space: nowrap;`，防止 `Start-PalantirStudio.cmd`、`.palantir-recipe.json` 等文件名在卡片中从中间被折断 |
| `README.md` | 开头补充一句话产品定位，用自然易懂的语言重写安装包分发、本地隐私保护与使用许可 |

---

## 三、逐模块改写前后对照与设计理由（对比 `main@v0.1.0`）

### 1. 页面标题与分享卡片元数据（`docs/index.html` / `docs/app.js`）

- **对应功能点**：让用户在浏览器标签页、搜索结果和社交转发卡片里一眼明白产品定位——直接进入 Lightroom / Photoshop 帮你修图的 AI 工具。

| 位置 | 改写前（`v0.1.0`） | 改写后 | 改写思路 |
| --- | --- | --- | --- |
| 中文标题 `pageTitle` | `Palantír Studio — 洞见光影，执掌后期` | `Palantír Studio — 让 AI 直接在 Lightroom 和 Photoshop 里帮你修图` | 去掉抽象宣传语，直接写出核心软件与使用价值 |
| 英文标题 `pageTitle` | `Palantír Studio — See the Light. Command the Edit.` | `Palantír Studio — AI That Edits Inside Lightroom & Photoshop` | 一眼讲清差异化：不是给文字建议，而是直接在软件里操作 |
| Meta / OG / Twitter 描述 | `Inspired by the Seeing-Stones of Middle-earth, Palantír connects your eye directly to...` | `Palantír Studio connects AI directly to Lightroom Classic, Adobe Photoshop, and Nikon NX Studio. Describe the look you want—sliders, curves, and layers update automatically while your RAW files stay on your computer.` | 去掉奇幻世界观包装，直接交代功能动作与本地安全 |

---

### 2. 顶部导航栏命名（`nav.*`）

- **对应功能点**：清晰引导访客按「看效果 → 看界面 → 看功能 → 看隐私 → 看怎么装 → 看问答」路径浏览。

| Key | 改写前（中 / 英） | 改写后（中 / 英） | 改写理由 |
| --- | --- | --- | --- |
| `nav.recipes` | `智能配方` / `AI Recipes` | `效果演示` / `Live Demo` | 锚点跳转至可交互的实拍 RAW 对比区，「效果演示」预期更准确 |
| `nav.workbench` | `实机界面` / `Workbench` | `软件界面` / `Interface` | 「实机界面」偏数码评测用语，「软件界面 / Interface」更通用自然 |
| `nav.capabilities` | `核心能力` / `Features` | `核心功能` / `Features` | 中文语境下「核心功能」比「核心能力」更口语化 |
| `nav.privacy` | `隐私安全` / `Privacy` | `隐私安全` / `Privacy` | 清晰直观，保持一致 |
| `nav.install` | `快速上手` / `Get Started` | `快速上手` / `Setup` | 保持简洁，避免英文导航栏过宽 |
| `nav.faq` | `常见问题` / `FAQ` | `常见问题` / `FAQ` | 保持自然母语表达 |
| `nav.download` | `免费下载` / `Download Beta` | `下载体验` / `Download` | 兼顾当前免费公测与后续商业软件定位，简洁友好 |

---

### 3. 首屏 Hero、下载区与支持软件条（`hero.*` / `download.*` / `hosts.*`）

- **对应功能点**：AI 直接连接本地三大修图软件自动调滑块/曲线/图层 + RAW 原片绝不出本机 + 分系统直下与非破坏性背书。

| Key | 改写前（`v0.1.0` 中 / 英） | 改写后（中 / 英） | 改写理由 |
| --- | --- | --- | --- |
| `hero.title` | `洞见光影，执掌后期。` / `See the light. Command the edit.` | `让 AI 替你调滑块，直连你的修图软件。` / `Let AI move the sliders inside your photo apps.` | 「调滑块」精准命中修图日常动作，不再云里雾里 |
| `hero.lead` | `承名自中土的真知晶球，Palantír 将你的创作直觉直接连通 Lightroom Classic、Photoshop 与 Nikon NX Studio。说出想要的影调，滑块、曲线与调整图层即时就位。所有的原片处理都是在本地进行。` / `Inspired by the Seeing-Stones of Middle-earth, Palantír connects your eye directly to...` | `直接连上你电脑里的 Lightroom Classic、Photoshop 和 Nikon NX Studio。不用再把 AI 给的参数一个个手动抄进软件——说出你想要的氛围和色调，滑块、曲线、图层自动帮你调好。所有 RAW 原片全程留在本地，绝不上传云端。` / `Palantír Studio plugs directly into Lightroom Classic, Photoshop, and Nikon NX Studio. Tell it the mood you're after—it moves the sliders, shapes the tone curve, and builds adjustment layers for you, while every RAW file stays safely on your computer.` | 去掉中土隐喻与「所有的……是在……」翻译腔，正面点出「不再手动抄 AI 参数」痛点 |
| `download.macFallback` | `Apple Silicon · .dmg（29.1 MB）` | `Apple M 系列芯片 · .dmg 安装包（29.1 MB）`（EN: `Apple Silicon (M-series) · .dmg (29.1 MB)`） | 注明 M 系列芯片，普通 Mac 用户无需查术语 |
| `download.winFallback` | `Windows 10/11 x64 · 含 Start-PalantirStudio.cmd（43.4 MB）` | `Windows 10/11（64 位）· 解压即用版（43.4 MB）`（EN: `Windows 10/11 (64-bit) · Portable .zip (43.4 MB)`） | 直白告知「免安装解压即用」，同步保留最新 43.4 MB 体积 |
| `download.checksums` | `下载 SHA-256 校验文件 ↓` / `SHA-256 checksums ↓` | `文件校验码（SHA-256）↓` / `Verify download (SHA-256) ↓` | 用途更易理解 |
| `hosts.lr` / `ps` / `nx` | `虚拟副本` / `调整图层` / `.nksc 备份` | `只改虚拟副本，不动原片` / `自动建可调图层` / `改 .nksc 前自动备份`（EN: `Safe Virtual Copies` / `Editable Adjustment Layers` / `Auto-Backed-Up .nksc`） | 把名词升级为带安全承诺的短句，消除用户怕修坏原图的顾虑 |

---

### 4. 实拍 RAW 交互对比区与 4 组调色配方（`demo.*` / `recipe.*` / `RECIPES`）

- **对应功能点**：同一张 Nikon Z 望京 SOHO RAW 原片导出 4 种风格成片，拖拽实时对比，同步展示 RGB 直方图与具体参数变动。

| 位置 | 改写前（`v0.1.0` 中 / 英） | 改写后（中 / 英） | 改写理由 |
| --- | --- | --- | --- |
| Eyebrow & 标题 | `真知预见 · AI RECIPES` / `一瞥，即见成片。`（EN: `FORESIGHT · AI RECIPES` / `One glance. Four worlds.`） | `实拍效果演示` / `说出想要的感觉，直接帮你调好。`（EN: `REAL RAW DEMO` / `Describe the mood. Watch the sliders move.`） | 去掉中英混排标眉和抽象奇幻标题，直给交互价值 |
| 副标题 `demo.sub` | `智能配方先读懂每张 RAW 的光比与色温，再呈现恰如其分的影调。拖动拉帘，看同一张实拍原片的四种可能。` | `再也不用看着 AI 建议一个个手拖滑块。下面是同一张望京 SOHO 原片导出的真实调色成片，左右拖动就能看对比。`（EN: `Stop copying slider values by hand. Below are real RAW exports of the same shot—drag the handle to compare before and after.`） | 去掉「拉帘」「恰如其分」，语言更像真实产品演示 |
| 右侧面板标签 | `✦ 智能配方（切换显影版本）` / `RGB 直方图（实时画面像素 / Live frame telemetry）` / `影调变动（透明可查 · 随时还原）` / `黑场` | `✦ 风格配方（点选切换真实成片）` / `RGB 直方图（随当前画面实时变化 / Live from current export）` / `调了哪些参数（仅展示改动 · 不动原片 / What Changed）` / `暗部` | 去掉「Live frame telemetry」「显影版本」等技术生造词 |
| 底部同步提示 | `已同步至虚拟副本（{name}）· 原片如初` | `已自动同步到「{name}」虚拟副本 · 原片完好无损`（EN: `Applied to Virtual Copy "{name}" — original RAW stays untouched`） | 用更贴近口语的表达强调原片安全 |
| 4 组配方与参数 | `胶片暖调` / `日系通透` / `清透蓝调` / `哑光暖灰`（EN: `Matte Slate`）及 AI 堆词描述；参数项 `曝光度` / `曲线黑场` / `Temp` | `暖调胶片` / `日系通透` / `利落蓝调` / `哑光杂志感`（EN: `Editorial Matte`），结合实拍建筑样片光感重写 4 段自然说明；参数项统一为 `曝光` / `黑场提亮` / `Color Temp` | 去掉「转入暖琥珀日光感」「高光收口」「呈现克制低反差的杂志建筑哑光影调」等 AI 腔，参数名贴合客户端界面 |

---

### 5. 工作台实景展示区（`gallery.*`）

- **对应功能点**：三栏工作台布局（左看图对比、中查改动参数、右自然语言对话）、前后滑动对比与双图并排同步缩放。

| 位置 | 改写前（`v0.1.0` 中 / 英） | 改写后（中 / 英） | 改写理由 |
| --- | --- | --- | --- |
| 板块标题与副标题 | `纤毫明察 · WORKBENCH` / `纤毫毕现，所见即所得。` / `实时直方图、无损拉帘、每一步参数轨迹清晰可见。看准了，再落进你的修图软件。` | `软件工作台` / `改了什么一目了然，满意再写回。` / `左边看画质对比，中间核对改动参数，右边像和修图师聊天一样提需求——觉得对了，一键同步进本机 Lightroom 或 Photoshop。` | 去掉「纤毫明察」「纤毫毕现」「落进」，按真实三栏画面结构把用法讲透 |
| 图 1 / 2 / 3 标题与说明 | `拉帘对照与智能配方` / `所言即所调` / `双图并排细审` | `实时滑动对比，所见即所得` / `说人话就能修，每步改动透明可查` / `双图并排对比，多版风格随便挑` | 替换「拉帘」「所言即所调」「细审」等书面/文言感词汇 |

---

### 6. 六大核心功能命名与说明重写（`features.*` / `feat.1` ~ `feat.6`）

- **对应功能点**：全面替换掉「THE SEEING-STONE / 一球在手，暗房皆通」叙事及「回环」「宿主」等术语，每个功能标题直接对应一个用户关心的核心痛点：

| 卡片 | 底层功能点 | 改写前（`v0.1.0` 中 / 英） | 改写后（中 / 英） | 改写理由 |
| --- | --- | --- | --- | --- |
| 板块头 | 跨软件自动操作核心能力 | `跨界连通 · THE SEEING-STONE` / `一球在手，暗房皆通。`（EN: `One stone. Every darkroom.`） | `核心功能` / `不只给修图建议，而是直接帮你调好。`（EN: `CORE FEATURES` / `An AI that edits, not just gives advice.`） | 直击竞品差异：普通 AI 只能嘴上给建议，Palantír 直接帮你动手调 |
| 1 | 直连 LR / PS / NX Studio 调滑块、曲线、图层 | `直通三端暗房` / `Three darkrooms, one voice` | `直接联动修图软件动手调` / `Edits Inside Your Real Apps` | 直接点出核心动作，不再用「暗房」隐喻绕弯 |
| 2 | 按单张照片曝光与光影动态计算调色参数，可调强度、可分享 | `智能配方，因片制宜` / `Recipes that read the frame` | `会看图调整的风格配方` / `Adaptive Color Recipes` | 与死板预设/LUT 对比，摄影师一听就懂优势在哪 |
| 3 | LR 虚拟副本 / PS 调整图层 / NX 自动 `.palantir.bak` 备份 | `原片如初，随心试错` / `Originals, untouched` | `绝不覆写原片，随时一键撤回` / `Zero Risk to Your Originals` | 明确「不覆写 + 可撤回」，给商业修图用户直接安全感 |
| 4 | 基于实时直方图与 Oklab 色彩连续性控光 | `先读光影，再定影调` / `Light first. Sliders second.` | `看得懂明暗数据，不乱过曝` / `Reads Real Exposure Data` | 用「防高光死白、暗部发灰发脏」说明结果，而非停留在口号层 |
| 5 | 仅本机 `127.0.0.1` 通信、授权目录白名单、30 秒单次校验与写后复核 | `步步回验，稳如磐石` / `Verified at every step`（正文仍含「本机回环」） | `仅限本机通信，目录权限可控` / `Local-Only & Permission-Locked` | 去掉「本机回环」与成语空话，直白说明安全机制与可控边界 |
| 6 | 开源 `palantir-mcp`（Apache-2.0）独立接入 Claude Desktop / Cursor / Codex | `开源底座，自由延展` / `Open core, built to extend` | `底层开源，支持接入常用 AI 工具` / `Open-Source Bridge for Power Users` | 明确面向习惯用 Claude / Cursor / Codex 的进阶玩家与开发者 |

---

### 7. 隐私与三档数据安全模式（`privacy.*` / `tier.0` ~ `tier.2`）

- **对应功能点**：原片始终留在本地，三档隐私模式自由切换（含 Tier 2 脱敏后支持完整视觉调色与蒙版），脱敏代码开源可查。

| 位置 | 改写前（`v0.1.0` 中 / 英） | 改写后（中 / 英） | 改写理由 |
| --- | --- | --- | --- |
| 板块标题与副标题 | `秘境守界 · PRIVACY` / `真知，只为你显现。` / `所有的原片处理都是在本地进行。三档隐私境界随心切换，底层脱敏源码完全开源。` | `隐私与数据安全` / `原片绝不出本机，传什么由你做主。` / `所有原片读取和渲染全都在你电脑上完成。按片子的保密级别随时切换三档隐私模式，负责脱敏的源码全程开源，随时可查。` | 去掉「秘境守界」「真知，只为你显现」「三档隐私境界」等中二修仙感措辞 |
| Tier 0 | `静默离线` — `全程断网运行。本地桥接、实时直方图、虚拟副本与历史回退照常可用。` | `完全离线模式` — `彻底断网，没有任何数据外传。照常连接修图软件、看直方图、建虚拟副本和一键撤回。` | 去掉「静默」「本地桥接」「历史回退」 |
| Tier 1 | `只传光影数值` — `仅发送直方图与基础曝光参数，无任何图像像素离开本机。` | `只传数据，不传画面` — `只把亮度分布和基础曝光数值发给 AI，照片画面本身绝不离开电脑，适合高保密商业客片。` | 结合高保密客片 / NDA 场景说明实用价值 |
| Tier 2 | `脱敏预览精修` — `本地重编码为 ≤1536px sRGB 小图，彻底剥离 GPS、机身序列号与路径，开启完整视觉调色与蒙版。` | `脱敏小图看图修` — `先在本地抹掉拍摄定位（GPS）、机身序列号和文件夹路径，再压缩成 ≤1536px 的 sRGB 小图发给 AI，既保护隐私又能支持完整看图调色与蒙版。` | 保留 `v0.1.0` 新增的「视觉调色与蒙版」功能点，同时去掉「重编码」「剥离」等机械措辞 |

---

### 8. 三步快速上手与常见问题 FAQ（`install.*` / `faq.*`）

- **快速上手（`install.*`）**：
  - 去掉 `即刻启程 · GET STARTED`、`三步，唤醒你的暗房`、`重启宿主即可`、`在宿主中选中照片`、`拉帘确认` 等词；
  - 改为 `快速上手` / `三步连上你的修图软件。`（保留 `公开内测免费体验`）；
  - Step 01 精确对接 `v0.1.0` 变更：`Windows 解压后双击运行 Start-PalantirStudio.cmd 就能用`；
  - Step 02 / 03 全部用具体软件名「Lightroom Classic / Photoshop」替代抽象的「宿主」。
- **常见问题（`faq.*`）**：
  - 补齐 `faq.eyebrow` 双语绑定（中文 `常见问题` / 英文 `FAQ`）；
  - 标题从 `启程之前。` 改为 `开始前，你可能想先了解的事。`（EN: `Common questions, straight answers.`）；
  - 5 组问答全部改写为直接给结论的口语化答复，并在 Q1 中把「档位 0/1/2」与软件内的 `Tier 0/1/2` 对应标明，Q5 与 `v0.1.0` 保持一致明确标注 `macOS（Apple M 系列芯片）` / `macOS (Apple Silicon)`。

---

### 9. 页脚、无障碍文案、排版修复与 `README.md`

- **页脚**：将「闭源商业桌面客户端（禁止未经授权的商业盈利分发）」改为更自然且保留同等法律效力的「商业桌面软件（未经许可禁止商用二次分发）」，`许可协议` 改为 `使用许可`。
- **无障碍 `alt` / `aria-label`**：同步替换工程味描述（如 `Original RAW baseline render`、`Supported host apps`、`read-only parameter deltas`）。
- **排版防折断优化**：在 `docs/styles.css` 为行内 `code` 增加 `white-space: nowrap;`，防止 `Start-PalantirStudio.cmd`、`.palantir-recipe.json` 跨行截断；在核心功能第 5 卡为 `（127.0.0.1）` 包裹 `.nowrap-group` 避免行尾孤立左括号；精调中文二级标题长度防止词中换行。
- **`README.md`**：开篇先用一句话说清产品定位，准确标注 macOS `.dmg` / Windows 便携 `.zip`，补全三大软件各自的无损保护说明，并用更自然清晰的分点呈现商业使用许可。

---

## 四、校验结果

- **冲突合并检查**：已基于最新上游 `origin/main`（`271e1e3`）完成变基，无任何冲突标记，完整保留 `v0.1.0` 下载直链、`Start-PalantirStudio.cmd`、`43.4 MB`、`?v=0.1.0` 等所有发布变更。
- **键值完整性校验**：`docs/app.js` 中 `I18N.en` 与 `I18N.zh` 全部 104 个 key 完全对齐，`docs/index.html` 中所有 `data-i18n` / `data-i18n-html` / `data-caption-key` 零缺失。
- **浏览器实测校验**：在本地静态预览中完成中英文切换、4 组实拍 RAW 配方联动、大图灯箱及桌面端排版折行核验，无控制台报错与水平溢出。
