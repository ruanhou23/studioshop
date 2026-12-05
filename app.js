const fallbackConfig = {
  releaseSource: {
    githubRepo: "ruanhou23/studioshop",
  },
  brand: {
    name: "Ken Studio",
    tagline: "Bộ công cụ sáng tạo & sản xuất video AI chạy trực tiếp trên máy của bạn",
    announcement: "Tự động đồng bộ phiên bản mới nhất cho Windows & Linux (.deb)",
  },
  contact: {
    title: "Kích hoạt bản quyền & Hỗ trợ cài đặt",
    subtitle: "Cả hai ứng dụng đều dùng chung hệ thống License Key thương mại. Liên hệ để nhận key hoặc hỗ trợ kỹ thuật.",
    zalo: { label: "Zalo hỗ trợ & Mua Key", value: "Đang cập nhật link Zalo QR / nhóm hỗ trợ", url: "" },
    telegram: { label: "Telegram", value: "", url: "" },
    facebook: { label: "Facebook", value: "", url: "" },
  },
  apps: [
    {
      id: "kenCanvas",
      name: "Ken Canvas",
      badge: "Studio Canvas AI",
      accent: "cyan",
      logo: "./assets/kenCanvasLogo.svg",
      releaseTagPrefix: "kencanvas-v",
      version: "3.1.0",
      releaseDate: "2026-12-05",
      summary: "Nền tảng sáng tạo ảnh và video AI trên canvas vô hạn: kịch bản phân cảnh, previs 3D, Muse AI và lồng tiếng AI local.",
      highlights: [
        "Canvas vô hạn nối dây kịch bản, nhân vật, bối cảnh và clip",
        "Previs mô hình trắng 3D, dựng cảnh và góc máy nhanh",
        "Đăng nhập Muse AI bằng OTP ngay trong ứng dụng",
        "Lồng tiếng AI tiếng Việt 48 kHz + nhân bản giọng đọc từ mẫu 3–8 giây",
      ],
      requirements: "Windows 10/11 (64-bit) hoặc Ubuntu/Debian 22.04+ (x64) · FFmpeg",
      licenseNote: "Nhập License Key v2 (KC-XXXXX-XXXXX-XXXXX-XXXXX-XXXXX-XXXX) trong Cài đặt → Bản quyền.",
      downloads: {
        windows: { label: "Tải cho Windows", arch: "Windows 64-bit (.exe)", fileName: "kencanvas-3.1.0-Setup.exe", size: "93.0 MB", url: "https://github.com/ruanhou23/studioshop/releases/download/kencanvas-v3.1.0/kencanvas-3.1.0-Setup.exe" },
        linux: { label: "Tải cho Linux Ubuntu 24.04 (.deb)", arch: "Ubuntu 24.04 / Debian x64 (.deb)", fileName: "kencanvas-3.1.0-linux-x64.deb", size: "130.2 MB", url: "https://github.com/ruanhou23/studioshop/releases/download/kencanvas-v3.1.0/kencanvas-3.1.0-linux-x64.deb" },
        linuxUbuntu22: { label: "Tải cho Linux Ubuntu 22.04 (.deb)", arch: "Ubuntu 22.04 tương thích (.deb)", fileName: "kencanvas-3.1.0-linux-x64-ubuntu22.deb", size: "128.9 MB", optional: true, url: "https://github.com/ruanhou23/studioshop/releases/download/kencanvas-v3.1.0/kencanvas-3.1.0-linux-x64-ubuntu22.deb" },
      },
      installSteps: {
        windows: ["Tải file cài đặt {windowsFile} và chạy cài đặt.", "Mở Ken Canvas và nhập License Key."],
        linux: ["Tải file {linuxFile} về máy.", "Chạy lệnh cài đặt bên dưới trong Terminal:"],
      },
      linuxCommand: "sudo apt install ./{linuxFile}",
    },
    {
      id: "museBatch",
      name: "Muse AI Batch Studio",
      badge: "Sản xuất Video Hàng loạt",
      accent: "violet",
      logo: "./assets/museBatchLogo.svg",
      releaseTagPrefix: "musebatch-v",
      version: "1.0.8",
      releaseDate: "2026-12-05",
      summary: "Công cụ chạy local giúp sản xuất video AI hàng loạt từ ý tưởng, hỗ trợ 11 phong cách và pool 1–10 tài khoản Muse AI.",
      highlights: [
        "Director 3 bước: ý tưởng → kịch bản → render, lồng tiếng & phụ đề",
        "11 phong cách video dài tới 300 giây & chế độ quảng cáo 30s",
        "Pool 1–10 tài khoản Muse AI chạy song song kèm tự failover khi lỗi",
        "Tích hợp lồng tiếng AI tiếng Việt, ghép video & tự cập nhật trong app",
      ],
      requirements: "Windows 10/11 64-bit (đã kèm sẵn FFmpeg) hoặc Ubuntu/Debian 22.04+ (amd64)",
      licenseNote: "Nhập License Key v2 (MB-XXXXX-XXXXX-XXXXX-XXXXX-XXXXX-XXXX hoặc KC-...) tại mục Key & Phiên bản (/license).",
      downloads: {
        windows: { label: "Tải cho Windows", arch: "Windows 64-bit (.exe)", fileName: "MuseAIStudio-1.0.8-Setup.exe", size: "Đang cập nhật", url: "" },
        linux: { label: "Tải cho Linux (.deb)", arch: "Ubuntu / Debian 22.04+ amd64 (.deb)", fileName: "muse-ai-batch-1.0.8-linux-amd64.deb", size: "Đang cập nhật", url: "" },
      },
      installSteps: {
        windows: [
          "Tải file cài đặt {windowsFile} về máy và chạy cài đặt.",
          "Mở Muse AI Batch Studio từ Desktop / Start Menu (tự mở tại http://127.0.0.1:5000) để nhập License Key và đăng nhập Muse AI.",
        ],
        linux: [
          "Tải file {linuxFile} về máy.",
          "Mở Terminal tại thư mục chứa file và chạy lệnh cài đặt bên dưới:",
          "Mở Muse AI Batch Studio từ menu ứng dụng hoặc chạy lệnh muse-ai-batch.",
        ],
      },
      linuxCommand: "sudo apt install ./{linuxFile}",
    },
    {
      id: "asupnimeo",
      name: "Asupnimeo",
      badge: "Đọc Phụ Đề AI & Phiên Dịch",
      accent: "emerald",
      logo: "./assets/asupnimeoLogo.svg",
      releaseTagPrefix: "asupnimeo-v",
      version: "1.2.0",
      releaseDate: "2026-12-06",
      summary: "Đọc phụ đề cứng màn hình (Hardsub) & .srt/.ass thành giọng nói tiếng Việt thời gian thực trên Windows, Linux & Android — kèm Phiên dịch viên 2 chiều.",
      highlights: [
        "OCR 2 tầng DBNet + VieSVTR v7 (ONNX offline), tự nhận diện khung phụ đề 1 chạm",
        "7 giọng Piper tiếng Việt offline + 5 Preset Cloud Studio BYOK & dịch song ngữ",
        "Đọc trực tiếp file .srt/.ass 0% CPU OCR & Audio Ducking cố định theo app chọn",
        "Android v1.2: Phiên dịch viên 2 chiều, Đối mặt 180° & bắt âm thanh ứng dụng",
      ],
      requirements: "Windows 10/11 (x64), Linux X11 (x64) hoặc Android 8.0+ (API 26–35)",
      licenseNote: "Nhập License Key v2 (AS-XXXXX-XXXXX-XXXXX-XXXXX-XXXXX-XXXX hoặc KC-...) tại màn hình khởi động.",
      downloads: {
        windows: { label: "Tải cho Windows (Desktop v1.1.0)", arch: "Windows 64-bit (.exe)", fileName: "Asupnimeo.Desktop_1.1.0_x64-setup.exe", size: "3.4 MB", url: "" },
        linux: { label: "Tải cho Linux (.deb · Desktop v1.1.0)", arch: "Ubuntu / Debian x64 (.deb)", fileName: "Asupnimeo.Desktop_1.1.0_amd64.deb", size: "5.4 MB", url: "" },
        linuxAppImage: { label: "Tải Linux AppImage (Desktop v1.1.0)", arch: "Linux x64 (.AppImage)", fileName: "Asupnimeo.Desktop_1.1.0_amd64.AppImage", size: "80.0 MB", optional: true, url: "" },
        android: { label: "Tải cho Android (.apk · v1.2.0)", arch: "Android 8.0+ (APK ký số)", fileName: "Asupnimeo-1.2.0-android.apk", size: "Đang cập nhật bản ký số", url: "" },
      },
      installSteps: {
        windows: ["Tải file {windowsFile} và chạy cài đặt.", "Mở Asupnimeo Desktop và nhập License Key v2."],
        linux: ["Tải gói {linuxFile} về máy.", "Chạy lệnh cài đặt bên dưới trong Terminal:"],
        android: ["Tải file {androidFile} về điện thoại Android 8.0+.", "Cài APK, nhập License Key v2 và cấp quyền Overlay / Chụp màn hình."],
      },
      linuxCommand: "sudo apt install ./{linuxFile}",
    },
  ],
};

let toastTimer = null;
const installGuideState = {
  apps: [],
  activeAppId: "",
  activeOs: "windows",
  osListenersBound: false,
};

function detectUserOs() {
  const ua = (navigator.userAgent || "").toLowerCase();
  if (ua.includes("android")) return "android";
  if (ua.includes("win")) return "windows";
  if (ua.includes("linux")) return "linux";
  return "windows";
}

function isSafeUrl(rawUrl) {
  if (typeof rawUrl !== "string") return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed, window.location.href);
    return parsed.protocol === "https:" || parsed.protocol === "http:" || parsed.protocol === "mailto:";
  } catch {
    return false;
  }
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  const mb = bytes / (1024 * 1024);
  if (mb >= 1024) return `${(mb / 1024).toFixed(2)} GB`;
  return `${mb.toFixed(1)} MB`;
}

function compareSemver(a, b) {
  const pa = String(a || "0.0.0").split(".").map((n) => parseInt(n, 10) || 0);
  const pb = String(b || "0.0.0").split(".").map((n) => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i += 1) {
    const diff = (pa[i] || 0) - (pb[i] || 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

function matchAssetForPlatform(appId, platformKey, assetName) {
  const lower = String(assetName || "").toLowerCase();
  if (appId === "kenCanvas") {
    if (platformKey === "windows") return lower.endsWith(".exe");
    if (platformKey === "linuxUbuntu22") return lower.endsWith(".deb") && lower.includes("ubuntu22");
    if (platformKey === "linux") return lower.endsWith(".deb") && !lower.includes("ubuntu22");
  }
  if (appId === "museBatch") {
    if (platformKey === "windows") return lower.endsWith(".zip") || lower.endsWith(".exe");
    if (platformKey === "linux") return lower.endsWith(".deb");
  }
  if (appId === "asupnimeo") {
    if (platformKey === "windows") return lower.endsWith(".exe") || lower.endsWith(".msi");
    if (platformKey === "linux") return lower.endsWith(".deb");
    if (platformKey === "linuxAppImage") return lower.endsWith(".appimage");
    if (platformKey === "android") return lower.endsWith(".apk") && !lower.includes("unsigned");
  }
  return false;
}

function applyGitHubReleases(apps, releases) {
  if (!Array.isArray(releases) || releases.length === 0) return apps;
  const published = releases.filter((rel) => rel && !rel.draft && !rel.prerelease && typeof rel.tag_name === "string");

  return apps.map((app) => {
    const prefix = app.releaseTagPrefix;
    if (!prefix) return app;

    const matching = published
      .filter((rel) => rel.tag_name.toLowerCase().startsWith(prefix.toLowerCase()))
      .map((rel) => ({
        release: rel,
        version: rel.tag_name.slice(prefix.length).replace(/^v/i, ""),
      }))
      .sort((left, right) => {
        const cmp = compareSemver(right.version, left.version);
        if (cmp !== 0) return cmp;
        return String(right.release.published_at || "").localeCompare(String(left.release.published_at || ""));
      });

    if (matching.length === 0) return app;

    const latest = matching[0];
    const nextDownloads = {};
    const existingDownloads = app.downloads || {};

    for (const [key, item] of Object.entries(existingDownloads)) {
      let matchedAsset = null;
      for (const candidate of matching) {
        const assets = Array.isArray(candidate.release.assets) ? candidate.release.assets : [];
        if (app.id === "museBatch" && key === "windows") {
          matchedAsset =
            assets.find((asset) => String(asset.name || "").toLowerCase().endsWith(".exe")) ||
            assets.find((asset) => matchAssetForPlatform(app.id, key, asset.name));
        } else {
          matchedAsset = assets.find((asset) => matchAssetForPlatform(app.id, key, asset.name));
        }
        if (matchedAsset) break;
      }

      if (matchedAsset && isSafeUrl(matchedAsset.browser_download_url)) {
        const rawDigest = typeof matchedAsset.digest === "string" ? matchedAsset.digest.trim() : "";
        const sha256 = rawDigest.toLowerCase().startsWith("sha256:") ? rawDigest.slice(7) : rawDigest;
        nextDownloads[key] = {
          ...item,
          fileName: matchedAsset.name,
          size: formatBytes(matchedAsset.size) || item.size,
          sha256: sha256 || item.sha256 || "",
          url: matchedAsset.browser_download_url,
        };
      } else {
        nextDownloads[key] = item;
      }
    }

    const publishedDate = latest.release.published_at ? String(latest.release.published_at).slice(0, 10) : app.releaseDate;

    return {
      ...app,
      version: latest.version || app.version,
      releaseDate: publishedDate || app.releaseDate,
      downloads: nextDownloads,
    };
  });
}

function resolvePlaceholders(text, app) {
  const winFile = app.downloads?.windows?.fileName || "";
  const linuxFile =
    (isSafeUrl(app.downloads?.linux?.url) && app.downloads?.linux?.fileName) ||
    (isSafeUrl(app.downloads?.linuxUbuntu22?.url) && app.downloads?.linuxUbuntu22?.fileName) ||
    app.downloads?.linux?.fileName ||
    "";
  const androidFile = app.downloads?.android?.fileName || "";
  return String(text || "")
    .replaceAll("{windowsFile}", winFile)
    .replaceAll("{linuxFile}", linuxFile)
    .replaceAll("{androidFile}", androidFile)
    .replaceAll("{version}", app.version || "");
}

function showToast(message) {
  const box = document.getElementById("toastBox");
  if (!box) return;
  box.textContent = message;
  box.classList.add("toastVisible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    box.classList.remove("toastVisible");
  }, 3600);
}

function createDownloadControl(app, platformKey, item, isRecommended) {
  const ready = isSafeUrl(item.url);
  const accentClass =
    app.accent === "violet"
      ? "accentViolet"
      : app.accent === "emerald"
        ? "accentEmerald"
        : "accentCyan";
  const el = document.createElement(ready ? "a" : "button");
  el.className = [
    "downloadBtn",
    isRecommended ? `downloadBtnRecommended ${accentClass}` : "",
    ready ? "" : "downloadBtnPending",
  ]
    .filter(Boolean)
    .join(" ");

  if (ready) {
    el.href = item.url.trim();
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  } else {
    el.type = "button";
    el.addEventListener("click", () => {
      showToast(`Bản cài ${app.name} (${item.label || platformKey}) đang chờ bản build mới đẩy lên Releases.`);
    });
  }

  const mainCol = document.createElement("span");
  mainCol.className = "downloadBtnMain";

  const titleLine = document.createElement("span");
  titleLine.className = "downloadBtnTitle";
  titleLine.textContent = item.label || (platformKey === "windows" ? "Tải cho Windows" : "Tải cho Linux");

  if (isRecommended) {
    const rec = document.createElement("span");
    rec.className = "recTag";
    rec.textContent = "Khuyên dùng";
    titleLine.appendChild(rec);
  }

  const subLine = document.createElement("span");
  subLine.className = "downloadBtnSub";
  const subParts = [item.fileName, item.size].filter(Boolean);
  subLine.textContent = subParts.join(" · ");

  mainCol.append(titleLine, subLine);

  const statusTag = document.createElement("span");
  statusTag.className = "downloadBtnStatus";
  statusTag.textContent = ready ? "Tải xuống ↓" : "Sắp cập nhật";

  el.append(mainCol, statusTag);

  const sha256 = typeof item.sha256 === "string" ? item.sha256.trim() : "";
  if (!ready || !sha256) return el;

  const wrapper = document.createElement("div");
  wrapper.className = "downloadItem";
  wrapper.appendChild(el);

  const checksumRow = document.createElement("div");
  checksumRow.className = "checksumRow";
  const checksumCode = document.createElement("code");
  checksumCode.className = "checksumValue";
  checksumCode.title = `SHA-256: ${sha256}`;
  checksumCode.textContent = `SHA-256: ${sha256.slice(0, 14)}…${sha256.slice(-10)}`;

  const copyHashBtn = document.createElement("button");
  copyHashBtn.type = "button";
  copyHashBtn.className = "checksumCopyBtn";
  copyHashBtn.textContent = "Copy SHA-256";
  copyHashBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(sha256);
      showToast(`Đã sao chép SHA-256 của ${item.fileName || app.name}.`);
    } catch {
      showToast("Không sao chép tự động được SHA-256.");
    }
  });

  checksumRow.append(checksumCode, copyHashBtn);
  wrapper.appendChild(checksumRow);
  return wrapper;
}

function renderApps(apps, userOs) {
  const grid = document.getElementById("appsGrid");
  if (!grid) return;
  grid.textContent = "";

  for (const app of apps) {
    const card = document.createElement("article");
    const cardAccent =
      app.accent === "violet"
        ? "appCardViolet"
        : app.accent === "emerald"
          ? "appCardEmerald"
          : "appCardCyan";
    card.className = `appCard ${cardAccent}`;

    const header = document.createElement("div");
    header.className = "appCardHeader";

    const identity = document.createElement("div");
    identity.className = "appIdentity";

    const logo = document.createElement("img");
    logo.className = "appLogo";
    logo.src = app.logo || "./assets/kenCanvasLogo.svg";
    logo.alt = app.name;

    const titleWrap = document.createElement("div");
    const badge = document.createElement("span");
    badge.className = "appBadge";
    badge.textContent = app.badge || "Desktop App";
    const heading = document.createElement("h3");
    heading.className = "appName";
    heading.textContent = app.name;
    titleWrap.append(badge, heading);
    identity.append(logo, titleWrap);

    const versionMeta = document.createElement("div");
    versionMeta.className = "versionMeta";
    const versionTag = document.createElement("span");
    versionTag.className = "versionTag";
    versionTag.textContent = `v${app.version}`;
    versionMeta.appendChild(versionTag);
    if (app.releaseDate) {
      const dateEl = document.createElement("span");
      dateEl.className = "releaseDate";
      dateEl.textContent = app.releaseDate;
      versionMeta.appendChild(dateEl);
    }

    header.append(identity, versionMeta);

    const summary = document.createElement("p");
    summary.className = "appSummary";
    summary.textContent = app.summary || "";

    const list = document.createElement("ul");
    list.className = "featureList";
    for (const point of app.highlights || []) {
      const li = document.createElement("li");
      li.textContent = point;
      list.appendChild(li);
    }

    const downloadBlock = document.createElement("div");
    downloadBlock.className = "downloadBlock";
    const platforms = ["windows", "linux", "linuxUbuntu22", "linuxAppImage", "android"];
    const hasUbuntu24Ready = isSafeUrl(app.downloads?.linux?.url);
    for (const key of platforms) {
      const item = app.downloads?.[key];
      if (!item) continue;
      if (item.optional && !isSafeUrl(item.url)) continue;
      const isRec =
        (userOs === "windows" && key === "windows") ||
        (userOs === "android" && key === "android") ||
        (userOs === "linux" && ((key === "linux" && hasUbuntu24Ready) || (key === "linuxUbuntu22" && !hasUbuntu24Ready) || (key === "linux" && !isSafeUrl(app.downloads?.linuxUbuntu22?.url))));
      downloadBlock.appendChild(createDownloadControl(app, key, item, isRec));
    }

    const footNote = document.createElement("div");
    footNote.className = "appFootNote";
    if (app.requirements) {
      const req = document.createElement("span");
      req.textContent = `Yêu cầu: ${app.requirements}`;
      footNote.appendChild(req);
    }
    if (app.licenseNote) {
      const lic = document.createElement("span");
      lic.textContent = app.licenseNote;
      footNote.appendChild(lic);
    }

    card.append(header, summary, list, downloadBlock, footNote);
    grid.appendChild(card);
  }
}

function renderInstallGuidePanel() {
  const appTabs = document.getElementById("installAppTabs");
  const osTabs = document.getElementById("installOsTabs");
  const body = document.getElementById("installBody");
  const apps = installGuideState.apps;
  if (!appTabs || !osTabs || !body || apps.length === 0) return;

  const app = apps.find((item) => item.id === installGuideState.activeAppId) || apps[0];
  installGuideState.activeAppId = app.id;

  const availableOs = Object.keys(app.installSteps || {}).filter((k) => Array.isArray(app.installSteps[k]) && app.installSteps[k].length > 0);
  if (availableOs.length > 0 && !availableOs.includes(installGuideState.activeOs)) {
    installGuideState.activeOs = availableOs[0];
  }

  for (const btn of appTabs.querySelectorAll("button")) {
    btn.setAttribute("aria-selected", btn.dataset.appId === app.id ? "true" : "false");
  }
  for (const btn of osTabs.querySelectorAll("button")) {
    const osKey = btn.dataset.os || "";
    const supported = availableOs.includes(osKey);
    btn.hidden = !supported;
    btn.setAttribute("aria-selected", supported && osKey === installGuideState.activeOs ? "true" : "false");
  }

  body.textContent = "";
  const steps = app.installSteps?.[installGuideState.activeOs] || [];
  const ol = document.createElement("ol");
  ol.className = "installSteps";
  for (const stepText of steps) {
    const li = document.createElement("li");
    li.textContent = resolvePlaceholders(stepText, app);
    ol.appendChild(li);
  }
  body.appendChild(ol);

  if (installGuideState.activeOs === "linux" && app.linuxCommand) {
    const resolvedCmd = resolvePlaceholders(app.linuxCommand, app);
    const cmdBox = document.createElement("div");
    cmdBox.className = "commandBox";
    const code = document.createElement("code");
    code.textContent = resolvedCmd;
    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "copyBtn";
    copyBtn.textContent = "Sao chép";
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(resolvedCmd);
        showToast("Đã sao chép lệnh cài đặt Linux.");
      } catch {
        showToast("Không sao chép tự động được, vui lòng bôi đen lệnh để copy.");
      }
    });
    cmdBox.append(code, copyBtn);
    body.appendChild(cmdBox);
  }
}

function setupInstallGuide(apps, initialOs) {
  const appTabs = document.getElementById("installAppTabs");
  const osTabs = document.getElementById("installOsTabs");
  const body = document.getElementById("installBody");
  if (!appTabs || !osTabs || !body || apps.length === 0) return;

  installGuideState.apps = apps;
  if (!apps.some((item) => item.id === installGuideState.activeAppId)) {
    installGuideState.activeAppId = apps[0].id;
  }
  if (!installGuideState.osListenersBound) {
    installGuideState.activeOs = initialOs || "windows";
    for (const btn of osTabs.querySelectorAll("button")) {
      btn.addEventListener("click", () => {
        installGuideState.activeOs = btn.dataset.os || "windows";
        renderInstallGuidePanel();
      });
    }
    installGuideState.osListenersBound = true;
  }

  appTabs.textContent = "";
  for (const app of apps) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tabBtn";
    btn.role = "tab";
    btn.dataset.appId = app.id;
    btn.textContent = app.name;
    btn.addEventListener("click", () => {
      installGuideState.activeAppId = app.id;
      renderInstallGuidePanel();
    });
    appTabs.appendChild(btn);
  }

  renderInstallGuidePanel();
}

function renderContact(contact) {
  const title = document.getElementById("contactTitle");
  const subtitle = document.getElementById("contactSubtitle");
  const grid = document.getElementById("contactGrid");
  if (!grid || !contact) return;

  if (title && contact.title) title.textContent = contact.title;
  if (subtitle && contact.subtitle) subtitle.textContent = contact.subtitle;

  grid.textContent = "";
  const channelKeys = ["zalo", "telegram", "facebook", "email"];
  for (const key of channelKeys) {
    const item = contact[key];
    if (!item || (!item.value && !item.url)) continue;

    const hasLink = isSafeUrl(item.url);
    const card = document.createElement(hasLink ? "a" : "div");
    card.className = "contactItem";
    if (hasLink) {
      card.href = item.url.trim();
      card.target = "_blank";
      card.rel = "noopener noreferrer";
    }

    const left = document.createElement("div");
    const label = document.createElement("span");
    label.className = "contactLabel";
    label.textContent = item.label || key;
    const value = document.createElement("span");
    value.className = "contactValue";
    value.textContent = item.value || item.url;
    left.append(label, value);

    const arrow = document.createElement("span");
    arrow.className = "contactArrow";
    arrow.textContent = hasLink ? "↗" : "·";

    card.append(left, arrow);
    grid.appendChild(card);
  }
}

async function loadConfig() {
  try {
    const response = await fetch("./downloads.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch {
    return fallbackConfig;
  }
}

async function fetchGitHubReleases(repo) {
  if (!repo || !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo)) return [];
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=30`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

async function bootstrap() {
  const config = await loadConfig();
  const userOs = detectUserOs();

  const brandName = document.getElementById("brandName");
  const brandTagline = document.getElementById("brandTagline");
  const announcementBadge = document.getElementById("announcementBadge");
  const osDetectBar = document.getElementById("osDetectBar");
  const footerCopy = document.getElementById("footerCopy");

  if (brandName && config.brand?.name) brandName.textContent = config.brand.name;
  if (brandTagline && config.brand?.tagline) brandTagline.textContent = config.brand.tagline;
  if (announcementBadge && config.brand?.announcement) {
    const span = announcementBadge.querySelector("span:last-child");
    if (span) span.textContent = config.brand.announcement;
  }
  if (footerCopy && config.brand?.name) {
    footerCopy.textContent = `© ${new Date().getFullYear()} ${config.brand.name} · Ken Canvas, Muse AI Batch Studio & Asupnimeo`;
  }
  if (osDetectBar) {
    const pill = document.createElement("span");
    pill.className = "osDetectPill";
    const osLabel = userOs === "android" ? "Android (.apk)" : userOs === "linux" ? "Linux (.deb)" : "Windows 64-bit";
    pill.textContent = `Hệ điều hành phát hiện: ${osLabel} — đã đánh dấu nút tải phù hợp`;
    osDetectBar.appendChild(pill);
  }

  const baseApps = Array.isArray(config.apps) && config.apps.length > 0 ? config.apps : fallbackConfig.apps;
  const repo = config.releaseSource?.githubRepo || fallbackConfig.releaseSource.githubRepo;

  // Render nhanh từ cấu hình trước, rồi tự đồng bộ bản phát hành mới nhất từ GitHub Releases.
  renderApps(baseApps, userOs);
  setupInstallGuide(baseApps, userOs);
  renderContact(config.contact || fallbackConfig.contact);

  const releases = await fetchGitHubReleases(repo);
  if (releases.length > 0) {
    const syncedApps = applyGitHubReleases(baseApps, releases);
    renderApps(syncedApps, userOs);
    setupInstallGuide(syncedApps, userOs);
  }
}

bootstrap();
