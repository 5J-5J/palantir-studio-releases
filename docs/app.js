(function initPalantirLanding() {
  "use strict";

  const REPO = "AaronyfDesign/palantir-studio-releases";
  const DEFAULT_TAG = "v0.1.0";
  const DEFAULT_MAC_URL = `https://github.com/${REPO}/releases/download/${DEFAULT_TAG}/Palantir-Studio-0.1.1-macOS-arm64.dmg`;
  const DEFAULT_WIN_URL = `https://github.com/${REPO}/releases/download/${DEFAULT_TAG}/Palantir-Studio-0.1.0-Windows-x64-portable.zip`;
  const DEFAULT_SHA_URL = `https://github.com/${REPO}/releases/download/${DEFAULT_TAG}/SHA256SUMS.txt`;
  const STORAGE_KEY = "palantir_site_lang";

  /* ------------------------------------------------------------------
   * 0. Bilingual Dictionary (English Default + Chinese Preserved)
   * ------------------------------------------------------------------ */
  const I18N = {
    en: {
      pageTitle: "Palantír Studio — AI That Edits Inside Lightroom & Photoshop",
      "nav.recipes": "Live Demo",
      "nav.workbench": "Interface",
      "nav.capabilities": "Features",
      "nav.privacy": "Privacy",
      "nav.install": "Setup",
      "nav.faq": "FAQ",
      "nav.download": "Download",
      "hero.title": 'Let AI move the sliders<br /><span class="title-accent">inside your photo apps.</span>',
      "hero.lead":
        "Palantír Studio plugs directly into Lightroom Classic, Photoshop, and Nikon NX Studio. Tell it the mood you're after—it moves the sliders, shapes the tone curve, and builds adjustment layers for you, while every RAW file stays safely on your computer.",
      "download.macTitle": "Download for macOS",
      "download.winTitle": "Download for Windows",
      "download.macFallback": "Apple Silicon (M-series) · .dmg (29.1 MB)",
      "download.winFallback": "Windows 10/11 (64-bit) · Portable .zip (43.4 MB)",
      "download.checksums": "Verify download (SHA-256) ↓",
      "download.badgeFallback": "v0.1.0 · Public Beta",
      "download.badgeBeta": "Public Beta",
      "download.badgeLatest": "Latest Release",
      "hosts.lr": "Lightroom Classic · Safe Virtual Copies",
      "hosts.ps": "Adobe Photoshop · Editable Adjustment Layers",
      "hosts.nx": "Nikon NX Studio · Auto-Backed-Up .nksc",
      "demo.eyebrow": "REAL RAW DEMO",
      "demo.heading": "Describe the mood. Watch the sliders move.",
      "demo.sub": "Stop copying slider values by hand. Below are real RAW exports of the same shot—drag the handle to compare before and after.",
      "demo.realBadge": "Real RAW exports · No fake web filters",
      "demo.beforeLabel": "Original RAW",
      "demo.exif": "Nikon Z · 85mm · 14-bit NEF · Real RAW Export",
      "demo.hint": "Drag handle to compare before & after",
      "demo.recipesLabel": "✦ Color Recipes",
      "demo.recipesNote": "Click to compare real exports",
      "demo.histLabel": "RGB Histogram",
      "demo.histNote": "Live from current export",
      "demo.axisBlacks": "Blacks",
      "demo.axisMids": "Midtones",
      "demo.axisHighs": "Highlights",
      "demo.paramsLabel": "What Changed",
      "demo.paramsNote": "Preview only · Original safe",
      "demo.vcPrefix": "Edited Copy",
      "demo.syncTpl": 'Applied to Virtual Copy "{name}" — original RAW stays untouched',
      "recipe.film": "Warm Film",
      "recipe.japanese": "Airy Daylight",
      "recipe.crisp": "Crisp Blue",
      "recipe.matte": "Editorial Matte",
      "gallery.eyebrow": "INSIDE THE APP",
      "gallery.heading": "See every edit clearly. Apply when you're happy.",
      "gallery.sub": "Compare before and after, check every slider change, and fine-tune by chat—then sync straight into Lightroom or Photoshop.",
      "gallery.shot1Title": "Before & After Split View",
      "gallery.shot1Desc": "Slide between your original RAW and edited copy in real time, then save straight to Lightroom Classic.",
      "gallery.shot1Caption": "Real-time split comparison, live RGB histogram, and one-click Lightroom Classic virtual copy sync",
      "gallery.shot2Title": "Plain-Language Chat, Transparent Changes",
      "gallery.shot2Desc": "Ask for warmer light or softer contrast—every slider and tone curve tweak is listed before it applies.",
      "gallery.shot2Caption": "Three-column workspace showing the photo preview, every adjusted parameter, and the AI retouching chat",
      "gallery.shot3Title": "Side-by-Side & Multi-Version Review",
      "gallery.shot3Desc": "Switch between single, split, side-by-side, and version views with synced zoom to check fine detail.",
      "gallery.shot3Caption": "Comparing the original photo and a second edited virtual copy side by side with synced zoom",
      "features.eyebrow": "CORE FEATURES",
      "features.heading": "An AI that edits, not just gives advice.",
      "feat.1.title": "Edits Inside Your Real Apps",
      "feat.1.desc": "Connects directly to Lightroom Classic, Photoshop, and Nikon NX Studio so AI adjusts real sliders, curves, and layers—no copy-pasting settings.",
      "feat.2.title": "Adaptive Color Recipes",
      "feat.2.desc": 'Unlike rigid presets or LUTs that break in different lighting, Recipes read each photo\'s exposure and adapt automatically. Dial strength up or down, or share via <code>.palantir-recipe.json</code>.',
      "feat.3.title": "Zero Risk to Your Originals",
      "feat.3.desc": 'Every change stays reversible: Lightroom edits go to a virtual copy, Photoshop adds editable adjustment layers, and NX Studio saves a <code>.palantir.bak</code> backup before touching anything.',
      "feat.4.title": "Reads Real Exposure Data",
      "feat.4.desc": "Pairs live histogram data with perceptual color analysis (Oklab) instead of guessing—keeping bright highlights from clipping and shadows clean.",
      "feat.5.title": "Local-Only & Permission-Locked",
      "feat.5.desc": 'Talks strictly inside your computer <span class="nowrap-group">(<code>127.0.0.1</code>)</span> and only accesses folders you allow—backed by 30-second single-use confirmations and automatic write checks.',
      "feat.6.title": "Open-Source Bridge for Power Users",
      "feat.6.desc": 'Built on our Apache-2.0 <code>palantir-mcp</code> engine—if you already live in Claude Desktop, Cursor, or Codex, you can plug it in directly.',
      "privacy.eyebrow": "PRIVACY FIRST",
      "privacy.heading": "Your RAW files never leave your desk.",
      "privacy.sub": "All RAW reading and rendering happen on your machine. Pick how much context AI sees for each shoot—and verify our stripping code on GitHub anytime.",
      "privacy.auditLabel": "Don't take our word for it—inspect the open-source bridge & privacy code",
      "tier.0.title": "Completely Offline",
      "tier.0.desc": "Zero internet traffic. Keep using local app links, live histograms, virtual copies, and one-click undo completely offline.",
      "tier.1.title": "Numbers Only, Zero Pixels",
      "tier.1.desc": "Shares only histogram stats and basic exposure settings—not a single pixel leaves your machine. Built for NDA client work.",
      "tier.2.title": "Metadata-Stripped Preview",
      "tier.2.desc": "Locally strips GPS location, camera serials, and folder paths, then sends a small ≤1536px sRGB preview for full visual grading and masking.",
      "install.eyebrow": "QUICK SETUP",
      "install.heading": "Up and editing in three steps.",
      "install.sub": "Public beta is free—we recommend trying it on a few test photos first.",
      "install.s1.title": "Install Palantír Studio",
      "install.s1.desc": 'On macOS, open the <code>.dmg</code> and drag the app into Applications. On Windows, unzip the folder and run <code>Start-PalantirStudio.cmd</code>.',
      "install.s2.title": "Connect your photo app",
      "install.s2.desc": 'Open Settings to install the Lightroom Classic plugin <span class="nowrap-group">(<code>LRDevelopAgent.lrplugin</code>)</span> or Photoshop UXP plugin, then restart Lightroom or Photoshop.',
      "install.s3.title": "Pick a photo and describe the look",
      "install.s3.desc": "Select a photo in Lightroom or Photoshop, try a Color Recipe or describe the mood you want, review the split preview, and apply to a virtual copy or adjustment layer.",
      "faq.eyebrow": "FAQ",
      "faq.heading": "Common questions, straight answers.",
      "faq.q1": "Will my original RAW files ever be uploaded?",
      "faq.a1": "Never. All RAW processing happens locally on your computer. You decide what AI sees: Tier 0 stays completely offline; Tier 1 sends only histogram numbers with zero pixels; Tier 2 strips GPS, camera serial numbers, and file paths locally before sending a small ≤1536px sRGB preview.",
      "faq.q2": "Could it overwrite or ruin my original photos?",
      "faq.a2": 'No. Every edit is non-destructive and reversible: Lightroom Classic writes only to a working virtual copy, Photoshop adds editable adjustment layers and Smart Objects, and Nikon NX Studio saves a <code>.palantir.bak</code> backup before every edit.',
      "faq.q3": "macOS says the developer can't be verified—how do I open it?",
      "faq.a3": "Beta builds aren't Apple-notarized yet. Right-click Palantír Studio in your Applications folder and pick Open, or go to System Settings → Privacy & Security and click Open Anyway.",
      "faq.q4": "What's the difference between Palantír Studio and open-source palantir-mcp?",
      "faq.a4": '<code>palantir-mcp</code> (Apache-2.0) is our open-source local bridge for developers who want to hook Claude Desktop, Cursor, or Codex directly into photo apps. Palantír Studio is the ready-to-use desktop app designed for photographers, with split previews, live histograms, and adaptive Color Recipes built in.',
      "faq.q5": "Which operating systems and photo apps work with it?",
      "faq.a5": "Palantír Studio runs on macOS (Apple Silicon) and Windows 10/11 (64-bit). Right now it connects directly to Lightroom Classic, Adobe Photoshop, and Nikon NX Studio.",
      "footer.copy": '© 2026 AaronyfDesign · Palantír Studio is commercial software (commercial redistribution requires permission). Its local bridge <code>palantir-mcp</code> is open source under Apache-2.0.',
      "footer.license": "License",
      "footer.checksums": "SHA-256",
      "lightbox.close": "Close",
    },
    zh: {
      pageTitle: "Palantír Studio — 让 AI 直接在 Lightroom 和 Photoshop 里帮你修图",
      "nav.recipes": "效果演示",
      "nav.workbench": "软件界面",
      "nav.capabilities": "核心功能",
      "nav.privacy": "隐私安全",
      "nav.install": "快速上手",
      "nav.faq": "常见问题",
      "nav.download": "下载体验",
      "hero.title": '让 AI 替你调滑块，<br /><span class="title-accent">直连你的修图软件。</span>',
      "hero.lead":
        "直接连上你电脑里的 Lightroom Classic、Photoshop 和 Nikon NX Studio。不用再把 AI 给的参数一个个手动抄进软件——说出你想要的氛围和色调，滑块、曲线、图层自动帮你调好。所有 RAW 原片全程留在本地，绝不上传云端。",
      "download.macTitle": "下载 macOS 版",
      "download.winTitle": "下载 Windows 版",
      "download.macFallback": "Apple M 系列芯片 · .dmg 安装包（29.1 MB）",
      "download.winFallback": "Windows 10/11（64 位）· 解压即用版（43.4 MB）",
      "download.checksums": "文件校验码（SHA-256）↓",
      "download.badgeFallback": "v0.1.0 · 公开内测",
      "download.badgeBeta": "公开内测",
      "download.badgeLatest": "最新版本",
      "hosts.lr": "Lightroom Classic · 只改虚拟副本，不动原片",
      "hosts.ps": "Adobe Photoshop · 自动建可调图层",
      "hosts.nx": "Nikon NX Studio · 改 .nksc 前自动备份",
      "demo.eyebrow": "实拍效果演示",
      "demo.heading": "说出想要的感觉，直接帮你调好。",
      "demo.sub": "再也不用看着 AI 建议一个个手拖滑块。下面是同一张望京 SOHO 原片导出的真实调色成片，左右拖动就能看对比。",
      "demo.realBadge": "真实 RAW 导出成片 · 非网页滤镜模拟",
      "demo.beforeLabel": "RAW 原片",
      "demo.exif": "Nikon Z · 85mm · 14-bit NEF 原片实拍",
      "demo.hint": "左右拖动对比前后效果",
      "demo.recipesLabel": "✦ 风格配方",
      "demo.recipesNote": "点选切换真实成片",
      "demo.histLabel": "RGB 直方图",
      "demo.histNote": "随当前画面实时变化",
      "demo.axisBlacks": "暗部",
      "demo.axisMids": "中间调",
      "demo.axisHighs": "高光",
      "demo.paramsLabel": "调了哪些参数",
      "demo.paramsNote": "仅展示改动 · 不动原片",
      "demo.vcPrefix": "调色成片",
      "demo.syncTpl": "已自动同步到「{name}」虚拟副本 · 原片完好无损",
      "recipe.film": "暖调胶片",
      "recipe.japanese": "日系通透",
      "recipe.crisp": "利落蓝调",
      "recipe.matte": "哑光杂志感",
      "gallery.eyebrow": "软件工作台",
      "gallery.heading": "改了什么一目了然，满意再写回。",
      "gallery.sub": "左边看画质对比，中间核对改动参数，右边像和修图师聊天一样提需求——觉得对了，一键同步进本机 Lightroom 或 Photoshop。",
      "gallery.shot1Title": "实时滑动对比，所见即所得",
      "gallery.shot1Desc": "原片和成片同屏左右滑动对比，确认效果后一键写进 Lightroom 虚拟副本。",
      "gallery.shot1Caption": "工作台预览：前后滑动对比、实时 RGB 直方图与 Lightroom 虚拟副本同步",
      "gallery.shot2Title": "说人话就能修，每步改动透明可查",
      "gallery.shot2Desc": "像和修图师沟通一样说出想法，改了哪几个滑块、动了哪条曲线，全部清清楚楚列给你确认。",
      "gallery.shot2Caption": "工作台预览：左边看图、中间核对改动参数、右边自然语言对话调色",
      "gallery.shot3Title": "双图并排对比，多版风格随便挑",
      "gallery.shot3Desc": "支持单图瞬切、滑动对比、左右并排和多版本对照，放大看细节时两张图同步缩放移动。",
      "gallery.shot3Caption": "工作台预览：原图与多个调色版本左右并排对比，支持同步缩放查看细节",
      "features.eyebrow": "核心功能",
      "features.heading": "不只给修图建议，而是直接帮你调好。",
      "feat.1.title": "直接联动修图软件动手调",
      "feat.1.desc": "直连你本机的 Lightroom Classic、Photoshop 和 Nikon NX Studio，AI 自动帮你拖滑块、拉曲线、建图层，不用自己对照建议手动折腾。",
      "feat.2.title": "会看图调整的风格配方",
      "feat.2.desc": '告别生搬硬套的死板预设。配方会先读懂每张照片自己的曝光与光影，再动态算出合适参数；浓淡随时可调，还能导出 <code>.palantir-recipe.json</code> 发给朋友复用。',
      "feat.3.title": "绝不覆写原片，随时一键撤回",
      "feat.3.desc": '在 Lightroom 里只改动虚拟副本，在 Photoshop 里只建可开关的调整图层，在 NX Studio 里每次修改前都会自动留一份 <code>.palantir.bak</code> 备份，怎么试都不怕修坏。',
      "feat.4.title": "看得懂明暗数据，不乱过曝",
      "feat.4.desc": "不是凭感觉瞎调，而是结合真实直方图分布与人眼色彩规律（Oklab）精细控光，防止高光死白、暗部发灰发脏，色彩过渡更耐看。",
      "feat.5.title": "仅限本机通信，目录权限可控",
      "feat.5.desc": '所有控制指令严格限制在电脑内部<span class="nowrap-group">（<code>127.0.0.1</code>）</span>，只读写你授权的文件夹；每次写入都经过 30 秒单次校验并自动核对结果，发现异常立刻叫停。',
      "feat.6.title": "底层开源，支持接入常用 AI 工具",
      "feat.6.desc": '负责连接修图软件的底层核心 <code>palantir-mcp</code> 已按 Apache-2.0 开源，习惯用 Claude Desktop、Cursor 或 Codex 的进阶玩家可以直接单独接入。',
      "privacy.eyebrow": "隐私与数据安全",
      "privacy.heading": "原片绝不出本机，传什么由你做主。",
      "privacy.sub": "所有原片读取和渲染全都在你电脑上完成。按片子的保密级别随时切换三档隐私模式，负责脱敏的源码全程开源，随时可查。",
      "privacy.auditLabel": "不放心？负责本机连接与隐私脱敏的代码完全开源，欢迎随时查验",
      "tier.0.title": "完全离线模式",
      "tier.0.desc": "彻底断网，没有任何数据外传。照常连接修图软件、看直方图、建虚拟副本和一键撤回。",
      "tier.1.title": "只传数据，不传画面",
      "tier.1.desc": "只把亮度分布和基础曝光数值发给 AI，照片画面本身绝不离开电脑，适合高保密商业客片。",
      "tier.2.title": "脱敏小图看图修",
      "tier.2.desc": "先在本地抹掉拍摄定位（GPS）、机身序列号和文件夹路径，再压缩成 ≤1536px 的 sRGB 小图发给 AI，既保护隐私又能支持完整看图调色与蒙版。",
      "install.eyebrow": "快速上手",
      "install.heading": "三步连上你的修图软件。",
      "install.sub": "目前公开内测免费体验，建议先拿几张测试照片跑一遍流程。",
      "install.s1.title": "安装软件",
      "install.s1.desc": 'macOS 打开 <code>.dmg</code> 把图标拖进「应用程序」；Windows 解压后双击运行 <code>Start-PalantirStudio.cmd</code> 就能用。',
      "install.s2.title": "关联你的修图软件",
      "install.s2.desc": '打开软件「设置」，一键安装 Lightroom Classic 插件<span class="nowrap-group">（<code>LRDevelopAgent.lrplugin</code>）</span>或 Photoshop 插件，再重启一下修图软件就连通了。',
      "install.s3.title": "选张照片，边聊边修",
      "install.s3.desc": "在 Lightroom 或 Photoshop 里点开一张照片，选个现成配方或直接打字说说想要的感觉——滑动对比满意后，一键写进虚拟副本或调整图层。",
      "faq.eyebrow": "常见问题",
      "faq.heading": "开始前，你可能想先了解的事。",
      "faq.q1": "我的 RAW 原片会被上传到云端吗？",
      "faq.a1": "绝不会。所有原片始终留在你自己的电脑里。你可以按片子保密要求随时切档：档位 0（Tier 0）完全断网离线；档位 1（Tier 1）只发直方图数值，不传任何画面；档位 2（Tier 2）会在本地抹掉 GPS 定位、相机序列号和文件夹路径后，再发一张 ≤1536px 的 sRGB 小预览图给 AI 参考。",
      "faq.q2": "会把我的原图改坏或直接覆盖掉吗？",
      "faq.a2": '不会，所有改动都可逆。在 Lightroom Classic 里只操作新建的虚拟副本；在 Photoshop 里只添加可随时开关的调整图层和智能对象；在 Nikon NX Studio 里每次修改前都会自动生成 <code>.palantir.bak</code> 备份，不满意随时一键还原。',
      "faq.q3": "macOS 首次打开提示「无法验证开发者」怎么办？",
      "faq.a3": "因为当前还是内测版，暂未提交苹果官方公证。首次打开时，请在「应用程序」里右键点击 Palantír Studio 选择「打开」，或前往「系统设置 → 隐私与安全性」底部点击「仍要打开」即可正常使用。",
      "faq.q4": "Palantír Studio 和开源的 palantir-mcp 有什么区别？",
      "faq.a4": '<code>palantir-mcp</code>（Apache-2.0 协议开源）是给开发者和折腾党用的底层连接工具，可以直接接进 Claude Desktop、Cursor 或 Codex；而 Palantír Studio 是面向摄影师做好的完整桌面修图软件，自带前后滑动对比、实时直方图和开箱即用的风格配方，装上就能修图。',
      "faq.q5": "支持哪些电脑系统和修图软件？",
      "faq.a5": "电脑系统支持 macOS（Apple M 系列芯片）和 Windows 10/11（64 位）；目前可以直接联动 Lightroom Classic、Adobe Photoshop 和 Nikon NX Studio。",
      "footer.copy": '© 2026 AaronyfDesign · Palantír Studio 为商业桌面软件（未经许可禁止商用二次分发），底层连接组件 <code>palantir-mcp</code> 按 Apache-2.0 协议开源。',
      "footer.license": "使用许可",
      "footer.checksums": "SHA-256 校验",
      "lightbox.close": "关闭",
    },
  };

  let currentLang = "en";
  let currentRecipeKey = "film";
  let cachedRelease = null;

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || "";
  }

  function resolveInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get("lang") || "").toLowerCase();
    if (q === "zh" || q === "en") return q;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "zh" || saved === "en") return saved;
    } catch (_err) {
      // Ignore storage access errors in private browsing
    }
    return "en";
  }

  /* ------------------------------------------------------------------
   * 1. OS Platform Detection & Smart Primary CTA Highlight
   * ------------------------------------------------------------------ */
  function detectPlatform() {
    const uaDataPlatform =
      navigator.userAgentData && typeof navigator.userAgentData.platform === "string"
        ? navigator.userAgentData.platform
        : "";
    const raw = `${uaDataPlatform} ${navigator.platform || ""} ${navigator.userAgent || ""}`.toLowerCase();
    if (/win32|win64|windows/.test(raw)) return "windows";
    return "macos";
  }

  function applyPlatformHighlight() {
    const btnMac = document.getElementById("btn-macos");
    const btnWin = document.getElementById("btn-windows");
    if (!btnMac || !btnWin) return;

    const os = detectPlatform();
    if (os === "windows") {
      btnWin.classList.add("btn-primary");
      btnWin.classList.remove("btn-secondary");
      btnMac.classList.add("btn-secondary");
      btnMac.classList.remove("btn-primary");
    } else {
      btnMac.classList.add("btn-primary");
      btnMac.classList.remove("btn-secondary");
      btnWin.classList.add("btn-secondary");
      btnWin.classList.remove("btn-primary");
    }
  }

  /* ------------------------------------------------------------------
   * 2. GitHub Releases Hydration (Pre-release & Empty-Asset Fallback)
   * ------------------------------------------------------------------ */
  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "";
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  }

  function pickAssets(release) {
    const assets = Array.isArray(release && release.assets) ? release.assets : [];
    const mac =
      assets.find((a) => /\.(dmg|pkg)$/i.test(a.name)) ||
      assets.find((a) => /mac|darwin|osx/i.test(a.name) && /\.zip$/i.test(a.name)) ||
      null;
    const win =
      assets.find((a) => /\.(exe|msi)$/i.test(a.name)) ||
      assets.find((a) => /win/i.test(a.name) && /\.zip$/i.test(a.name)) ||
      null;
    const sha = assets.find((a) => /sha256/i.test(a.name)) || null;
    return { mac, win, sha };
  }

  async function fetchJsonSafe(url) {
    try {
      const resp = await fetch(url, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!resp.ok) return null;
      return await resp.json();
    } catch (_err) {
      return null;
    }
  }

  async function resolveBestRelease() {
    const latestUrl = `https://api.github.com/repos/${REPO}/releases/latest`;
    const listUrl = `https://api.github.com/repos/${REPO}/releases?per_page=5`;

    const latest = await fetchJsonSafe(latestUrl);
    if (latest && !latest.draft) {
      const matched = pickAssets(latest);
      if (matched.mac || matched.win) {
        return latest;
      }
    }

    const list = await fetchJsonSafe(listUrl);
    if (Array.isArray(list)) {
      const candidate = list.find((item) => item && !item.draft) || null;
      if (candidate) return candidate;
    }

    return latest && !latest.draft ? latest : null;
  }

  function renderReleaseUI(rel) {
    const badge = document.getElementById("release-badge");
    const meta = document.getElementById("release-meta");
    const btnMac = document.getElementById("btn-macos");
    const subMac = document.getElementById("sub-macos");
    const btnWin = document.getElementById("btn-windows");
    const subWin = document.getElementById("sub-windows");

    if (!rel) {
      if (badge) badge.textContent = t("download.badgeFallback");
      if (btnMac) {
        btnMac.href = DEFAULT_MAC_URL;
        btnMac.setAttribute("download", "Palantir-Studio-0.1.1-macOS-arm64.dmg");
      }
      if (subMac) subMac.textContent = t("download.macFallback");
      if (btnWin) {
        btnWin.href = DEFAULT_WIN_URL;
        btnWin.setAttribute("download", "Palantir-Studio-0.1.0-Windows-x64-portable.zip");
      }
      if (subWin) subWin.textContent = t("download.winFallback");
      if (meta) {
        meta.textContent = "";
        const strong = document.createElement("strong");
        strong.textContent = DEFAULT_TAG;
        meta.appendChild(strong);
        meta.appendChild(document.createTextNode(" · "));
        const link = document.createElement("a");
        link.href = DEFAULT_SHA_URL;
        link.setAttribute("download", "SHA256SUMS.txt");
        link.textContent = t("download.checksums");
        meta.appendChild(link);
      }
      return;
    }

    const tag = rel.tag_name || DEFAULT_TAG;
    const published = typeof rel.published_at === "string" ? rel.published_at.slice(0, 10) : "";
    const { mac, win, sha } = pickAssets(rel);

    if (badge) {
      badge.textContent = rel.prerelease
        ? `${tag} · ${t("download.badgeBeta")}`
        : `${tag} · ${t("download.badgeLatest")}`;
    }

    if (btnMac && subMac) {
      if (mac && mac.browser_download_url) {
        btnMac.href = mac.browser_download_url;
        btnMac.setAttribute("download", mac.name);
        const sizeText = formatBytes(mac.size);
        subMac.textContent = sizeText ? `${mac.name} · ${sizeText}` : mac.name;
      } else {
        btnMac.href = DEFAULT_MAC_URL;
        btnMac.setAttribute("download", "Palantir-Studio-0.1.1-macOS-arm64.dmg");
        subMac.textContent = t("download.macFallback");
      }
    }

    if (btnWin && subWin) {
      if (win && win.browser_download_url) {
        btnWin.href = win.browser_download_url;
        btnWin.setAttribute("download", win.name);
        const sizeText = formatBytes(win.size);
        subWin.textContent = sizeText ? `${win.name} · ${sizeText}` : win.name;
      } else {
        btnWin.href = DEFAULT_WIN_URL;
        btnWin.setAttribute("download", "Palantir-Studio-0.1.0-Windows-x64-portable.zip");
        subWin.textContent = t("download.winFallback");
      }
    }

    if (meta) {
      meta.textContent = "";
      if (published) {
        meta.appendChild(document.createTextNode(`${published} · `));
      }
      const strong = document.createElement("strong");
      strong.textContent = tag;
      meta.appendChild(strong);
      meta.appendChild(document.createTextNode(" · "));
      const link = document.createElement("a");
      link.href = (sha && sha.browser_download_url) || DEFAULT_SHA_URL;
      link.setAttribute("download", (sha && sha.name) || "SHA256SUMS.txt");
      link.textContent = t("download.checksums");
      meta.appendChild(link);
    }
  }

  async function hydrateLatestRelease() {
    cachedRelease = await resolveBestRelease();
    renderReleaseUI(cachedRelease);
  }

  /* ------------------------------------------------------------------
   * 3. Real RAW-Developed Architecture Curtain Compare (Zero CSS Faking)
   * ------------------------------------------------------------------ */
  const RECIPES = {
    film: {
      src: "assets/soho-film.jpg",
      name: { en: "Warm Film", zh: "暖调胶片" },
      brief: {
        en: "Warms up the facades with golden afternoon light, tames the bright sky, and keeps shadow lines clean.",
        zh: "给建筑铺上一层温暖的午后阳光，柔和压住天空高光，暗部线条依然干净利落。",
      },
      params: [
        { name: { en: "Exposure", zh: "曝光" }, text: "+0.25", pct: 62 },
        { name: { en: "Highlights", zh: "高光" }, text: "-52", pct: 24 },
        { name: { en: "Shadows", zh: "阴影" }, text: "+24", pct: 62 },
        { name: { en: "Color Temp", zh: "色温" }, text: "6300K", pct: 72 },
        { name: { en: "Black Lift", zh: "黑场提亮" }, text: "+14", pct: 64 },
      ],
      hist: {
        r: [0.1, 1.2, 4.1, 7.4, 10.3, 10.2, 9.9, 6.8, 6.7, 6.9, 6.3, 28.1, 40.3, 64.0, 36.5, 3.3, 4.7, 7.8, 7.8, 1.7],
        g: [0.1, 1.0, 3.4, 7.4, 8.8, 8.2, 8.2, 6.7, 4.8, 4.8, 4.4, 17.9, 37.6, 64.0, 15.5, 6.7, 5.5, 1.9, 0.3, 0.0],
        b: [0.1, 1.2, 3.6, 7.2, 9.0, 9.2, 7.2, 6.2, 4.7, 4.3, 4.2, 12.7, 35.9, 64.0, 16.8, 3.2, 1.3, 0.1, 0.0, 0.0],
      },
    },
    japanese: {
      src: "assets/soho-japanese.jpg",
      name: { en: "Airy Daylight", zh: "日系通透" },
      brief: {
        en: "Lifts the shadows and brightens the sky for an open, breezy look while keeping cloud texture intact.",
        zh: "整体提亮并轻抬阴影，让天空更清透有空气感，同时留住云层细节不死白。",
      },
      params: [
        { name: { en: "Exposure", zh: "曝光" }, text: "+0.45", pct: 72 },
        { name: { en: "Highlights", zh: "高光" }, text: "-34", pct: 33 },
        { name: { en: "Shadows", zh: "阴影" }, text: "+42", pct: 71 },
        { name: { en: "Color Temp", zh: "色温" }, text: "5050K", pct: 41 },
        { name: { en: "Contrast", zh: "对比度" }, text: "-8", pct: 46 },
      ],
      hist: {
        r: [0.0, 0.3, 1.3, 2.8, 4.5, 5.7, 8.1, 8.7, 8.5, 6.7, 5.8, 6.6, 9.2, 34.4, 56.9, 64.0, 8.2, 4.9, 10.1, 7.9],
        g: [0.0, 0.1, 0.5, 1.5, 3.0, 5.0, 7.2, 8.2, 8.9, 8.7, 7.8, 6.6, 5.9, 5.9, 7.1, 39.8, 63.2, 64.0, 12.9, 6.4],
        b: [0.0, 0.0, 0.2, 0.4, 0.8, 1.5, 2.9, 3.4, 4.5, 5.9, 5.3, 4.3, 4.6, 4.1, 3.3, 2.8, 4.1, 12.2, 29.6, 64.0],
      },
    },
    crisp: {
      src: "assets/soho-crisp.jpg",
      name: { en: "Crisp Blue", zh: "利落蓝调" },
      brief: {
        en: "Deepens the sky blue and tightens local contrast so glass and steel lines stand out sharply.",
        zh: "压深晴空蓝色、拉紧局部反差，让玻璃幕墙和金属线条显得更立体利落。",
      },
      params: [
        { name: { en: "Exposure", zh: "曝光" }, text: "+0.05", pct: 53 },
        { name: { en: "Highlights", zh: "高光" }, text: "-44", pct: 28 },
        { name: { en: "Shadows", zh: "阴影" }, text: "+16", pct: 58 },
        { name: { en: "Color Temp", zh: "色温" }, text: "4850K", pct: 36 },
        { name: { en: "Contrast", zh: "对比度" }, text: "+18", pct: 64 },
      ],
      hist: {
        r: [2.6, 6.7, 8.8, 10.3, 8.8, 5.8, 6.1, 6.0, 8.2, 31.0, 41.2, 64.0, 13.0, 3.5, 7.7, 6.3, 3.5, 0.4, 0.0, 0.0],
        g: [0.9, 3.1, 7.5, 8.4, 8.5, 7.2, 7.1, 4.9, 4.8, 4.6, 4.8, 26.9, 43.6, 64.0, 7.3, 6.9, 2.5, 0.4, 0.0, 0.0],
        b: [0.3, 1.5, 3.8, 6.5, 8.3, 9.7, 8.8, 6.8, 7.2, 5.5, 4.4, 4.3, 5.9, 15.4, 37.7, 64.0, 42.0, 1.8, 0.2, 0.0],
      },
    },
    matte: {
      src: "assets/soho-matte.jpg",
      name: { en: "Editorial Matte", zh: "哑光杂志感" },
      brief: {
        en: "Pulls back sky saturation and softly lifts the blacks for a calm, understated magazine print feel.",
        zh: "收低天空饱和度，微微拉起暗部黑场，自带克制耐看的建筑画册质感。",
      },
      params: [
        { name: { en: "Exposure", zh: "曝光" }, text: "+0.15", pct: 58 },
        { name: { en: "Highlights", zh: "高光" }, text: "-58", pct: 21 },
        { name: { en: "Shadows", zh: "阴影" }, text: "+28", pct: 64 },
        { name: { en: "Color Temp", zh: "色温" }, text: "5950K", pct: 65 },
        { name: { en: "Black Lift", zh: "黑场提亮" }, text: "+18", pct: 68 },
      ],
      hist: {
        r: [0.1, 1.2, 4.0, 7.0, 9.5, 8.8, 8.4, 5.7, 6.0, 6.1, 7.0, 30.2, 34.9, 64.0, 14.5, 2.7, 5.9, 6.2, 5.3, 0.8],
        g: [0.1, 1.0, 3.3, 7.3, 8.7, 8.1, 8.0, 6.6, 4.7, 4.7, 4.3, 18.4, 36.8, 64.0, 12.0, 6.2, 5.6, 1.9, 0.3, 0.0],
        b: [0.1, 1.3, 4.0, 8.4, 10.6, 11.1, 8.9, 7.6, 5.7, 5.2, 4.7, 12.9, 40.5, 64.0, 38.5, 4.0, 1.9, 0.2, 0.0, 0.0],
      },
    },
  };

  function buildHistogramPath(values) {
    const w = 280;
    const h = 76;
    const step = w / (values.length - 1);
    const pts = values.map((v, i) => [i * step, h - Math.min(v, 70)]);
    let d = `M 0 ${h} L ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i += 1) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[i + 1];
      const cx = ((x1 + x2) / 2).toFixed(1);
      d += ` Q ${x1.toFixed(1)} ${y1.toFixed(1)}, ${cx} ${((y1 + y2) / 2).toFixed(1)}`;
    }
    const last = pts[pts.length - 1];
    d += ` L ${last[0].toFixed(1)} ${last[1].toFixed(1)} L ${w} ${h} Z`;
    return d;
  }

  let applyRecipeRef = () => {};

  function initWorkbench() {
    const stage = document.getElementById("compare-stage");
    const divider = document.getElementById("curtain-divider");
    const imgAfter = document.getElementById("img-after");
    const afterLabel = document.getElementById("stage-after-label");
    const vcTag = document.getElementById("demo-vc-tag");
    const briefEl = document.getElementById("recipe-brief");
    const paramList = document.getElementById("param-list");
    const syncText = document.getElementById("demo-sync-text");
    const histR = document.getElementById("hist-r");
    const histG = document.getElementById("hist-g");
    const histB = document.getElementById("hist-b");

    if (!stage || !divider || !imgAfter) return;

    Object.values(RECIPES).forEach((r) => {
      const preload = new Image();
      preload.src = r.src;
    });

    let currentSplit = 50;

    function setSplit(pct) {
      const clamped = Math.max(8, Math.min(92, Math.round(pct * 10) / 10));
      currentSplit = clamped;
      stage.style.setProperty("--split", `${clamped}%`);
      divider.setAttribute("aria-valuenow", String(Math.round(clamped)));
    }

    function updateFromClientX(clientX) {
      const rect = stage.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setSplit(pct);
    }

    let dragging = false;

    stage.addEventListener("pointerdown", (e) => {
      dragging = true;
      stage.classList.add("is-dragging");
      if (stage.setPointerCapture) {
        try {
          stage.setPointerCapture(e.pointerId);
        } catch (_err) {
          // Ignore synthetic pointer events
        }
      }
      updateFromClientX(e.clientX);
    });

    stage.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });

    const stopDrag = () => {
      dragging = false;
      stage.classList.remove("is-dragging");
    };
    stage.addEventListener("pointerup", stopDrag);
    stage.addEventListener("pointercancel", stopDrag);

    divider.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSplit(currentSplit - 4);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setSplit(currentSplit + 4);
      } else if (e.key === "Home") {
        e.preventDefault();
        setSplit(10);
      } else if (e.key === "End") {
        e.preventDefault();
        setSplit(90);
      }
    });

    function renderParams(params) {
      if (!paramList) return;
      paramList.textContent = "";
      params.forEach((p) => {
        const item = document.createElement("div");
        item.className = "param-item";

        const meta = document.createElement("div");
        meta.className = "param-meta";
        const name = document.createElement("span");
        name.className = "param-name";
        name.textContent = p.name[currentLang] || p.name.en;
        const val = document.createElement("span");
        val.className = "param-val";
        val.textContent = p.text;
        meta.appendChild(name);
        meta.appendChild(val);

        const track = document.createElement("div");
        track.className = "param-track";
        const zero = document.createElement("span");
        zero.className = "param-zero";
        const fill = document.createElement("span");
        fill.className = "param-fill";
        const left = Math.min(50, p.pct);
        const width = Math.max(4, Math.abs(p.pct - 50));
        fill.style.left = `${left}%`;
        fill.style.width = `${width}%`;
        track.appendChild(zero);
        track.appendChild(fill);

        item.appendChild(meta);
        item.appendChild(track);
        paramList.appendChild(item);
      });
    }

    function applyRecipe(key) {
      currentRecipeKey = RECIPES[key] ? key : "film";
      const recipe = RECIPES[currentRecipeKey];
      const rName = recipe.name[currentLang] || recipe.name.en;
      imgAfter.src = recipe.src;
      imgAfter.alt = rName;
      if (afterLabel) afterLabel.textContent = `✦ ${rName}`;
      if (vcTag) vcTag.textContent = `${t("demo.vcPrefix")} · ${rName}`;
      if (briefEl) briefEl.textContent = recipe.brief[currentLang] || recipe.brief.en;
      if (syncText) syncText.textContent = t("demo.syncTpl").replace("{name}", rName);

      if (histR && histG && histB) {
        histR.setAttribute("d", buildHistogramPath(recipe.hist.r));
        histG.setAttribute("d", buildHistogramPath(recipe.hist.g));
        histB.setAttribute("d", buildHistogramPath(recipe.hist.b));
      }
      renderParams(recipe.params);

      document.querySelectorAll(".recipe-chip").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.recipe === currentRecipeKey);
      });
    }

    applyRecipeRef = applyRecipe;

    document.querySelectorAll(".recipe-chip").forEach((btn) => {
      btn.addEventListener("click", () => applyRecipe(btn.dataset.recipe));
    });

    applyRecipe("film");
  }

  /* ------------------------------------------------------------------
   * 4. Language Switcher (Default: EN, Preserved: ZH)
   * ------------------------------------------------------------------ */
  function applyLanguage(lang, persist) {
    currentLang = lang === "zh" ? "zh" : "en";
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.title = t("pageTitle");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = t(el.dataset.i18n);
      if (val) el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const val = t(el.dataset.i18nHtml);
      if (val) el.innerHTML = val;
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, currentLang);
      } catch (_err) {
        // Ignore storage restrictions
      }
    }

    applyRecipeRef(currentRecipeKey);
    renderReleaseUI(cachedRelease);
  }

  function initLanguageSwitcher() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang, true));
    });
    applyLanguage(resolveInitialLang(), false);
  }

  /* ------------------------------------------------------------------
   * 5. Real UI Screenshot Lightbox
   * ------------------------------------------------------------------ */
  function initLightbox() {
    const dialog = document.getElementById("shot-lightbox");
    const img = document.getElementById("lightbox-img");
    const caption = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    if (!dialog || !img || !caption || typeof dialog.showModal !== "function") return;

    document.querySelectorAll(".shot-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const cap = trigger.dataset.captionKey ? t(trigger.dataset.captionKey) : "";
        img.src = trigger.dataset.shot || "";
        img.alt = cap || "Screenshot preview";
        caption.textContent = cap;
        dialog.showModal();
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => dialog.close());
    }

    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }

  applyPlatformHighlight();
  initWorkbench();
  initLanguageSwitcher();
  initLightbox();
  hydrateLatestRelease();
})();
