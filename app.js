/* ==========================================================================
   Silent Valley: Echo 417 — Steam-Style Store Page Script
   ========================================================================== */

const SITE_CONFIG = {
  githubUser: "SCOFRD",
  githubRepo: "silent-valley-demo",
  releaseTag: "v0.5.0",
  launcherFileName: "Launcher.exe",
  archiveFileName: "SilentValley-Echo417-Windows-Demo.zip",
  cloudflareR2BaseUrl: "https://pub-1b050fc138eb4d65818fbff5a9fa199d.r2.dev",
  displayVersion: "v0.5.0 (Crash Site)",
  displaySize: "140 KB Launcher / 1.94 GB ZIP"
};

const SLIDES = [
  {
    id: 0,
    video: "assets/trailer.mp4?v=20270102",
    videoSmall: "assets/trailer-720.mp4?v=20270102", // phones and data-saver connections
    base: "assets/trailer",
    code: "GAMEPLAY TRAILER",
    titleEn: "Gameplay Trailer",
    titleZh: "实机试玩视频",
    svg: `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice"><rect width="800" height="450" fill="#0b1014"/></svg>`
  },
  {
    id: 1,
    base: "assets/shot-1",
    code: "SHOT 01 // N-417FR CRASH SITE",
    titleEn: "The N-417FR Helicopter Wreckage",
    titleZh: "N-417FR 坠机残骸现场",
    svg: `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1b2621"/><stop offset="55%" stop-color="#121814"/><stop offset="100%" stop-color="#090c0a"/></linearGradient><radialGradient id="s1e" cx="56%" cy="68%" r="40%"><stop offset="0%" stop-color="#df7418" stop-opacity="0.48"/><stop offset="100%" stop-color="#df7418" stop-opacity="0"/></radialGradient></defs><rect width="800" height="450" fill="url(#s1)"/><rect width="800" height="450" fill="url(#s1e)"/><path d="M0 300 L140 230 L280 280 L450 200 L640 265 L800 220 L800 450 L0 450 Z" fill="#0d120e"/><path d="M0 345 L200 310 L420 335 L620 295 L800 330 L800 450 L0 450 Z" fill="#080a08"/></svg>`
  },
  {
    id: 2,
    base: "assets/shot-2",
    code: "SHOT 02 // NIGHT CAMPFIRE",
    titleEn: "Campfire Warmth & Wilderness Cooking",
    titleZh: "寒夜营火取暖与野外烹饪",
    svg: `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0d131a"/><stop offset="100%" stop-color="#090a08"/></linearGradient><radialGradient id="s2e" cx="50%" cy="76%" r="48%"><stop offset="0%" stop-color="#ff8c24" stop-opacity="0.58"/><stop offset="50%" stop-color="#c05c12" stop-opacity="0.18"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient></defs><rect width="800" height="450" fill="url(#s2)"/><rect width="800" height="450" fill="url(#s2e)"/><path d="M0 360 Q400 330 800 365 L800 450 L0 450 Z" fill="#070806"/></svg>`
  },
  {
    id: 3,
    base: "assets/shot-3",
    code: "SHOT 03 // THUNDERSTORM",
    titleEn: "Lightning Over the Mountain Lake",
    titleZh: "雷暴中的山湖",
    svg: `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#17232c"/><stop offset="62%" stop-color="#10181d"/><stop offset="100%" stop-color="#090e11"/></linearGradient></defs><rect width="800" height="450" fill="url(#s3)"/><path d="M0 285 L210 235 L420 272 L620 220 L800 262 L800 450 L0 450 Z" fill="#0b1114"/><rect x="0" y="334" width="800" height="116" fill="#0e1920" opacity="0.88"/><g stroke="#9ab4c4" stroke-opacity="0.22" stroke-width="1.2"><line x1="120" y1="20" x2="96" y2="140"/><line x1="280" y1="45" x2="256" y2="175"/><line x1="470" y1="15" x2="446" y2="155"/><line x1="650" y1="35" x2="626" y2="180"/></g></svg>`
  },
  {
    id: 4,
    base: "assets/shot-4",
    code: "SHOT 04 // INVENTORY & CRAFTING",
    titleEn: "Tactile Field Pack & Survival Crafting",
    titleZh: "背包管理与荒野手工制作",
    svg: `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s4" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#191c15"/><stop offset="100%" stop-color="#0a0d09"/></linearGradient></defs><rect width="800" height="450" fill="url(#s4)"/><g fill="none" stroke="#cfc9b8" stroke-opacity="0.16"><rect x="130" y="95" width="230" height="260" rx="4"/><rect x="395" y="95" width="275" height="74" rx="4"/><rect x="395" y="188" width="275" height="74" rx="4"/><rect x="395" y="281" width="275" height="74" rx="4"/></g><rect x="152" y="118" width="54" height="54" rx="3" fill="#df7418" fill-opacity="0.3" stroke="#df7418" stroke-opacity="0.8"/></svg>`
  },
  {
    id: 5,
    base: "assets/shot-5",
    code: "SHOT 05 // EXPERIMENT LOG #32",
    titleEn: "Recovered Cockpit Note & Valley Exploration",
    titleZh: "驾驶舱神秘纸条与山谷探索",
    svg: `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s5" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#161b22"/><stop offset="100%" stop-color="#0b0f14"/></linearGradient></defs><rect width="800" height="450" fill="url(#s5)"/><g transform="translate(230 92) rotate(-2)"><rect width="340" height="250" rx="3" fill="#d8cfba"/><line x1="36" y1="0" x2="36" y2="250" stroke="#a83c34" stroke-opacity="0.35"/><g stroke="#384c66" stroke-opacity="0.2"><line x1="0" y1="54" x2="340" y2="54"/><line x1="0" y1="94" x2="340" y2="94"/><line x1="0" y1="134" x2="340" y2="134"/><line x1="0" y1="174" x2="340" y2="174"/><line x1="0" y1="214" x2="340" y2="214"/></g></g></svg>`
  },
  {
    id: 6,
    base: "assets/shot-6",
    code: "SHOT 06 // MORNING FOREST",
    titleEn: "First Light Through the Pines",
    titleZh: "林间晨光",
    svg: `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s6" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3a3222"/><stop offset="100%" stop-color="#0d0f0b"/></linearGradient></defs><rect width="800" height="450" fill="url(#s6)"/></svg>`
  },
  {
    id: 7,
    base: "assets/shot-7",
    code: "SHOT 07 // MOUNTAIN LAKE",
    titleEn: "Clear Skies Over the Mountain Lake",
    titleZh: "晴日山湖",
    svg: `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s7" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2b4a63"/><stop offset="100%" stop-color="#0c1a1c"/></linearGradient></defs><rect width="800" height="450" fill="url(#s7)"/></svg>`
  },
  {
    id: 8,
    base: "assets/shot-8",
    code: "SHOT 08 // STORM AT THE WRECK",
    titleEn: "Thunderstorm Over the Wreckage",
    titleZh: "雷暴夜的残骸",
    svg: `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s8" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#27323a"/><stop offset="100%" stop-color="#0b0f0d"/></linearGradient></defs><rect width="800" height="450" fill="url(#s8)"/></svg>`
  },
  {
    id: 9,
    base: "assets/shot-9",
    code: "SHOT 09 // FOREST STREAM",
    titleEn: "A Stream Running Through the Woods",
    titleZh: "林间小溪",
    svg: `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice"><rect width="800" height="450" fill="#0b1014"/></svg>`
  }
];

const I18N = {
  en: {
    storeBrand: "SILENT VALLEY // DEMO STORE",
    navStore: "STORE",
    navUpdates: "UPDATES",
    navAbout: "ABOUT",
    navSpecs: "SYSTEM SPECS",
    navRepo: "GITHUB",

    crumbAll: "All Games",
    crumbGenre: "Survival & Mystery",
    gameTitle: "Silent Valley: Echo 417",
    hubBtn: "Release Hub",

    capsuleMain: "SILENT VALLEY",
    capsuleSub: "ECHO 417",
    shortDesc:
      "A first-person wilderness survival and mystery vertical slice built in Unreal Engine 5. Wake beside the charred wreckage of helicopter N-417FR, keep your campfire alive through freezing rain, craft tools, and uncover Experiment Log #32.",

    metaStatusK: "BUILD STATUS:",
    metaStatusV: "Free Playable Demo (v0.5.0)",
    metaDateK: "RELEASE DATE:",
    metaDateV: "Dec 29, 2026",
    metaDevK: "DEVELOPER:",
    metaEngineK: "ENGINE:",

    tagsLabel: "Popular user-defined tags for this product:",
    tag1: "Survival",
    tag2: "First-Person",
    tag3: "Crafting",
    tag4: "Mystery",
    tag5: "Atmospheric",
    tag6: "LAN Co-op (1–4)",
    tag7: "Unreal Engine 5",
    tag8: "Indie",

    btnShare: "Share Page Link",
    btnCopied: "Link Copied!",
    btnFeedback: "Send Feedback / Bug Report",
    btnStar: "GitHub Repository",
    btnJumpDownload: "Jump to Download ↓",

    launcherBoxTitle: "Download Official Launcher (Recommended · Auto-Update)",
    launcherBoxSub:
      "140 KB standalone Launcher.exe · Auto-downloads full game or delta-updates existing installs via Cloudflare R2",
    launcherTag: "140 KB",
    btnLauncherR2: "Download Launcher (Cloudflare)",
    btnLauncherGh: "Mirror (GitHub)",

    demoBoxTitle: "Download Full Offline Archive (Silent Valley: Echo 417)",
    demoBoxSub:
      "Free Windows 64-bit vertical slice (1.94 GB ZIP, includes Launcher.exe) · Global CDN via Cloudflare R2 + GitHub Mirror",
    freeLabel: "Free",
    btnDownloadR2: "Download ZIP (Cloudflare)",
    btnDownloadMirror: "Mirror (GitHub)",

    noticeTitle: "How to Run & Auto-Update Notes",
    notice1:
      "Launcher (Recommended): Put Launcher.exe in an empty short path (e.g. C:\\Games\\SilentValley) to auto-download the game, or drop it into an existing game folder next to SilentValley.exe for fast delta updates (keeps saves, supports pause/resume).",
    notice2:
      "Full ZIP: Extract to a short ASCII path and launch Launcher.exe (for future one-click delta updates) or SilentValley.exe. No Unreal Engine required; press Esc anytime for graphics presets, DLSS & Frame Generation, or manual save.",
    notice3:
      "Language note: Current playable build UI and cockpit notes are in Simplified Chinese; English localization is planned.",

    updatesHeading: "RECENT UPDATES",
    updLatest: "LATEST",
    updV50Date: "Dec 29, 2026",
    updV50_1: "Added 4-Player LAN Co-op: host, auto-discover, or direct-IP join from the main menu (or open your world anytime via Esc), syncing gathering, chopping, building, campfires, furnaces, chests, snares, wildlife, arrows, weather & time, with visible teammates, host-saved inventories, shared sleep, and crash-site respawn (UDP 7777 / 17771).",
    updV50_2: "Upgraded cabin building & storage: cleared/trimmed indoor grass, leaves & branches along walls, added floor/wall skirting & slope-aware placement, cut single-cabin log cost by over half (17 → 8 logs), and added 120 kg Wooden Chests with full drag-and-drop.",
    updV50_3: "Streamlined felled-tree bucking (two cuts at shallow trunk notches split any tree into 3 logs) and added real-time wind-driven lake waves (swells & chop scaling with wind speed, with ducks bobbing on the water).",
    updV50_4: "Reduced rainfall frequency (~30% dry overcast chance), rewrote all UI, item descriptions & monologues into crisp prose, added main-menu version display, and fixed a save-reload steel mug duplication bug.",
    updV44Date: "Dec 29, 2026",
    updV44_1: "Overhauled tree chopping & bucking: horizontal side-swings carve real notches into standing trunks with flying wood chips; felled trees stay on the ground (persisted in saves) and can be split vertically into rolling logs.",
    updV44_2: "Upgraded volumetric wrap-around 3D torch flames & added a full crouch-and-rub torch dousing animation with sparks, sizzle/dirt audio, and trailing smoke, plus smooth spring return for Free-Orbit camera.",
    updV44_3: "Added full backpack drag-and-drop (reorder inside pack, swap with 1–8 belt slots, drag outside to drop) and 13 dedicated 3D ground drop models with realistic item scales.",
    updV43Date: "Dec 29, 2026",
    updV43_1: "Added the official Windows Launcher (Launcher.exe, 140 KB) with one-click update checks, in-app changelog viewer, file verification/repair, and direct game launch.",
    updV43_2: "Added content-defined ~128 KB chunk incremental updates over Cloudflare R2 CDN: future versions only download changed blocks with pause/resume and crash-safe replacement while keeping saves intact.",
    updV43_3: "Existing players can drop standalone Launcher.exe next to SilentValley.exe to delta-update; new players can run Launcher.exe in an empty folder or download the updated full ZIP (now bundled with Launcher.exe).",
    updV42Date: "Dec 28, 2026",
    updV42_1: "Fixed and upgraded the character animation system: straightened upright posture, added natural third-person body turning with head tracking, and improved hip/stride warping during strafing and backpedaling.",
    updV42_2: "Added forward/lateral momentum leaning on starts, stops, and turns, plus natural airborne leg hang, toe drop, and impact-scaled landing recovery.",
    updV42_3: "Restyled the Weather Tuner (T) as a right-aligned handwritten note with pencil-circled selection, polished hand-drawn UI textures, and rewrote item & survival hints into natural prose.",
    updV41Date: "Dec 28, 2026",
    updV41_1: "Added Third-Person & Free-Orbit Camera: press V to switch First-Person / Over-the-Shoulder / Front View, scroll to zoom, and hold Left Alt or Middle Mouse to orbit freely with crosshair-aligned aiming.",
    updV41_2: "Overhauled the handbook, backpack, and hotbar with hand-drawn pencil-watercolor illustrations, Long Cang handwritten script, open canvas pack & leather tool roll, and a leather-belt bottom hotbar.",
    updV41_3: "Added a Weather & Ground Tuner (T) to preview clear/rain/storm presets and wet ground states, plus tool-break feedback, roof-demolition rain updates, and refined mossy forest rock materials.",
    updV40Date: "Dec 28, 2026",
    updV40_1: "Added the Craft & Build Handbook (B) with 5 tabs, plus buildable Workbenches and Stone Furnaces to burn charcoal, smelt iron ingots, and forge durable Iron Axes & Iron Spears.",
    updV40_2: "Added snap-together modular log cabin building (floors, walls, doorways, and roofs) to shelter you and indoor campfires from rain.",
    updV40_3: "Added 3 survival difficulty modes (Easy / Normal / Hard), realistic backpack weight & encumbrance, tool durability & repair, item dropping, and an 8-slot quick hotbar (1–8).",
    updV40_4: "Upgraded spring and lake wading to real-time 2D shallow-water fluid physics (bow wakes, vortices, and foam), added full-body held tool shadows, refined rainy puddles & forest rocks, and fixed a Windows DX12 rain init issue.",
    updV31Date: "Dec 27, 2026",
    updV31_1: "Added a full animated survivor character model with walking, running, crouching, and jumping movements.",
    updV31_2: "Refreshed the title screen and in-game menu layout with cleaner tabs and controls.",
    updV3Date: "Dec 27, 2026",
    updV3_1: "Added new hunting weapons: Stone Spear (thrust or hold Right-Click to throw) and Bow & Arrows.",
    updV3_2: "Added new valley wildlife and waterfowl with rich ambient wing and nature sounds.",
    updV3_3: "Added first-person lighter details and upgraded streams, lake shoreline, storms, and sleep/rest feel.",
    updV2Date: "Dec 27, 2026",
    updV2_1: "Added NVIDIA DLSS, Frame Generation & Reflex Low Latency toggles in the pause menu for smoother, more responsive gameplay.",
    updV2_2: "Upgraded campfire, torch, and wreckage fire & smoke visuals.",
    updV2_3: "Added wading footsteps, new water splashes, and richer fire & gathering sound effects.",
    updV2_4: "Updated the cockpit note with a handwritten style alongside scene and feel refinements.",
    updV1Date: "Dec 26, 2026",
    updV1_1: "First playable Crash Site demo release with survival vitals, campfire cooking, crafting, and dynamic weather.",

    aboutHeading: "ABOUT THIS GAME",
    aboutP1:
      "Civilian research helicopter N-417FR lies charred in an isolated mountain valley, its tail boom sheared clean off. Inside the cockpit, there are only traces of a single survivor—yourself. The flight control module's indicator LED is still blinking, waiting to be salvaged with a wrench from the thrown toolbox.",
    noteQuote:
      "\"Chen Yu, if the seventh day arrives and you've lost your memory again, go back to the northeast tent and read Experiment Log #32. Don't forget why we stayed here.\"",
    noteAfter: "...Chen Yu? Is that my name?",
    keyFeaturesHeading: "Key Features in This Playable Demo",
    feat1B: "Unforgiving Mountain Vitals:",
    feat1T:
      "Manage Health, Hunger, Thirst, Stamina, and Body Warmth. Raw mushrooms or uncooked rabbit meat cause stomach illness, while soaking rain and night chills rapidly drain warmth.",
    feat2B: "Hands-On Wilderness Crafting:",
    feat2T:
      "Gather sticks, stone, pine resin, and grass fibers to lash stone axes, craft 7-minute resin torches, weave grass cloaks and rabbit-pelt vests, place baited rabbit snares, and build resin-sealed rainwater buckets.",
    feat3B: "Campfire Cooking & Rest:",
    feat3T:
      "Feed your hearth with timber, roast rabbit meat and mushrooms, boil clean drinking water, brew dandelion soup to restore warmth, and rest until dawn—if the rain doesn't douse your flames first.",
    feat4B: "Dynamic Skies, Wind & Mystery:",
    feat4T:
      "Experience real-time day/night temperature drops, shifting storms, directional compass leads, and the opening Crash Site vertical slice of Silent Valley.",

    controlsHeading: "CONTROLS",
    kMove: "Move",
    kJump: "Jump",
    kSprint: "Sprint",
    kSneak: "Sneak",
    kInteract: "Interact / Hold to Gather",
    kInv: "Open Backpack",
    kBook: "Craft & Build Handbook",
    kNote: "Read Cockpit Note",
    kHotbar: "Quick Hotbar (Axe / Spear / Torch / Bow & Items)",
    kCombat: "Swing / Thrust / Draw Bow · Hold RMB to Throw Spear",
    kView: "Switch Camera (1st / 3rd / Front) · Hold Alt to Orbit",
    kTune: "Weather & Ground Tuner",
    kPause: "Pause, Graphics & Save",

    sysHeading: "SYSTEM REQUIREMENTS",
    sysMin: "MINIMUM:",
    sysRec: "VERIFIED / RECOMMENDED:",
    sysOsK: "OS:",
    sysOsK2: "OS:",
    sysGpuK: "Graphics:",
    sysGpuK2: "Graphics:",
    sysDxK: "DirectX:",
    sysDxK2: "DirectX:",
    sysDiskK: "Storage:",
    sysDiskV: "2.3 GB available space",
    sysMinGpu: "DirectX 12 GPU (Est. RTX 2060 / RX 6600)",
    sysRecGpu: "NVIDIA RTX 4070 (Tested)",
    sysNoteK: "Notes:",
    sysRecNote: "In-game presets available via Esc (Performance / Balanced / Ultra)",

    creditsHeading: "ASSET ATTRIBUTION",
    creditsHeli:
      'Helicopter wreckage adapted from <a href="https://www.fab.com/listings/bb4a6e03-bcf2-45d7-9beb-286d0a447a54" target="_blank" rel="noopener noreferrer">"Helicopter NYPD crash - Project Our Heritage"</a> by Aidin Salsabili, licensed under CC BY (modifications: livery, shape, separated parts).',
    creditsMega: "Foliage, rocks, ground surfaces, bow, workbench, furnace, and cabin materials: Quixel Megascans / Megaplants (Fab).",
    creditsBody:
      'Character body, clothing, and backpack adapted from <a href="https://www.fab.com/listings/a0074d85-ecdc-4459-b8dc-d4cc8eae179f" target="_blank" rel="noopener noreferrer">"Free Nomad"</a> by Paul N, licensed under CC BY (modified head and textures).',
    creditsArrow:
      'Wooden arrow adapted from <a href="https://www.fab.com/listings/510123b6-4bbf-4600-af66-5befd56b728d" target="_blank" rel="noopener noreferrer">"Wooden Arrow"</a> by plaggy, licensed under CC BY (modified arrowhead).',
    creditsFont:
      'Handwritten fonts: <a href="https://github.com/googlefonts/zhimangxing" target="_blank" rel="noopener noreferrer">Zhi Mang Xing</a> &amp; <a href="https://fonts.google.com/specimen/Long+Cang" target="_blank" rel="noopener noreferrer">Long Cang</a> (SIL Open Font License 1.1).',

    badge1: "Single-player & 4-Player LAN Co-op",
    badge2: "Free Playable Demo",
    badge3: "Auto-Save & Manual Save",
    badge4: "Dynamic Weather & Day/Night",
    badge5: "DirectX 12 · 3 Quality Presets",
    badge6: "NVIDIA DLSS · Frame Gen · Reflex",
    badge7: "Delta Auto-Update Launcher",

    langCardTitle: "Languages:",
    langColUi: "Interface",
    langColSub: "Subtitles",
    langZh: "Simplified Chinese",
    langEn: "English",
    langPlanned: "Planned",

    detTitle: "TITLE:",
    detGenre: "GENRE:",
    detGenreV: "Survival, Adventure, Indie",
    detDev: "DEVELOPER:",
    detBuild: "VERSION:",
    detSize: "DOWNLOAD SIZE:",
    sideDlLauncher: "Download Launcher.exe (Auto-Update) →",
    sideDlR2: "Cloudflare R2 Full ZIP Download →",
    sideDlGh: "GitHub Releases Mirror →",
    sideRel: "View v0.5.0 Release Notes →",
    sideIssues: "Report a Bug / Share Feedback →",

    footerCopy: "© 2026 Silent Valley: Echo 417 — Independent Unreal Engine 5 Playable Demo by SCOFRD.",
    footerDisclaimer: "Hosted free on GitHub Pages & GitHub Releases. Not affiliated with Valve Corporation or Steam.",
    stageSound: "Sound on",
    shotHintPrefix: "Drop screenshot at "
  },

  zh: {
    storeBrand: "静默山谷 // 试玩展示页",
    navStore: "商店页",
    navUpdates: "更新日志",
    navAbout: "关于游戏",
    navSpecs: "系统需求",
    navRepo: "GITHUB",

    crumbAll: "所有游戏",
    crumbGenre: "荒野生存与悬疑",
    gameTitle: "静默山谷：417 号回声",
    hubBtn: "版本发布中心",

    capsuleMain: "静默山谷",
    capsuleSub: "417 号回声",
    shortDesc:
      "基于 Unreal Engine 5 打造的第一人称荒野生存与悬疑可玩样板。醒来在焦黑的 N-417FR 直升机残骸旁，收集柴火、在寒雨中守住营火、制作工具，并拼凑出第 32 号实验日志背后的真相。",

    metaStatusK: "当前状态：",
    metaStatusV: "免费可玩 Demo (v0.5.0)",
    metaDateK: "更新日期：",
    metaDateV: "2026 年 12 月 29 日",
    metaDevK: "开发者：",
    metaEngineK: "开发引擎：",

    tagsLabel: "该产品的热门用户自定义标签：",
    tag1: "生存",
    tag2: "第一人称",
    tag3: "制作",
    tag4: "悬疑",
    tag5: "氛围",
    tag6: "4人局域网联机",
    tag7: "虚幻引擎 5",
    tag8: "独立",

    btnShare: "复制分享链接",
    btnCopied: "链接已复制！",
    btnFeedback: "反馈 Bug / 建议",
    btnStar: "GitHub 仓库",
    btnJumpDownload: "直达下载区 ↓",

    launcherBoxTitle: "下载官方启动器（推荐 · 增量自动更新）",
    launcherBoxSub: "仅 140 KB 独立 Launcher.exe · 新玩家空文件夹双击自动拉取完整游戏；老玩家放进旧目录双击一键增量更新",
    launcherTag: "140 KB",
    btnLauncherR2: "下载启动器 (Cloudflare)",
    btnLauncherGh: "备用线路 (GitHub)",

    demoBoxTitle: "下载完整离线压缩包（静默山谷：417 号回声）",
    demoBoxSub: "免费 Windows 64位 完整离线包（1.94 GB ZIP，已内置 Launcher.exe）· Cloudflare 全球高速 + GitHub 备用线路",
    freeLabel: "免费",
    btnDownloadR2: "完整包高速下载 (Cloudflare)",
    btnDownloadMirror: "备用线路 (GitHub)",

    noticeTitle: "运行方式与自动更新说明",
    notice1: "推荐（启动器增量更新）：下载仅 140 KB 的 Launcher.exe——新玩家放进空文件夹（如 C:\\Games\\SilentValley）双击自动拉取完整游戏；老玩家直接放进旧版游戏文件夹（与 SilentValley.exe 同级）双击即可增量更新，保留存档、支持断点续传。",
    notice2: "完整离线包：解压到路径短、无中文空格的文件夹后，双击 Launcher.exe（后续一键增量更新）或 SilentValley.exe 运行。无需安装虚幻引擎，按 Esc 可换画质、开 DLSS 与帧生成或手动存档。",
    notice3: "语言说明：当前试玩版游戏内界面与纸条为简体中文，后续计划加入英文本地化。",

    updatesHeading: "更新日志",
    updLatest: "最新",
    updV50Date: "2026 年 12 月 29 日",
    updV50_1: "新增最多 4 人局域网联机：主菜单支持创建、自动搜索或直连 IP 加入房间（游戏中按 Esc 可随时开放联机）；采集、砍树、倒木、建造、营火、熔炉、木箱、套索、动物、箭矢、天气与时间全同步，队友动作/持物/火把光照可见，由房主存档保存所有玩家状态（UDP 7777 / 17771）。",
    updV50_2: "木屋建造与收纳升级：彻底消除草木枝叶穿模（穿墙部分沿墙裁剪、拆除即恢复），新增墙脚/地板垫板与坡地自适应放置；单格木屋原木消耗减半以上（17 → 8 根）；新增 120 kg 容量木箱，支持点击、整组移动与拖拽。",
    updV50_3: "倒木改为在树干两处浅口标记各劈一次即可截成三段原木；整片湖面加入实时风浪模拟（长浪与碎浪随风速变化，野鸭随浪起伏）。",
    updV50_4: "调低降雨频率（阴天约三成概率不下雨），将全套界面、物品说明、提示与独白重写为简洁书面表达；主菜单新增版本号显示，并修复存放钢杯读档时多出一只的问题。",
    updV44Date: "2026 年 12 月 29 日",
    updV44_1: "砍树与倒木劈砍全面重做：砍站立的树改为横抡斧头并在树干实时切出豁口、飞溅木屑；倒下的树会留在地面（支持存档），走近树干可竖劈成滚落的原木。",
    updV44_2: "升级紧贴火把头包裹燃烧的三维火把火焰，并新增蹲地将火把头杵进泥土/水里碾灭的完整动作（火星、呲声与余烟）；第三人称自由环视松手后改为平滑弹性回正。",
    updV44_3: "背包全面支持拖拽交互（包内排序、与 1–8 皮带快捷栏互拖、拖出包外直接丢弃），并新增 13 种专属 3D 掉落物模型与真实尺寸匹配（同步修正旧存档过大的石头）。",
    updV43Date: "2026 年 12 月 29 日",
    updV43_1: "新增官方 Windows 启动器（Launcher.exe，仅 140 KB），支持一键检查更新、在窗口内查看更新日志、校验修复游戏文件并直接启动游戏。",
    updV43_2: "接入基于内容切块（约 128 KB）的 Cloudflare R2 增量自动更新：以后更新只下载改动的数据块，支持断点续传与断电续换，游戏存档不受影响。",
    updV43_3: "老玩家只需单独下载 Launcher.exe 放进旧版目录双击即可自动升至最新；新玩家可空目录直接用启动器下载，也可下载已内置启动器的完整离线压缩包。",
    updV42Date: "2026 年 12 月 28 日",
    updV42_1: "全面修复并升级人物动作系统：矫正上背与颈部姿态消除含胸探头，优化第三人称自由移动自然转向与头部注视，并改进横移、后退与战斗时的胯部转向和步幅扭转。",
    updV42_2: "新增起步、急停与拐弯时的重心前倾/侧倾反馈，以及腾空时双腿自然下垂、脚尖绷直和按落速缓冲的落地动作。",
    updV42_3: "天气调试面板（按 T）重做为靠右摆放的手写便条与铅笔圈选样式，同步打磨手绘 UI 贴图并将全套物品说明与生存提示润色为更自然的口语表达。",
    updV41Date: "2026 年 12 月 28 日",
    updV41_1: "新增第三人称与自由环视视角：按 V 切换第一人称 / 身后越肩 / 正面视角，滚轮缩放，按住左 Alt 或鼠标中键自由环视，第三人称互动与射击自动按准星指向瞄准。",
    updV41_2: "制作手册、背包与快捷栏全面手绘化焕新：加入铅笔淡彩实物插画与龙藏体手写字，重做敞口帆布背包、皮质工具卷以及底部皮带扣快捷栏。",
    updV41_3: "新增天气与地面调试面板（按 T 一键测试晴雨雷暴与地面干湿状态），同时完善工具断裂反馈、拆除屋顶挡雨刷新并更新林地岩块质感。",
    updV40Date: "2026 年 12 月 28 日",
    updV40_1: "新增羊皮纸风格《建造与制作手册》（按 B 打开，含五大分页）及工作台、石砌熔炉，支持烧炭、冶炼粗铁锭并锻造更耐用的铁斧与铁矛。",
    updV40_2: "新增原木模块化木屋建造系统（地板、墙壁、门框墙与屋顶，自动吸附对齐），可亲手搭起遮风挡雨的庇护所并保护室内营火。",
    updV40_3: "新增三档生存难度（休闲 / 标准 / 硬核）、真实物品负重与超重反馈、工具耐久条与修理、地面丢弃物品以及 1–8 格快捷物品栏。",
    updV40_4: "山泉与湖泊涉水升级为实时非线性 2D 浅水流体模拟（弓形波、尾涡与泡沫）；补全第三人称阴影手持工具姿势，优化林地岩块与雨天积水，并修复 Windows DX12 首帧下雨显存初始化问题。",
    updV31Date: "2026 年 12 月 27 日",
    updV31_1: "新增完整人物角色建模及行走、奔跑、潜行、跳跃等全套动作表现。",
    updV31_2: "焕新主界面与游戏内菜单视觉布局，设置项与交互体验更清爽顺手。",
    updV3Date: "2026 年 12 月 27 日",
    updV3_1: "新增狩猎武器：石矛（左键刺击、按住右键举矛松手投掷）与弓箭（拉弓射击）。",
    updV3_2: "山谷新增野生动物与水鸟生态，加入振翅惊飞、落地等丰富环境音效。",
    updV3_3: "新增第一人称手持打火机细节，并升级了溪流、湖畔水体、雷暴天气与睡眠休息体验。",
    updV2Date: "2026 年 12 月 27 日",
    updV2_1: "暂停菜单新增 NVIDIA DLSS、帧生成与 Reflex 低延迟选项，画面更清晰、帧率更流畅、操作更跟手。",
    updV2_2: "全面升级营火、火把与坠机残骸的火焰及烟雾视觉表现。",
    updV2_3: "新增涉水脚步声、更多水花与燃烧音效，并优化了砍树和拾取等互动音效。",
    updV2_4: "驾驶舱纸条换上更真实的手写字体，同时打磨了场景细节与游玩手感。",
    updV1Date: "2026 年 12 月 26 日",
    updV1_1: "首个坠机点可玩 Demo 发布，包含体征生存、营火烹饪、手工制作与动态天气体验。",

    aboutHeading: "关于这款游戏",
    aboutP1:
      "民用科研涂装直升机 N-417FR 焦黑地坠毁在寂静山谷中，尾梁彻底折断。驾驶舱里只有你一个人的痕迹。飞控模块的指示灯依然亮着，找到甩在一旁的蓝色工具箱就能用扳手拆下。",
    noteQuote:
      "“陈屿，如果第七天到了你又记不起事，记得回东北边的帐篷看第 32 号实验日志。别忘了我们为什么留在这里。”",
    noteAfter: "……陈屿？那是我的名字？",
    keyFeaturesHeading: "试玩版核心特色",
    feat1B: "真实的荒野体征管理：",
    feat1T: "兼顾生命、饱食、水分、体力与体感温度。生吃蘑菇或生兔肉会引发腹痛，淋雨与夜寒会让体温迅速下降。",
    feat2B: "扎实的手工采集与制作：",
    feat2T: "收集树枝、石头、松脂和植物纤维，制作石斧砍树、7 分钟松脂火把、草编斗篷、兔皮坎肩、兔子套索以及松脂封缝的接水木桶。",
    feat3B: "营火烹饪与过夜休息：",
    feat3T: "添柴续火、烤兔肉与蘑菇、烧开水煮野菜汤回复体温，在温暖中休息至天亮——小心突如其来的暴雨浇灭露天营火。",
    feat4B: "动态昼夜天气与悬疑主线：",
    feat4T: "实时昼夜温差变化、山谷风雨、方位指引，以及《静默山谷》开篇坠机点的完整可玩样板。",

    controlsHeading: "操作按键",
    kMove: "移动",
    kJump: "跳跃",
    kSprint: "奔跑",
    kSneak: "潜行",
    kInteract: "互动 / 长按采集",
    kInv: "打开背包",
    kBook: "建造与制作手册",
    kNote: "阅读纸条",
    kHotbar: "1–8 格快捷物品栏（斧 / 矛 / 火把 / 弓及常用道具）",
    kCombat: "左键挥动、刺击、拉弓 · 按住右键举矛投掷",
    kView: "切换视角（第一人称 / 身后 / 正面）· 按住 Alt 环视",
    kTune: "天气与地面调试面板",
    kPause: "暂停菜单、画质与存档",

    sysHeading: "系统需求",
    sysMin: "最低配置（预计）：",
    sysRec: "已实测 / 推荐配置：",
    sysOsK: "操作系统：",
    sysOsK2: "操作系统：",
    sysGpuK: "显卡：",
    sysGpuK2: "显卡：",
    sysDxK: "DirectX：",
    sysDxK2: "DirectX：",
    sysDiskK: "存储空间：",
    sysDiskV: "需要 2.3 GB 可用空间",
    sysMinGpu: "支持 DirectX 12 的独立显卡（预计 RTX 2060 / RX 6600）",
    sysRecGpu: "NVIDIA RTX 4070（已实测运行）",
    sysNoteK: "备注：",
    sysRecNote: "游戏内按 Esc 可随时切换“流畅 / 均衡 / 极致”画质",

    creditsHeading: "素材与署名",
    creditsHeli:
      '直升机残骸改自 <a href="https://www.fab.com/listings/bb4a6e03-bcf2-45d7-9beb-286d0a447a54" target="_blank" rel="noopener noreferrer">“Helicopter NYPD crash - Project Our Heritage”</a>，作者 Aidin Salsabili，许可 CC BY（改动：涂装、形状、拆分零件）。',
    creditsMega: "弓、工作台、熔炉、木屋建筑、树木、岩石与地面素材：Quixel Megascans / Megaplants（Fab）。",
    creditsBody:
      '人物身体、衣服和背包改自 <a href="https://www.fab.com/listings/a0074d85-ecdc-4459-b8dc-d4cc8eae179f" target="_blank" rel="noopener noreferrer">“Free Nomad”</a>，作者 Paul N，许可 CC BY（换了头，改了贴图）。',
    creditsArrow:
      '木箭改自 <a href="https://www.fab.com/listings/510123b6-4bbf-4600-af66-5befd56b728d" target="_blank" rel="noopener noreferrer">“Wooden Arrow”</a>，作者 plaggy，许可 CC BY（改动：箭头）。',
    creditsFont:
      '手写字体：<a href="https://github.com/googlefonts/zhimangxing" target="_blank" rel="noopener noreferrer">志莽行书（Zhi Mang Xing）</a>与 <a href="https://fonts.google.com/specimen/Long+Cang" target="_blank" rel="noopener noreferrer">龙藏体（Long Cang）</a>，SIL Open Font License 1.1。',

    badge1: "单人游玩 & 4 人局域网联机",
    badge2: "免费可玩 Demo",
    badge3: "自动保存与手动存档",
    badge4: "动态天气与昼夜轮替",
    badge5: "DirectX 12 · 三档画质",
    badge6: "支持 NVIDIA DLSS · 帧生成 · Reflex",
    badge7: "官方启动器 · 增量自动更新",

    langCardTitle: "语言：",
    langColUi: "界面",
    langColSub: "字幕",
    langZh: "简体中文",
    langEn: "英语",
    langPlanned: "计划支持",

    detTitle: "名称：",
    detGenre: "类型：",
    detGenreV: "生存、冒险、独立",
    detDev: "开发者：",
    detBuild: "当前版本：",
    detSize: "压缩包大小：",
    sideDlLauncher: "下载官方启动器 Launcher.exe →",
    sideDlR2: "Cloudflare R2 完整包下载 →",
    sideDlGh: "GitHub Releases 备用下载 →",
    sideRel: "查看 v0.5.0 版本发布说明 →",
    sideIssues: "提交 Bug 或试玩反馈 →",

    footerCopy: "© 2026 静默山谷：417 号回声 — 由 SCOFRD 独立制作的 Unreal Engine 5 可玩样板。",
    footerDisclaimer: "免费托管于 GitHub Pages 与 GitHub Releases，与 Valve / Steam 无官方关联。",
    stageSound: "打开声音",
    shotHintPrefix: "放入截图即可替换："
  }
};

let currentLang = "en";
let activeSlide = 0;
const resolvedImages = {};

function getR2DownloadUrl() {
  const base = SITE_CONFIG.cloudflareR2BaseUrl.replace(/\/+$/, "");
  return `${base}/${SITE_CONFIG.archiveFileName}`;
}

function getGithubDownloadUrl() {
  return `https://github.com/${SITE_CONFIG.githubUser}/${SITE_CONFIG.githubRepo}/releases/download/${SITE_CONFIG.releaseTag}/${SITE_CONFIG.archiveFileName}`;
}

function getR2LauncherUrl() {
  const base = SITE_CONFIG.cloudflareR2BaseUrl.replace(/\/+$/, "");
  return `${base}/${SITE_CONFIG.launcherFileName}`;
}

function getGithubLauncherUrl() {
  return `https://github.com/${SITE_CONFIG.githubUser}/${SITE_CONFIG.githubRepo}/releases/download/${SITE_CONFIG.releaseTag}/${SITE_CONFIG.launcherFileName}`;
}

function getReleasesUrl() {
  return `https://github.com/${SITE_CONFIG.githubUser}/${SITE_CONFIG.githubRepo}/releases/tag/${SITE_CONFIG.releaseTag}`;
}

function probeImage(basePath, onFound) {
  const exts = [".jpg", ".png", ".webp"];
  let idx = 0;
  const next = () => {
    if (idx >= exts.length) return;
    const url = basePath + exts[idx++];
    const img = new Image();
    img.onload = () => onFound(url);
    img.onerror = next;
    img.src = url;
  };
  next();
}

function thumbHtml(slide, picture) {
  const badge = slide.video
    ? `<span class="thumb-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>`
    : `<span class="thumb-num">0${slide.id}</span>`;
  return picture + badge;
}

// Shows the video on its slide and pauses it everywhere else.
let shownSlide = -1;
function renderVideo(slide, title) {
  const frame = document.getElementById("stage-frame");
  const video = document.getElementById("stage-video");
  const entered = shownSlide !== activeSlide;
  shownSlide = activeSlide;
  frame.classList.toggle("is-video", Boolean(slide.video));
  if (!slide.video) {
    video.pause();
    return;
  }
  video.setAttribute("aria-label", title);
  if (!video.getAttribute("src")) {
    const small = Math.min(window.innerWidth, window.screen.width) < 700 || (navigator.connection && navigator.connection.saveData);
    video.poster = `${slide.base}.jpg?v=20270102`;
    video.src = small ? slide.videoSmall : slide.video;
  }
  if (entered && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    video.currentTime = 0;
    video.play().catch(() => {}); // Autoplay blocked: the poster and the controls stay
  }
}

function initVideo() {
  const video = document.getElementById("stage-video");
  const sound = document.getElementById("stage-sound");
  const sync = () => {
    sound.hidden = !video.muted;
  };
  sound.addEventListener("click", () => {
    video.muted = false;
    if (video.volume === 0) video.volume = 1;
    video.play().catch(() => {});
  });
  video.addEventListener("volumechange", sync);
  video.addEventListener("ended", () => {
    if (!SLIDES[activeSlide].video || document.fullscreenElement) return;
    activeSlide = (activeSlide + 1) % SLIDES.length;
    renderStage();
  });
  sync();
}

function renderStage() {
  const slide = SLIDES[activeSlide];
  const stageFrame = document.getElementById("stage-frame");
  const stageImg = document.getElementById("stage-img");
  const stageFallback = document.getElementById("stage-fallback");
  const stageCaption = document.getElementById("stage-caption");
  const indicator = document.getElementById("slider-thumb-bar");

  const title = currentLang === "zh" ? slide.titleZh : slide.titleEn;
  stageCaption.textContent = title;
  renderVideo(slide, title);

  if (slide.video) {
    // The video element covers the stage
  } else if (resolvedImages[slide.id]) {
    stageFrame.classList.add("has-real-img");
    stageImg.src = resolvedImages[slide.id];
    stageImg.alt = title;
  } else {
    stageFrame.classList.remove("has-real-img");
    const tip = `${I18N[currentLang].shotHintPrefix}${slide.base}.jpg`;
    stageFallback.innerHTML = `${slide.svg}<div class="stage-fallback-hud"><span class="stage-fallback-code">${slide.code}</span><span class="stage-fallback-title">${title}</span><span class="stage-fallback-tip">${tip}</span></div>`;
  }

  document.querySelectorAll(".thumb-btn").forEach((btn, idx) => {
    btn.classList.toggle("active", idx === activeSlide);
    btn.setAttribute("aria-selected", idx === activeSlide ? "true" : "false");
    // Slide the strip (not the page) so the active thumbnail stays in view
    if (idx === activeSlide) {
      const strip = btn.parentElement;
      strip.scrollTo({ left: btn.offsetLeft - (strip.clientWidth - btn.offsetWidth) / 2, behavior: "smooth" });
    }
  });

  if (indicator) {
    const pct = (activeSlide / SLIDES.length) * 100;
    indicator.style.width = `${100 / SLIDES.length}%`;
    indicator.style.left = `${pct}%`;
  }
}

function initCarousel() {
  const strip = document.getElementById("thumb-strip");
  strip.innerHTML = "";

  SLIDES.forEach((slide, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "thumb-btn";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-label", slide.titleEn);
    btn.innerHTML = thumbHtml(slide, slide.svg);
    btn.addEventListener("click", () => {
      activeSlide = idx;
      renderStage();
    });
    strip.appendChild(btn);

    probeImage(slide.base, (url) => {
      resolvedImages[slide.id] = url;
      btn.innerHTML = thumbHtml(slide, `<img src="${url}" alt="${slide.titleEn}" />`);
      if (activeSlide === idx) renderStage();
    });
  });

  document.getElementById("prev-slide").addEventListener("click", () => {
    activeSlide = (activeSlide - 1 + SLIDES.length) % SLIDES.length;
    renderStage();
  });

  document.getElementById("next-slide").addEventListener("click", () => {
    activeSlide = (activeSlide + 1) % SLIDES.length;
    renderStage();
  });

  // Capsule image probe (assets/capsule.jpg|png|webp or fallback to assets/hero.jpg|png|webp)
  const capsuleBox = document.getElementById("capsule-box");
  const capsuleImg = document.getElementById("capsule-img");
  let capsuleFound = false;
  probeImage("assets/capsule", (url) => {
    capsuleFound = true;
    capsuleImg.src = url;
    capsuleBox.classList.add("has-capsule");
  });
  setTimeout(() => {
    if (!capsuleFound) {
      probeImage("assets/hero", (url) => {
        if (!capsuleFound) {
          capsuleFound = true;
          capsuleImg.src = url;
          capsuleBox.classList.add("has-capsule");
        }
      });
    }
  }, 250);

  // Lightbox zoom
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const openLightbox = () => {
    const slide = SLIDES[activeSlide];
    if (slide.video || !resolvedImages[slide.id]) return;
    lightboxImg.src = resolvedImages[slide.id];
    lightboxCaption.textContent = currentLang === "zh" ? slide.titleZh : slide.titleEn;
    lightbox.hidden = false;
  };
  const closeLightbox = () => {
    lightbox.hidden = true;
    lightboxImg.src = "";
  };

  document.getElementById("stage-frame").addEventListener("click", openLightbox);
  document.getElementById("stage-zoom-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    openLightbox();
  });
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
    if (e.target.id === "stage-video") return; // Arrow keys seek inside the player
    if (lightbox.hidden && e.key === "ArrowRight") {
      activeSlide = (activeSlide + 1) % SLIDES.length;
      renderStage();
    }
    if (lightbox.hidden && e.key === "ArrowLeft") {
      activeSlide = (activeSlide - 1 + SLIDES.length) % SLIDES.length;
      renderStage();
    }
  });

  initVideo();
  renderStage();
}

function applyLanguage(lang) {
  currentLang = lang === "zh" ? "zh" : "en";
  localStorage.setItem("sv_lang", currentLang);
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";

  const dict = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!dict[key]) return;
    if (key === "creditsHeli" || key === "creditsFont" || key === "creditsArrow" || key === "creditsBody") {
      el.innerHTML = dict[key];
    } else {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll(".lang-opt").forEach((opt) => {
    opt.classList.toggle("active", opt.getAttribute("data-lang") === currentLang);
  });

  renderStage();
}

function initLinksAndActions() {
  const r2Url = getR2DownloadUrl();
  const ghUrl = getGithubDownloadUrl();
  const r2LauncherUrl = getR2LauncherUrl();
  const ghLauncherUrl = getGithubLauncherUrl();
  const relUrl = getReleasesUrl();

  document.getElementById("launcher-download-r2").href = r2LauncherUrl;
  document.getElementById("launcher-download-gh").href = ghLauncherUrl;
  document.getElementById("side-dl-launcher").href = r2LauncherUrl;
  document.getElementById("primary-download-link").href = r2Url;
  document.getElementById("mirror-download-link").href = ghUrl;
  document.getElementById("side-dl-r2").href = r2Url;
  document.getElementById("side-dl-gh").href = ghUrl;
  document.getElementById("releases-page-link").href = relUrl;
  document.getElementById("side-version").textContent = SITE_CONFIG.displayVersion;
  document.getElementById("side-size").textContent = SITE_CONFIG.displaySize;

  const copyBtn = document.getElementById("copy-link-btn");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      const span = copyBtn.querySelector("span");
      span.textContent = I18N[currentLang].btnCopied;
      setTimeout(() => {
        span.textContent = I18N[currentLang].btnShare;
      }, 1800);
    } catch {
      // Fallback ignored silently
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initLinksAndActions();
  initCarousel();

  const saved = localStorage.getItem("sv_lang");
  applyLanguage(saved || "en");

  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "zh" : "en");
  });
});
