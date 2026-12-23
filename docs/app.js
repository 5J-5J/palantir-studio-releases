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
      pageTitle: "Palantír Studio — See the Light. Command the Edit.",
      "nav.recipes": "AI Recipes",
      "nav.workbench": "Workbench",
      "nav.capabilities": "Features",
      "nav.privacy": "Privacy",
      "nav.install": "Get Started",
      "nav.faq": "FAQ",
      "nav.download": "Download Beta",
      "hero.title": 'See the light.<br /><span class="title-accent">Command the edit.</span>',
      "hero.lead":
        "Inspired by the Seeing-Stones of Middle-earth, Palantír connects your eye directly to Lightroom Classic, Photoshop, and Nikon NX Studio. Speak the tone—sliders, curves, and layers follow. All RAW processing happens locally.",
      "download.macTitle": "Download for macOS",
      "download.winTitle": "Download for Windows",
      "download.macFallback": "Apple Silicon · .dmg (29.1 MB)",
      "download.winFallback": "Windows 10/11 x64 · Start-PalantirStudio.cmd (.zip · 43.4 MB)",
      "download.checksums": "SHA-256 checksums ↓",
      "download.badgeFallback": "v0.1.0 · Public Beta",
      "download.badgeBeta": "Public Beta",
      "download.badgeLatest": "Latest Release",
      "hosts.lr": "Lightroom Classic · Virtual Copies",
      "hosts.ps": "Adobe Photoshop · Adjustment Layers",
      "hosts.nx": "Nikon NX Studio · .nksc Backups",
      "demo.eyebrow": "FORESIGHT · AI RECIPES",
      "demo.heading": "One glance. Four worlds.",
      "demo.sub": "AI Recipes read the light inside each RAW frame and shape tone to fit. Drag across four real Nikon Z renders.",
      "demo.realBadge": "Real Nikon Z RAW renders",
      "demo.beforeLabel": "Original RAW",
      "demo.exif": "Nikon Z · 85mm · 14-bit NEF · Real RAW Output",
      "demo.hint": "Drag to compare",
      "demo.recipesLabel": "✦ AI Recipes",
      "demo.recipesNote": "Switch RAW render",
      "demo.histLabel": "RGB Histogram",
      "demo.histNote": "Live frame telemetry",
      "demo.axisBlacks": "Blacks",
      "demo.axisMids": "Midtones",
      "demo.axisHighs": "Highlights",
      "demo.paramsLabel": "Adjustments",
      "demo.paramsNote": "Transparent · Reversible",
      "demo.vcPrefix": "RAW Render",
      "demo.syncTpl": "Synced to Virtual Copy ({name}) · Original untouched",
      "recipe.film": "Warm Film",
      "recipe.japanese": "Airy Daylight",
      "recipe.crisp": "Crisp Blue",
      "recipe.matte": "Matte Slate",
      "gallery.eyebrow": "CLARITY · WORKBENCH",
      "gallery.heading": "Crystal clear. Down to every slider.",
      "gallery.sub": "Live histograms, split curtain review, and every adjustment in plain view. Confirm once, and your host app applies it.",
      "gallery.shot1Title": "Split Curtain & AI Recipes",
      "gallery.shot1Desc": "Compare against the original RAW, then sync straight to a Lightroom virtual copy.",
      "gallery.shot1Caption": "Live split curtain, RGB histogram, and Lightroom Classic virtual copy sync",
      "gallery.shot2Title": "Speak Your Tone",
      "gallery.shot2Desc": "Describe mood, skin tone, or sky depth—every slider and curve stays yours to refine.",
      "gallery.shot2Caption": "Three-column darkroom workbench with transparent adjustments and chat",
      "gallery.shot3Title": "Side-by-Side Precision",
      "gallery.shot3Desc": "Single view, split curtain, or dual comparison with synced zoom and pan.",
      "gallery.shot3Caption": "Before and after side-by-side comparison inside Palantír Studio",
      "features.eyebrow": "THE SEEING-STONE",
      "features.heading": "One stone. Every darkroom.",
      "feat.1.title": "Three darkrooms, one voice",
      "feat.1.desc": "Works natively with Lightroom Classic, Adobe Photoshop, and Nikon NX Studio—right inside your existing workflow.",
      "feat.2.title": "Recipes that read the frame",
      "feat.2.desc": 'Adapts to exposure, contrast, and color in every shot. Tune intensity freely or share as <code>.palantir-recipe.json</code>.',
      "feat.3.title": "Originals, untouched",
      "feat.3.desc": 'Virtual copies in Lightroom, adjustment layers in Photoshop, and automatic <code>.palantir.bak</code> backups in NX Studio.',
      "feat.4.title": "Light first. Sliders second.",
      "feat.4.desc": "Reads luminance distribution and tonal continuity before moving a single control—smooth highlights, clean shadows.",
      "feat.5.title": "Verified at every step",
      "feat.5.desc": 'Runs strictly on <code>127.0.0.1</code> within folders you approve, verifying every edit right after it lands.',
      "feat.6.title": "Open core, built to extend",
      "feat.6.desc": 'Powered by Apache-2.0 <code>palantir-mcp</code>. Ready to plug directly into Claude Desktop, Cursor, and Codex.',
      "privacy.eyebrow": "YOUR EYES ONLY",
      "privacy.heading": "For your eyes only.",
      "privacy.sub": "All RAW processing happens locally. Choose how much leaves your machine—with open-source sanitization.",
      "privacy.auditLabel": "Inspect the open-source bridge and privacy layer",
      "tier.0.title": "Silent Offline",
      "tier.0.desc": "Zero network traffic. Full access to local bridges, live histograms, virtual copies, and instant rollback.",
      "tier.1.title": "Numbers Only",
      "tier.1.desc": "Sends only histogram stats and exposure values—zero image pixels leave your computer.",
      "tier.2.title": "Sanitized Preview",
      "tier.2.desc": "Locally resized ≤1536px sRGB preview with GPS, camera serials, and paths stripped for full visual grading and masking.",
      "install.eyebrow": "GET STARTED",
      "install.heading": "Three steps to your first grade.",
      "install.sub": "Public beta is free. Start with a test frame.",
      "install.s1.title": "Install Palantír Studio",
      "install.s1.desc": 'macOS: drag from <code>.dmg</code> into Applications. Windows: unzip and run <code>Start-PalantirStudio.cmd</code>.',
      "install.s2.title": "Link your host plugin",
      "install.s2.desc": 'Install the Lightroom Classic plugin <span class="nowrap-group">(<code>LRDevelopAgent.lrplugin</code>)</span> or Photoshop UXP plugin in one click, then restart.',
      "install.s3.title": "Select a frame. Speak the tone.",
      "install.s3.desc": "Pick a photo in your host app, tap an AI Recipe or describe the mood, and apply straight to a virtual copy or adjustment layer.",
      "faq.heading": "Before you begin.",
      "faq.q1": "Are my original RAW files uploaded to the cloud?",
      "faq.a1": "No. All RAW processing happens locally. Run completely offline (Tier 0), send histogram numbers only (Tier 1), or send a locally resized ≤1536px sRGB preview with GPS, camera serials, and file paths stripped (Tier 2).",
      "faq.q2": "Will Palantír Studio overwrite my originals?",
      "faq.a2": 'Never. Lightroom Classic writes only to a new virtual copy, Photoshop creates adjustment layers, and Nikon NX Studio saves a <code>.palantir.bak</code> backup before every edit.',
      "faq.q3": "macOS warns about an unverified developer—how do I open it?",
      "faq.a3": "Beta builds are not yet Apple-notarized. Right-click Palantír Studio in Applications and choose Open, or click Open Anyway in System Settings → Privacy & Security.",
      "faq.q4": "How does Palantír Studio relate to open-source palantir-mcp?",
      "faq.a4": '<code>palantir-mcp</code> (Apache-2.0) is the open-source local bridge for Claude Desktop, Cursor, and Codex. Palantír Studio is the dedicated desktop darkroom built on top—complete with split review, live histograms, and AI Recipes.',
      "faq.q5": "Which systems and photo apps are supported?",
      "faq.a5": "macOS (Apple Silicon) and Windows 10/11 x64, with native bridges for Lightroom Classic, Adobe Photoshop, and Nikon NX Studio.",
      "footer.copy": '© 2026 AaronyfDesign · Palantír Studio is commercial desktop software (unauthorized commercial redistribution prohibited). Core bridge <code>palantir-mcp</code> is open source under Apache-2.0.',
      "footer.license": "License",
      "footer.checksums": "SHA-256",
      "lightbox.close": "Close",
    },
    zh: {
      pageTitle: "Palantír Studio — 洞见光影，执掌后期",
      "nav.recipes": "智能配方",
      "nav.workbench": "实机界面",
      "nav.capabilities": "核心能力",
      "nav.privacy": "隐私安全",
      "nav.install": "快速上手",
      "nav.faq": "常见问题",
      "nav.download": "免费下载",
      "hero.title": '洞见光影，<br /><span class="title-accent">执掌后期。</span>',
      "hero.lead":
        "承名自中土的真知晶球，Palantír 将你的创作直觉直接连通 Lightroom Classic、Photoshop 与 Nikon NX Studio。说出想要的影调，滑块、曲线与调整图层即时就位。所有的原片处理都是在本地进行。",
      "download.macTitle": "下载 macOS 版",
      "download.winTitle": "下载 Windows 版",
      "download.macFallback": "Apple Silicon · .dmg（29.1 MB）",
      "download.winFallback": "Windows 10/11 x64 · 含 Start-PalantirStudio.cmd（43.4 MB）",
      "download.checksums": "下载 SHA-256 校验文件 ↓",
      "download.badgeFallback": "v0.1.0 · 公开内测",
      "download.badgeBeta": "公开内测",
      "download.badgeLatest": "最新版本",
      "hosts.lr": "Lightroom Classic · 虚拟副本",
      "hosts.ps": "Adobe Photoshop · 调整图层",
      "hosts.nx": "Nikon NX Studio · .nksc 备份",
      "demo.eyebrow": "真知预见 · AI RECIPES",
      "demo.heading": "一瞥，即见成片。",
      "demo.sub": "智能配方先读懂每张 RAW 的光比与色温，再呈现恰如其分的影调。拖动拉帘，看同一张实拍原片的四种可能。",
      "demo.realBadge": "Nikon Z 实拍 RAW 显影",
      "demo.beforeLabel": "RAW 原片",
      "demo.exif": "Nikon Z · 85mm · 14-bit NEF · 实拍显影",
      "demo.hint": "拖动拉帘对比",
      "demo.recipesLabel": "✦ 智能配方",
      "demo.recipesNote": "切换显影版本",
      "demo.histLabel": "RGB 直方图",
      "demo.histNote": "实时画面像素",
      "demo.axisBlacks": "黑场",
      "demo.axisMids": "中间调",
      "demo.axisHighs": "高光",
      "demo.paramsLabel": "影调变动",
      "demo.paramsNote": "透明可查 · 随时还原",
      "demo.vcPrefix": "真实显影",
      "demo.syncTpl": "已同步至虚拟副本（{name}）· 原片如初",
      "recipe.film": "胶片暖调",
      "recipe.japanese": "日系通透",
      "recipe.crisp": "清透蓝调",
      "recipe.matte": "哑光暖灰",
      "gallery.eyebrow": "纤毫明察 · WORKBENCH",
      "gallery.heading": "纤毫毕现，所见即所得。",
      "gallery.sub": "实时直方图、无损拉帘、每一步参数轨迹清晰可见。看准了，再落进你的修图软件。",
      "gallery.shot1Title": "拉帘对照与智能配方",
      "gallery.shot1Desc": "与原片同屏对比，满意即刻同步至 Lightroom 虚拟副本。",
      "gallery.shot1Caption": "实机界面：前后拉帘对照、RGB 直方图与 Lightroom 虚拟副本同步",
      "gallery.shot2Title": "所言即所调",
      "gallery.shot2Desc": "说出影调氛围与肤色质感，滑块与曲线精准响应，每一步皆可微调。",
      "gallery.shot2Caption": "实机界面：三栏暗房工作台、透明参数明细与自然语言调色",
      "gallery.shot3Title": "双图并排细审",
      "gallery.shot3Desc": "单图、拉帘、并排与多版本随心切换，细节缩放双图同步。",
      "gallery.shot3Caption": "实机界面：原图与虚拟副本前后并排对比",
      "features.eyebrow": "跨界连通 · THE SEEING-STONE",
      "features.heading": "一球在手，暗房皆通。",
      "feat.1.title": "直通三端暗房",
      "feat.1.desc": "无缝衔接 Lightroom Classic、Photoshop 与 Nikon NX Studio，留在你最顺手的创作环境里出片。",
      "feat.2.title": "智能配方，因片制宜",
      "feat.2.desc": '读懂每张照片的光比与肤色，动态生成专属影调。支持浓淡微调，也可导出 <code>.palantir-recipe.json</code> 分享。',
      "feat.3.title": "原片如初，随心试错",
      "feat.3.desc": 'Lightroom 自动建虚拟副本，Photoshop 仅建调整图层，NX Studio 写前自动留存 <code>.palantir.bak</code> 备份。',
      "feat.4.title": "先读光影，再定影调",
      "feat.4.desc": "以实时直方图与色彩连续性为底，高光柔顺收口，暗部干净通透。",
      "feat.5.title": "步步回验，稳如磐石",
      "feat.5.desc": '仅在本机回环（<code>127.0.0.1</code>）运行，只访问你授权的目录，每次写入自动复核。',
      "feat.6.title": "开源底座，自由延展",
      "feat.6.desc": '底层连接器 <code>palantir-mcp</code> 以 Apache-2.0 开源，可自由接入 Claude Desktop、Cursor 与 Codex。',
      "privacy.eyebrow": "秘境守界 · PRIVACY",
      "privacy.heading": "真知，只为你显现。",
      "privacy.sub": "所有的原片处理都是在本地进行。三档隐私境界随心切换，底层脱敏源码完全开源。",
      "privacy.auditLabel": "底层连接与脱敏源码公开可查",
      "tier.0.title": "静默离线",
      "tier.0.desc": "全程断网运行。本地桥接、实时直方图、虚拟副本与历史回退照常可用。",
      "tier.1.title": "只传光影数值",
      "tier.1.desc": "仅发送直方图与基础曝光参数，无任何图像像素离开本机。",
      "tier.2.title": "脱敏预览精修",
      "tier.2.desc": "本地重编码为 ≤1536px sRGB 小图，彻底剥离 GPS、机身序列号与路径，开启完整视觉调色与蒙版。",
      "install.eyebrow": "即刻启程 · GET STARTED",
      "install.heading": "三步，唤醒你的暗房。",
      "install.sub": "公开内测免费开放，建议先用测试照片体验。",
      "install.s1.title": "安装桌面端",
      "install.s1.desc": 'macOS 打开 <code>.dmg</code> 拖入「应用程序」；Windows 解压后双击运行 <code>Start-PalantirStudio.cmd</code>。',
      "install.s2.title": "关联修图插件",
      "install.s2.desc": '在设置中一键安装 Lightroom Classic 插件<span class="nowrap-group">（<code>LRDevelopAgent.lrplugin</code>）</span>或 Photoshop UXP 插件，重启宿主即可。',
      "install.s3.title": "开口即出片",
      "install.s3.desc": "在宿主中选中照片，轻点「✦ 智能配方」或说出想要的影调，拉帘确认后一键写入虚拟副本或调整图层。",
      "faq.heading": "启程之前。",
      "faq.q1": "RAW 原片会上传到云端吗？",
      "faq.a1": "不会。所有的原片处理都是在本地进行。可选择完全离线（Tier 0）、仅传直方图数值（Tier 1），或本地压缩至 ≤1536px 且剥离 GPS、机身序列号与路径的脱敏小图（Tier 2）。",
      "faq.q2": "会覆盖或损坏原始照片吗？",
      "faq.a2": '不会。Lightroom Classic 仅写入新建虚拟副本，Photoshop 仅创建非破坏性调整图层，Nikon NX Studio 每次修改前自动留存 <code>.palantir.bak</code> 备份。',
      "faq.q3": "macOS 首次打开提示「无法验证开发者」怎么办？",
      "faq.a3": "内测包尚未完成 Apple 公证。在「应用程序」中右键点击 Palantír Studio 选择「打开」，或在「系统设置 → 隐私与安全性」底部点击「仍要打开」。",
      "faq.q4": "Palantír Studio 与开源 palantir-mcp 有何区别？",
      "faq.a4": '<code>palantir-mcp</code>（Apache-2.0）是面向开发者的开源本地桥接底座，可接入 Claude Desktop、Cursor 或 Codex；Palantír Studio 是面向摄影师的完整桌面暗房，集成了拉帘对照、实时直方图与「智能配方」。',
      "faq.q5": "支持哪些系统与修图软件？",
      "faq.a5": "支持 macOS（Apple Silicon）与 Windows 10/11 64 位；支持 Lightroom Classic、Adobe Photoshop 与 Nikon NX Studio。",
      "footer.copy": '© 2026 AaronyfDesign · Palantír Studio 为闭源商业桌面客户端（禁止未经授权的商业盈利分发），底层 <code>palantir-mcp</code> 采用 Apache-2.0 开源。',
      "footer.license": "许可协议",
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
      name: { en: "Warm Film", zh: "胶片暖调" },
      brief: {
        en: "Warm amber daylight across facades, restrained sky roll-off, clean shadow structure.",
        zh: "建筑立面转入暖琥珀日光感，天空收敛柔和，保留高光与暗部建筑线条。",
      },
      params: [
        { name: { en: "Exposure", zh: "曝光度" }, text: "+0.25", pct: 62 },
        { name: { en: "Highlights", zh: "高光" }, text: "-52", pct: 24 },
        { name: { en: "Shadows", zh: "阴影" }, text: "+24", pct: 62 },
        { name: { en: "Temp", zh: "色温" }, text: "6300K", pct: 72 },
        { name: { en: "Black Lift", zh: "曲线黑场" }, text: "+14", pct: 64 },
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
        en: "Bright translucent sky and open shadows, soft highlight roll-off without washing out clouds.",
        zh: "天空与建筑立面提亮通透，高光收口留住云层层次，阴影轻抬增加空气感。",
      },
      params: [
        { name: { en: "Exposure", zh: "曝光度" }, text: "+0.45", pct: 72 },
        { name: { en: "Highlights", zh: "高光" }, text: "-34", pct: 33 },
        { name: { en: "Shadows", zh: "阴影" }, text: "+42", pct: 71 },
        { name: { en: "Temp", zh: "色温" }, text: "5050K", pct: 41 },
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
      name: { en: "Crisp Blue", zh: "清透蓝调" },
      brief: {
        en: "Deep blue sky density with tighter micro-contrast across glass and steel facades.",
        zh: "加深晴空蓝调密度与楼宇微反差，金属与玻璃幕墙线条更利落清晰。",
      },
      params: [
        { name: { en: "Exposure", zh: "曝光度" }, text: "+0.05", pct: 53 },
        { name: { en: "Highlights", zh: "高光" }, text: "-44", pct: 28 },
        { name: { en: "Shadows", zh: "阴影" }, text: "+16", pct: 58 },
        { name: { en: "Temp", zh: "色温" }, text: "4850K", pct: 36 },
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
      name: { en: "Matte Slate", zh: "哑光暖灰" },
      brief: {
        en: "Muted sky chroma and gently lifted blacks for restrained architectural editorial tone.",
        zh: "降低天空饱和并微抬黑场，呈现克制低反差的杂志建筑哑光影调。",
      },
      params: [
        { name: { en: "Exposure", zh: "曝光度" }, text: "+0.15", pct: 58 },
        { name: { en: "Highlights", zh: "高光" }, text: "-58", pct: 21 },
        { name: { en: "Shadows", zh: "阴影" }, text: "+28", pct: 64 },
        { name: { en: "Temp", zh: "色温" }, text: "5950K", pct: 65 },
        { name: { en: "Black Lift", zh: "曲线黑场" }, text: "+18", pct: 68 },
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
