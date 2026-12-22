(async function hydrateLatestRelease() {
  const REPO = "AaronyfDesign/palantir-studio-releases";
  const API_URL = `https://api.github.com/repos/${REPO}/releases/latest`;
  const FALLBACK_URL = `https://github.com/${REPO}/releases`;

  const badge = document.getElementById("release-badge");
  const meta = document.getElementById("release-meta");
  const btnMac = document.getElementById("btn-macos");
  const subMac = document.getElementById("sub-macos");
  const btnWin = document.getElementById("btn-windows");
  const subWin = document.getElementById("sub-windows");

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "";
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  }

  try {
    const resp = await fetch(API_URL, { headers: { Accept: "application/vnd.github+json" } });
    if (!resp.ok) return;
    const rel = await resp.json();
    const tag = rel.tag_name || "v0.2.0-beta";
    const published = rel.published_at ? rel.published_at.slice(0, 10) : "";
    const assets = Array.isArray(rel.assets) ? rel.assets : [];

    if (badge) {
      badge.textContent = `${tag} · 最新可下载版本`;
    }

    const macAsset = assets.find((a) => /\.(dmg|pkg)$/i.test(a.name))
      || assets.find((a) => /mac|darwin|osx/i.test(a.name) && /\.zip$/i.test(a.name));
    const winAsset = assets.find((a) => /\.(exe|msi)$/i.test(a.name))
      || assets.find((a) => /win/i.test(a.name) && /\.zip$/i.test(a.name));

    if (macAsset && btnMac && subMac) {
      btnMac.href = macAsset.browser_download_url;
      subMac.textContent = `${macAsset.name}${macAsset.size ? ` · ${formatBytes(macAsset.size)}` : ""}`;
    }
    if (winAsset && btnWin && subWin) {
      btnWin.href = winAsset.browser_download_url;
      subWin.textContent = `${winAsset.name}${winAsset.size ? ` · ${formatBytes(winAsset.size)}` : ""}`;
    }

    if (meta) {
      const dateStr = published ? `发布于 ${published} · ` : "";
      meta.innerHTML = `${dateStr}当前版本 <strong>${tag}</strong> · <a href="${rel.html_url || FALLBACK_URL}" target="_blank" rel="noopener">查看更新日志与全部安装包 ↗</a>`;
    }
  } catch (_err) {
    // Keep static fallback links pointing to GitHub Releases.
  }
})();
