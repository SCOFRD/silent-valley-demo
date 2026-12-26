/* ==========================================================================
   Silent Valley: Echo 417 — Site Config & Bilingual Script
   ========================================================================== */

/**
 * 只需修改这里！上传完 GitHub Release 后，把你的用户名、仓库名和版本填进去即可：
 * Only edit this block after creating your GitHub Release!
 */
const SITE_CONFIG = {
  // 例如: "your-github-username"
  githubUser: "SCOFRD",
  // 例如: "silent-valley-demo"
  githubRepo: "silent-valley-demo",
  // 例如: "v0.1.0"
  releaseTag: "v0.1.0",
  // 上传到 GitHub Release 的压缩包文件名
  archiveFileName: "SilentValley-Echo417-Windows-Demo.zip",
  // 展示在页面上的版本与体积
  displayVersion: "v0.1 Crash Site",
  displaySize: "1.79 GB ZIP"
};

const I18N = {
  en: {
    brand: "SILENT VALLEY",
    navStory: "The Wreck",
    navGallery: "Gallery",
    navFeatures: "Survival",
    navControls: "Controls",
    navDownload: "Download",

    heroBadge: "PLAYABLE PROTOTYPE · UNREAL ENGINE 5 · WINDOWS 64-BIT",
    titleMain: "SILENT VALLEY",
    titleSub: "ECHO 417",
    heroLead:
      "A research helicopter lies charred in a silent mountain valley. With no memory of how you survived the crash, gather timber, keep the campfire alive through freezing rain, and piece together who left you behind.",
    ctaDownload: "Download Windows Demo",
    ctaExplore: "Explore the Valley",

    metaBuildLabel: "BUILD",
    metaSizeLabel: "ARCHIVE",
    metaPlatformLabel: "PLATFORM",
    metaLangLabel: "IN-GAME UI",
    metaLangVal: "Simplified Chinese",

    storyEyebrow: "01 // CRASH SITE LOG",
    storyTitle: "Helicopter N-417FR",
    storyP1:
      "Civilian research livery, fuselage blackened by impact, tail boom sheared clean off. Inside the cockpit, there are only signs of a single occupant—yourself.",
    storyP2:
      "The flight control module's indicator LED is still blinking. With a wrench from the thrown blue toolbox, it can still be salvaged. Wedged beside the instrument panel sits a dust-covered folded page torn from a field notebook:",

    vitalHp: "HEALTH",
    vitalFood: "HUNGER",
    vitalWater: "THIRST",
    vitalHeat: "WARMTH",

    noteQuote:
      "\"Chen Yu, if the seventh day arrives and you've lost your memory again, go back to the northeast tent and read Experiment Log #32. Don't forget why we stayed here.\"",
    noteAfter: "...Chen Yu? Is that my name?",

    galleryEyebrow: "02 // FIELD VISUALS",
    galleryTitle: "Inside the Valley",
    galleryDesc:
      "Rendered in real time on Unreal Engine 5. Click any screenshot to inspect full size.",
    shotPlaceholder: "Add assets/shot-1.jpg",
    shotPlaceholder2: "Add assets/shot-2.jpg",
    shotPlaceholder3: "Add assets/shot-3.jpg",
    shotPlaceholder4: "Add assets/shot-4.jpg",
    shot1Title: "The N-417FR Wreckage",
    shot1Sub:
      "Salvage tools, inspect the flight control module, and uncover the cockpit note.",
    shot2Title: "Hearth Against the Cold",
    shot2Sub:
      "Feed the campfire with dry sticks, roast rabbit or mushrooms, boil water, and rest until dawn.",
    shot3Title: "Living Weather & Valley Lake",
    shot3Sub:
      "Shifting skies, dynamic wind, and rainstorms that douse open fires—or fill your steel cup and wooden bucket.",
    shot4Title: "Tactile Field Crafting",
    shot4Sub:
      "Lash stone axes, twist grass fiber into rope, set rabbit snares, and sew warm pelt vests.",

    featEyebrow: "03 // CORE MECHANICS",
    featTitle: "Survive the Quiet",
    f1Title: "Unforgiving Mountain Vitals",
    f1Desc:
      "Balance health, hunger, thirst, stamina, and body warmth. Raw mushrooms or uncooked rabbit meat bring stomach illness; freezing rain drains warmth fast unless you find shelter or layer up.",
    f2Title: "Hands-On Wilderness Crafting",
    f2Desc:
      "Fell pines for logs and flammable resin, craft 7-minute resin torches, weave grass cloaks and rabbit-pelt vests, set baited snares, and seal wooden buckets to catch clean rainwater.",
    f3Title: "Dynamic Day, Night & Storms",
    f3Desc:
      "Watch temperatures fall as dusk settles over the valley. Rain can extinguish an exposed campfire mid-cook, forcing you to plan fuel, food, and shelter before night closes in.",
    f4Title: "A Forgotten 7-Day Cycle",
    f4Desc:
      "Explore the N-417FR crash site vertical slice, salvage intact avionics, follow directional compass leads, and uncover what happened before you woke up in the wreckage.",

    ctrlEyebrow: "04 // CONTROLS",
    ctrlTitle: "Key Bindings",
    kMove: "Move",
    kJump: "Jump",
    kSprint: "Sprint",
    kSneak: "Sneak",
    kInteract: "Interact / Hold to Gather",
    kInv: "Inventory & Crafting",
    kNote: "Read Recovered Note",
    kAxe: "Equip & Swing Stone Axe",
    kTorch: "Light / Extinguish Torch",
    kPause: "Pause, Graphics Presets & Save",

    specEyebrow: "05 // REQUIREMENTS",
    specTitle: "System Specs",
    sOsLabel: "Operating System",
    sGpuLabel: "Graphics",
    sGpuVal:
      "DirectX 12 dedicated GPU — Estimated min RTX 2060 / RX 6600 (Verified on RTX 4070)",
    sStorageLabel: "Storage",
    sStorageVal:
      "~2.2 GB extracted disk space (No Unreal Engine installation required)",
    sPerfLabel: "Performance Tip",
    sPerfVal:
      "Press Esc in-game to switch between Performance, Balanced, and Ultra presets or adjust mouse sensitivity.",
    sLangLabel: "Current Build Language",
    sLangVal:
      "In-game UI & notes are currently in Simplified Chinese. English localization is planned.",

    dlEyebrow: "06 // FREE PLAYABLE DEMO",
    dlTitle: "Download & Play",
    dlDesc:
      "Hosted on GitHub Releases for fast, direct global downloads—no account, no launcher, and no speed limits.",
    dlBtn: "Download ZIP (Windows 64-bit)",
    dlAllReleases: "View Release Notes on GitHub",
    dlHowTitle: "How to Run",
    dlStep1: "Download the compressed archive from the button on the left.",
    dlStep2:
      "Extract it to a short folder path without special characters (for example, C:\\Games\\SilentValley).",
    dlStep3:
      "Double-click SilentValley.exe to launch. Auto-save runs every minute, and you can manually save anytime via Esc.",
    dlUnconfigured:
      "Developer note: Set githubUser & githubRepo in app.js after publishing your GitHub Release to activate the direct download link.",

    footerTitle: "Silent Valley: Echo 417",
    footerSub: "Independent Unreal Engine 5 playable vertical slice.",
    creditsTitle: "Asset Attribution",
    creditsHeli:
      'Helicopter wreckage adapted from <a href="https://www.fab.com/listings/bb4a6e03-bcf2-45d7-9beb-286d0a447a54" target="_blank" rel="noopener noreferrer">"Helicopter NYPD crash - Project Our Heritage"</a> by Aidin Salsabili, licensed under CC BY (modifications: livery, shape, separated parts).',
    creditsMega:
      "Foliage, rocks, and ground surfaces: Quixel Megascans / Megaplants (Fab)."
  },

  zh: {
    brand: "静默山谷",
    navStory: "坠机点",
    navGallery: "实机画面",
    navFeatures: "核心玩法",
    navControls: "操作与配置",
    navDownload: "下载试玩",

    heroBadge: "可玩原型 · UNREAL ENGINE 5 · WINDOWS 64位",
    titleMain: "静默山谷",
    titleSub: "417 号回声",
    heroLead:
      "一架民用科研涂装直升机焦黑地坠毁在寂静山谷中。醒来后你失去了记忆——收集柴火、在寒雨中守住营火、在荒野里求生，并拼凑出留在这里的真相。",
    ctaDownload: "下载 Windows 试玩版",
    ctaExplore: "查看实机画面",

    metaBuildLabel: "当前版本",
    metaSizeLabel: "压缩包体积",
    metaPlatformLabel: "运行平台",
    metaLangLabel: "游戏内语言",
    metaLangVal: "简体中文",

    storyEyebrow: "01 // 坠机现场记录",
    storyTitle: "N-417FR 号直升机",
    storyP1:
      "民用科研涂装直升机 N-417FR，机身焦黑，尾梁彻底折断。驾驶舱里只有你一个人的痕迹。",
    storyP2:
      "飞控模块的指示灯还亮着，没有摔坏，找到甩在一旁的蓝色工具箱就能用扳手拆下。仪表台边塞着一张沾满灰尘的折叠纸条，字迹急促：",

    vitalHp: "生命",
    vitalFood: "饱食",
    vitalWater: "水分",
    vitalHeat: "体温",

    noteQuote:
      "“陈屿，如果第七天到了你又记不起事，记得回东北边的帐篷看第 32 号实验日志。别忘了我们为什么留在这里。”",
    noteAfter: "……陈屿？那是我的名字？",

    galleryEyebrow: "02 // 山谷实景",
    galleryTitle: "实机画面预览",
    galleryDesc: "Unreal Engine 5 实时渲染。点击任意截图可查看大图。",
    shotPlaceholder: "放入 assets/shot-1.jpg 即可替换",
    shotPlaceholder2: "放入 assets/shot-2.jpg 即可替换",
    shotPlaceholder3: "放入 assets/shot-3.jpg 即可替换",
    shotPlaceholder4: "放入 assets/shot-4.jpg 即可替换",
    shot1Title: "N-417FR 坠机残骸",
    shot1Sub: "搜寻工具箱、拆下完好的飞控模块，并发现驾驶舱内的神秘纸条。",
    shot2Title: "寒夜里的营火",
    shot2Sub: "添柴续火、烤制兔肉与蘑菇、烧开水煮野菜汤，在温暖中休息至天亮。",
    shot3Title: "动态昼夜与山谷风雨",
    shot3Sub: "实时变化的天气与气温；雨水可能浇灭露天的营火，也能用钢杯和木桶接取干净饮水。",
    shot4Title: "野外采集与手工制作",
    shot4Sub: "绑制石斧砍树取松脂、搓绳设套索捕兔、缝制草编斗篷与兔皮坎肩御寒。",

    featEyebrow: "03 // 核心机制",
    featTitle: "在寂静中求生",
    f1Title: "严酷的荒野体征管理",
    f1Desc:
      "兼顾生命、饱食、水分、体力与体感温度。生吃蘑菇或兔肉会引发腹痛，淋雨和寒夜会让体温迅速下降，必须及时升火与穿衣保暖。",
    f2Title: "扎实的野外采集与制作",
    f2Desc:
      "砍伐松树获取原木与松脂，制作能燃烧 7 分钟的火把、草编斗篷、兔皮坎肩、兔子套索，以及用松脂封缝的接水木桶。",
    f3Title: "动态天气与昼夜轮替",
    f3Desc:
      "黄昏降临后气温骤降，突如其来的暴雨会浇灭露天营火。你需要提前规划柴火、食物与落脚点。",
    f4Title: "第七天的悬疑线索",
    f4Desc:
      "探索坠机点可玩样板，跟随方位指引搜寻关键零件与线索，揭开第 32 号实验日志背后的秘密。",

    ctrlEyebrow: "04 // 操作说明",
    ctrlTitle: "常用按键",
    kMove: "移动",
    kJump: "跳跃",
    kSprint: "奔跑",
    kSneak: "潜行",
    kInteract: "互动 / 长按采集",
    kInv: "背包与制作",
    kNote: "阅读纸条",
    kAxe: "拿出石斧并左键挥动",
    kTorch: "点燃 / 熄灭火把",
    kPause: "暂停菜单、画质设置与手动保存",

    specEyebrow: "05 // 配置要求",
    specTitle: "运行环境",
    sOsLabel: "操作系统",
    sGpuLabel: "显卡要求",
    sGpuVal: "支持 DirectX 12 的独立显卡 — 预计最低 RTX 2060 / RX 6600（已在 RTX 4070 上实测运行）",
    sStorageLabel: "硬盘空间",
    sStorageVal: "解压后约 2.2 GB（开箱即玩，无需安装虚幻引擎）",
    sPerfLabel: "画质调节",
    sPerfVal: "觉得卡顿可在游戏内按 Esc，随时切换“流畅 / 均衡 / 极致”画质或调节鼠标灵敏度。",
    sLangLabel: "当前版本语言",
    sLangVal: "当前试玩版游戏内文本为简体中文，后续计划支持英文。",

    dlEyebrow: "06 // 免费试玩版",
    dlTitle: "下载与运行",
    dlDesc:
      "安装包托管在 GitHub Releases，海外全球 CDN 高速直连下载，无需登录账号，无网盘限速。",
    dlBtn: "下载压缩包（Windows 64位）",
    dlAllReleases: "前往 GitHub Releases 页面",
    dlHowTitle: "三步开玩",
    dlStep1: "点击左侧按钮直接下载游戏压缩包。",
    dlStep2:
      "解压到路径短、不含中文和空格的目录（例如 C:\\Games\\SilentValley）。",
    dlStep3:
      "双击目录里的 SilentValley.exe 即可开始游玩。游戏每分钟自动保存，也可按 Esc 手动保存。",
    dlUnconfigured:
      "开发者提示：发布 GitHub Release 后，请在 app.js 顶部的 SITE_CONFIG 中填入你的 githubUser 和 githubRepo 以启用直链下载。",

    footerTitle: "静默山谷：417 号回声",
    footerSub: "独立制作的 Unreal Engine 5 坠机点可玩样板。",
    creditsTitle: "素材与署名",
    creditsHeli:
      '直升机残骸改自 <a href="https://www.fab.com/listings/bb4a6e03-bcf2-45d7-9beb-286d0a447a54" target="_blank" rel="noopener noreferrer">“Helicopter NYPD crash - Project Our Heritage”</a>，作者 Aidin Salsabili，许可 CC BY（改动：涂装、形状、拆分零件）。',
    creditsMega: "树木、岩石与地面素材：Quixel Megascans / Megaplants（Fab）。"
  }
};

let currentLang = "en";

function isConfigured() {
  return (
    SITE_CONFIG.githubUser &&
    SITE_CONFIG.githubUser !== "YOUR_GITHUB_USERNAME" &&
    SITE_CONFIG.githubRepo
  );
}

function getDownloadUrl() {
  return `https://github.com/${SITE_CONFIG.githubUser}/${SITE_CONFIG.githubRepo}/releases/download/${SITE_CONFIG.releaseTag}/${SITE_CONFIG.archiveFileName}`;
}

function getReleasesUrl() {
  return `https://github.com/${SITE_CONFIG.githubUser}/${SITE_CONFIG.githubRepo}/releases`;
}

function applyLanguage(lang) {
  currentLang = lang === "zh" ? "zh" : "en";
  localStorage.setItem("sv_lang", currentLang);
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";

  const dict = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!dict[key]) return;
    if (key === "creditsHeli") {
      el.innerHTML = dict[key];
    } else {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll(".lang-pill").forEach((pill) => {
    pill.classList.toggle("active", pill.getAttribute("data-lang") === currentLang);
  });

  const notice = document.getElementById("download-notice");
  if (notice && !isConfigured()) {
    notice.hidden = false;
    notice.textContent = dict.dlUnconfigured;
  }
}

function initDownloadLinks() {
  document.getElementById("meta-version").textContent = SITE_CONFIG.displayVersion;
  document.getElementById("meta-size").textContent = SITE_CONFIG.displaySize;

  const dlLink = document.getElementById("primary-download-link");
  const relLink = document.getElementById("releases-page-link");
  const notice = document.getElementById("download-notice");

  if (isConfigured()) {
    dlLink.href = getDownloadUrl();
    relLink.href = getReleasesUrl();
    notice.hidden = true;
  } else {
    dlLink.href = "#download";
    dlLink.removeAttribute("target");
    relLink.href = "#download";
    relLink.removeAttribute("target");
    dlLink.addEventListener("click", (e) => {
      e.preventDefault();
      notice.hidden = false;
      notice.textContent = I18N[currentLang].dlUnconfigured;
    });
    relLink.addEventListener("click", (e) => {
      e.preventDefault();
      notice.hidden = false;
      notice.textContent = I18N[currentLang].dlUnconfigured;
    });
  }
}

function tryImageExtensions(imgEl, basePath, onLoaded, onAllFailed) {
  const exts = [".jpg", ".png", ".webp"];
  let idx = 0;

  const tryNext = () => {
    if (idx >= exts.length) {
      onAllFailed();
      return;
    }
    const candidate = basePath + exts[idx++];
    const probe = new Image();
    probe.onload = () => {
      imgEl.src = candidate;
      onLoaded(candidate);
    };
    probe.onerror = tryNext;
    probe.src = candidate;
  };

  tryNext();
}

function initMediaFallbacks() {
  // Hero background image (auto-activates if assets/hero.{jpg,png,webp} exists)
  const heroImg = document.getElementById("hero-img");
  if (heroImg) {
    tryImageExtensions(
      heroImg,
      "assets/hero",
      () => heroImg.classList.add("is-loaded"),
      () => {
        heroImg.style.display = "none";
      }
    );
  }

  // Gallery cards (auto-activate when assets/shot-N.{jpg,png,webp} exists)
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  document.querySelectorAll(".shot-card").forEach((card) => {
    const img = card.querySelector("img");
    const shotNum = card.getAttribute("data-shot");
    if (!img || !shotNum) return;

    tryImageExtensions(
      img,
      `assets/shot-${shotNum}`,
      () => card.classList.add("has-image"),
      () => {
        img.style.display = "none";
      }
    );

    const openPreview = () => {
      if (!card.classList.contains("has-image")) return;
      const title = card.querySelector("strong")?.textContent || "";
      const sub = card.querySelector("figcaption span")?.textContent || "";
      lightboxImg.src = img.src;
      lightboxImg.alt = title;
      lightboxCaption.textContent = sub ? `${title} — ${sub}` : title;
      lightbox.hidden = false;
    };

    card.addEventListener("click", openPreview);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openPreview();
      }
    });
  });

  const closeLightbox = () => {
    lightbox.hidden = true;
    lightboxImg.src = "";
  };

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
}

function initEmbers() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = document.getElementById("ember-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let w = 0;
  let h = 0;
  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  const count = Math.min(34, Math.max(16, Math.floor(window.innerWidth / 48)));
  const embers = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.6 + 0.6,
    vy: -(Math.random() * 0.35 + 0.14),
    vx: (Math.random() - 0.5) * 0.25,
    alpha: Math.random() * 0.55 + 0.15,
    phase: Math.random() * Math.PI * 2
  }));

  let rafId = null;
  const tick = (t) => {
    ctx.clearRect(0, 0, w, h);
    for (const p of embers) {
      p.y += p.vy;
      p.x += p.vx + Math.sin(t * 0.0008 + p.phase) * 0.18;
      if (p.y < -10) {
        p.y = h + 10;
        p.x = Math.random() * w;
      }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;

      const flicker = 0.7 + 0.3 * Math.sin(t * 0.003 + p.phase);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(242, 134, 39, ${p.alpha * flicker})`;
      ctx.fill();
    }
    rafId = requestAnimationFrame(tick);
  };

  rafId = requestAnimationFrame(tick);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      rafId = requestAnimationFrame(tick);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initDownloadLinks();
  initMediaFallbacks();
  initEmbers();

  const saved = localStorage.getItem("sv_lang");
  applyLanguage(saved || "en");

  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "zh" : "en");
  });
});
