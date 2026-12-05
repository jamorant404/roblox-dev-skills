export type Lang = "id" | "en";

export type HierarchyNode = {
  id: string;
  path: string;
  label: string;
  badge: string;
  desc: Record<Lang, string>;
  rule: Record<Lang, string>;
};

export type SkillOverviewCard = {
  id: string;
  folder: string;
  title: string;
  tag: string;
  englishExplanation: string;
  keyRules: string[];
};

export const SKILL_OVERVIEWS: SkillOverviewCard[] = [
  {
    id: "roblox-studio-architect",
    folder: "skills/roblox-studio-architect",
    title: "Roblox Studio Architect",
    tag: "DataModel + Anti-Dump",
    englishExplanation:
      "Prevents AI agents from scattering scripts, UI frames, or models across random Roblox services. Every server script stays in ServerScriptService.Service, shared modules live in ReplicatedStorage.Modules, UI controllers (ShopController, IndexController) live directly inside ReplicatedStorage.Controllers, and sensitive assets are stored in ServerStorage.Assets and streamed on demand to ReplicatedStorage.Assets.",
    keyRules: [
      "Put UI modules directly in ReplicatedStorage.Controllers (ShopController, IndexController)",
      "Keep StarterGui minimal: HUD.Frames.Center for center menus + PartGUI for world UI",
      "Stream only active assets from ServerStorage.Assets -> ReplicatedStorage.Assets",
    ],
  },
  {
    id: "roblox-luau-const",
    folder: "skills/roblox-luau-const",
    title: "Modern Luau: const vs local",
    tag: "--!strict Coding Standard",
    englishExplanation:
      "Teaches AI agents the exact roles of `const` and `local` in modern Luau so every generated script is predictable and self-documenting. Uses `const` (plus `table.freeze` and `const function`) for immutable bindings like services, modules, and constants, while reserving `local` strictly for mutable runtime state.",
    keyRules: [
      "Use `const` for game:GetService(), require(), frozen configs, and helper functions",
      "Use `local` only for variables that are reassigned (isOpen, counters, timers)",
      "Always pair `const` config tables with `table.freeze(...)` to lock values",
    ],
  },
  {
    id: "roblox-remote-security",
    folder: "skills/roblox-remote-security",
    title: "RemoteEvent Anti-Exploit Security",
    tag: "Server Authority",
    englishExplanation:
      "Hardens RemoteEvent and RemoteFunction pipelines against client exploiters who can fire arbitrary payloads at any rate. Enforces server-authoritative pricing/damage/rewards, `unknown` argument validation (NaN, infinity, UTF-8, spoofed instances), per-player rate limiting, and PlayerRemoving memory cleanup.",
    keyRules: [
      "Clients only send intent (itemId); server computes cost, damage, and rewards",
      "Type every OnServerEvent parameter after `player` as `unknown` and validate it",
      "Rate-limit every remote with os.clock() and clean up keys on PlayerRemoving",
    ],
  },
];

export const HIERARCHY_NODES: HierarchyNode[] = [
  {
    id: "rs-assets",
    path: "game.ReplicatedStorage.Assets",
    label: "ReplicatedStorage.Assets",
    badge: "Runtime Only",
    desc: {
      id: "Hanya menampung asset yang sedang aktif dipanggil dari ServerStorage.Assets saat game berjalan. Jangan menaruh seluruh database asset secara statis di sini.",
      en: "Holds only active assets dynamically requested from ServerStorage.Assets at runtime. Never dump your entire static asset catalog here.",
    },
    rule: {
      id: "Diisi & dibersihkan otomatis oleh ServerScriptService.Service.AssetLoaderService.",
      en: "Populated and cleaned up dynamically by ServerScriptService.Service.AssetLoaderService.",
    },
  },
  {
    id: "rs-controllers",
    path: "game.ReplicatedStorage.Controllers",
    label: "ReplicatedStorage.Controllers",
    badge: "Direct UI Modules",
    desc: {
      id: "Tempat langsung seluruh ModuleScript controller UI seperti ReplicatedStorage.Controllers.ShopController dan IndexController (tanpa subfolder tambahan). Nama module sinkron 1-to-1 dengan Frame di HUD.Frames.Center.",
      en: "Holds all UI ModuleScript controllers directly inside ReplicatedStorage.Controllers (e.g. ShopController, IndexController) with no extra nesting. Each module name maps 1-to-1 with a frame inside HUD.Frames.Center.",
    },
    rule: {
      id: "Diinisialisasi langsung oleh StarterPlayerScripts.ClientMain.",
      en: "Bootstrapped directly by StarterPlayerScripts.ClientMain.",
    },
  },
  {
    id: "rs-modules",
    path: "game.ReplicatedStorage.Modules",
    label: "ReplicatedStorage.Modules",
    badge: "Shared + Remotes",
    desc: {
      id: "Modul bersama untuk server dan client: konfigurasi frozen (AssetConfig), registri Remotes, tipe data, dan helper murni.",
      en: "Shared modules used by both server and client: frozen configs (AssetConfig), typed Remotes registry, Luau types, and pure helpers.",
    },
    rule: {
      id: "Gunakan const + table.freeze untuk config dan definisi RemoteEvent terpusat.",
      en: "Use const + table.freeze for configuration tables and centralized RemoteEvent registries.",
    },
  },
  {
    id: "sss-service",
    path: "game.ServerScriptService.Service",
    label: "ServerScriptService.Service",
    badge: "Server Authority",
    desc: {
      id: "Pusat seluruh logika server (Main, AssetLoaderService, RemoteValidator, ShopService). Semua validasi RemoteEvent dan pemanggilan asset berasal dari sini.",
      en: "Central hub for all server-authoritative logic (Main, AssetLoaderService, RemoteValidator, ShopService). All RemoteEvent validation and asset streaming originate here.",
    },
    rule: {
      id: "Main memuat seluruh ModuleScript service secara terurut (Init lalu Start).",
      en: "Main bootstraps every service ModuleScript cleanly in order (Init then Start).",
    },
  },
  {
    id: "ss-assets",
    path: "game.ServerStorage.Assets",
    label: "ServerStorage.Assets",
    badge: "Anti-Exploit Vault",
    desc: {
      id: "Brankas utama asset penting (Models, Weapons, Maps, VFX). Client dan exploiter sama sekali tidak bisa membaca isi ServerStorage.",
      en: "Protected master vault for sensitive assets (Models, Weapons, Maps, VFX). Connected clients and exploiters cannot inspect ServerStorage.",
    },
    rule: {
      id: "Script server hanya meng-clone asset yang dipanggil ke ReplicatedStorage.Assets dan menghancurkannya lagi saat selesai.",
      en: "Server scripts clone only requested assets to ReplicatedStorage.Assets and destroy replicas when released.",
    },
  },
  {
    id: "sg-hud-center",
    path: "game.StarterGui.HUD.Frames.Center",
    label: "StarterGui.HUD.Frames.Center",
    badge: "Center Menus",
    desc: {
      id: "Wadah khusus frame menu di tengah layar seperti Shop, Index, Inventory, dan Settings agar struktur StarterGui tetap bersih.",
      en: "Dedicated container for centered modal menu frames such as Shop, Index, Inventory, and Settings to keep StarterGui clean.",
    },
    rule: {
      id: "Setiap frame di sini langsung berpasangan dengan ReplicatedStorage.Controllers.<Menu>Controller.",
      en: "Every menu frame here pairs directly with ReplicatedStorage.Controllers.<Menu>Controller.",
    },
  },
  {
    id: "sg-partgui",
    path: "game.StarterGui.PartGUI",
    label: "StarterGui.PartGUI",
    badge: "World UI",
    desc: {
      id: "Wadah terpisah untuk SurfaceGui dan BillboardGui yang menempel ke objek/part dunia agar tidak tercampur dengan HUD utama.",
      en: "Dedicated container for SurfaceGui and BillboardGui instances adorned to world parts, keeping them separated from the main HUD.",
    },
    rule: {
      id: "Jangan campur BillboardGui/SurfaceGui ke dalam ScreenGui HUD.",
      en: "Never mix BillboardGui/SurfaceGui instances inside the main HUD ScreenGui.",
    },
  },
];

export const COPY = {
  id: {
    navTitle: "Skill Roblox Studio",
    navOverview: "Penjelasan Skill",
    navArch: "Struktur Studio",
    navSecurity: "Asset & Remote",
    navLuau: "const vs local",
    navSkills: "File Skill",
    heroBadge: "Open Source • Roblox Studio MCP • Strict Luau",
    heroTitle: "AI Skill untuk Roblox Studio yang Rapi, Aman & Terstruktur",
    heroSubtitle:
      "Cegah AI menaruh script atau asset sembarangan saat mengedit Roblox Studio lewat MCP. Dilengkapi struktur DataModel baku (Controllers langsung di ReplicatedStorage.Controllers), proteksi asset ServerStorage → ReplicatedStorage, keamanan RemoteEvent anti-exploit, dan standar Luau const vs local.",
    ctaBrowse: "Lihat & Salin Skill",
    ctaArch: "Jelajahi Struktur",
    installTitle: "Pasang Skill ke AI Agent Kamu",
    installHint: "Mendukung Antigravity, Claude Code, Cursor, Codex, dan Gemini CLI.",
    overviewTitle: "Skill Catalog & English Explanations",
    overviewSubtitle:
      "Ringkasan fungsi dan aturan inti setiap skill dalam bahasa Inggris agar mudah dipahami developer maupun AI publik.",
    archTitle: "Struktur DataModel Baku (Anti Berantakan)",
    archSubtitle:
      "Klik tiap folder di kiri untuk melihat aturan penempatan yang wajib dipatuhi AI saat membuat atau mengedit instance di Roblox Studio.",
    securityTitle: "Alur Anti-Exploit: ServerStorage → ReplicatedStorage & RemoteEvent",
    securitySubtitle:
      "Dua lapis pertahanan utama: asset penting disembunyikan di ServerStorage, dan setiap RemoteEvent divalidasi ketat di server.",
    secSteps: [
      {
        step: "01",
        title: "Simpan di ServerStorage.Assets",
        text: "Seluruh model, senjata, map, dan VFX penting disimpan di ServerStorage.Assets. Client tidak memiliki akses baca ke ServerStorage.",
      },
      {
        step: "02",
        title: "Stream Saat Dipanggil",
        text: "AssetLoaderService meng-clone hanya asset yang sedang dibutuhkan ke ReplicatedStorage.Assets dan menghapusnya saat ReleaseAsset dipanggil.",
      },
      {
        step: "03",
        title: "Validasi Input unknown + NaN",
        text: "Setiap parameter OnServerEvent bertipe unknown wajib dicek memakai RemoteValidator (math.isfinite, utf8.len, IsDescendantOf).",
      },
      {
        step: "04",
        title: "Rate Limit & Server Authority",
        text: "Client hanya mengirim intent (mis. itemId), bukan harga atau damage. Terapkan cooldown per-player dengan os.clock() dan bersihkan di PlayerRemoving.",
      },
    ],
    luauTitle: "Pengertian & Penggunaan `const` vs `local` di Luau",
    luauSubtitle:
      "Skill Luau kami membedakan fungsi `const` dan `local` secara disiplin pada setiap script `--!strict`.",
    constTitle: "const — Binding Tetap (Immutable)",
    constPoints: [
      "Tidak bisa di-assign ulang setelah dideklarasikan.",
      "Wajib untuk game:GetService(), require(), referensi folder/UI tetap, dan const function.",
      "Untuk config table yang benar-benar terkunci, gabungkan const dengan table.freeze({...}).",
    ],
    localTitle: "local — Variabel Berubah (Mutable State)",
    localPoints: [
      "Digunakan khusus untuk nilai yang memang berubah saat runtime.",
      "Contoh: status UI (isOpen), penghitung (count, coins), timer retry, dan handle sementara (activeThread).",
      "Memudahkan pembaca kode langsung tahu mana konstanta/dependency dan mana state dinamis.",
    ],
    skillsTitle: "Isi File Skill Publik (Siap Pakai & Fork)",
    skillsSubtitle:
      "Setiap file skill di bawah ini dibaca langsung dari folder skills/ pada repository ini.",
    copyBtn: "Salin Isi Skill",
    copiedBtn: "Tersalin!",
    downloadBtn: "Unduh File",
    deployTitle: "Siap untuk GitHub Publik & Deploy Vercel",
    deployText:
      "Repo ini berisi folder skills/ untuk AI agent serta website Next.js di root sehingga siap langsung di-push ke GitHub dan dideploy ke Vercel.",
  },
  en: {
    navTitle: "Skill Roblox Studio",
    navOverview: "Skill Explanations",
    navArch: "Studio Layout",
    navSecurity: "Asset & Remote Security",
    navLuau: "const vs local",
    navSkills: "Skill Files",
    heroBadge: "Open Source • Roblox Studio MCP • Strict Luau",
    heroTitle: "Disciplined AI Skills for Roblox Studio & Modern Luau",
    heroSubtitle:
      "Stop AI agents from scattering scripts and assets across random services. Enforces a clean DataModel hierarchy (controllers directly in ReplicatedStorage.Controllers), ServerStorage → ReplicatedStorage on-demand asset streaming, RemoteEvent anti-exploit validation, and strict Luau const vs local conventions.",
    ctaBrowse: "Inspect & Copy Skills",
    ctaArch: "Explore Hierarchy",
    installTitle: "Install Into Your AI Agent",
    installHint: "Compatible with Antigravity, Claude Code, Cursor, Codex, and Gemini CLI.",
    overviewTitle: "Skill Catalog & English Explanations",
    overviewSubtitle:
      "Clear English breakdown of what each skill enforces, why it prevents common Roblox bugs/exploits, and its core rules.",
    archTitle: "Canonical DataModel Hierarchy (Zero Drift)",
    archSubtitle:
      "Select any node on the left to inspect the exact placement rules enforced whenever an AI edits your Roblox Studio place.",
    securityTitle: "Anti-Exploit Defense: ServerStorage Streaming & RemoteEvent Hardening",
    securitySubtitle:
      "Two core defensive layers: keep uncalled assets locked inside ServerStorage, and validate every RemoteEvent payload on the server.",
    secSteps: [
      {
        step: "01",
        title: "Store Master Assets in ServerStorage.Assets",
        text: "Keep sensitive models, weapons, maps, and VFX inside ServerStorage.Assets where connected clients have zero read access.",
      },
      {
        step: "02",
        title: "Stream Only Active Assets",
        text: "AssetLoaderService clones only currently needed assets to ReplicatedStorage.Assets and destroys them once ReleaseAsset is called.",
      },
      {
        step: "03",
        title: "Validate Every Argument as unknown",
        text: "All OnServerEvent parameters after player are typed unknown and checked with RemoteValidator (math.isfinite, utf8.len, IsDescendantOf).",
      },
      {
        step: "04",
        title: "Rate Limit & Server Authority",
        text: "Clients only send intent (e.g. itemId), never prices or damage. Enforce per-player os.clock() cooldowns and clear state on PlayerRemoving.",
      },
    ],
    luauTitle: "Understanding & Applying `const` vs `local` in Luau",
    luauSubtitle:
      "Our Luau skill teaches and strictly enforces the difference between immutable `const` bindings and mutable `local` state.",
    constTitle: "const — Immutable Binding",
    constPoints: [
      "Prevents reassignment after initialization—the Luau analyzer catches accidental rebinds.",
      "Always use for game:GetService(), require(), fixed instance references, and const function helpers.",
      "Pair const with table.freeze({...}) whenever config tables must be read-only.",
    ],
    localTitle: "local — Mutable Runtime State",
    localPoints: [
      "Reserved strictly for variables whose values change over time.",
      "Ideal for UI toggles (isOpen), counters, retry delays, and nullable runtime handles.",
      "Makes every script immediately scannable: readers know at a glance what mutates and what stays fixed.",
    ],
    skillsTitle: "Public Skill Files (Ready to Use & Fork)",
    skillsSubtitle:
      "The documents below are rendered directly from the skills/ directory in this repository.",
    copyBtn: "Copy Markdown",
    copiedBtn: "Copied!",
    downloadBtn: "Download",
    deployTitle: "Built for Public GitHub & Instant Vercel Deploy",
    deployText:
      "This repository pairs portable skills/ packages with a root Next.js documentation hub—push to GitHub and import directly in Vercel with zero extra configuration.",
  },
} as const;
