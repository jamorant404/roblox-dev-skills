export type Lang = "en" | "id";

export type HierarchyNode = {
  id: string;
  path: string;
  label: string;
  badge: Record<Lang, string>;
  desc: Record<Lang, string>;
  rule: Record<Lang, string>;
};

export type SkillOverviewCard = {
  id: string;
  folder: string;
  title: string;
  tag: Record<Lang, string>;
  explanation: Record<Lang, string>;
  keyRules: Record<Lang, string[]>;
};

export const SKILL_OVERVIEWS: SkillOverviewCard[] = [
  {
    id: "roblox-studio-architect",
    folder: "skills/roblox-studio-architect",
    title: "Roblox Studio Architect",
    tag: {
      en: "DataModel + Anti-Dump",
      id: "DataModel + Anti-Dump",
    },
    explanation: {
      en: "Prevents AI agents from scattering scripts, UI frames, or models across random Roblox services. Every server script stays in ServerScriptService.Service, shared modules live in ReplicatedStorage.Modules, UI controllers (ShopController, IndexController) live directly inside ReplicatedStorage.Controllers, and sensitive assets are stored in ServerStorage.Assets and streamed on demand to ReplicatedStorage.Assets.",
      id: "Mencegah AI menaruh script, frame UI, atau model secara acak ke berbagai service Roblox. Seluruh script server berada di ServerScriptService.Service, modul bersama di ReplicatedStorage.Modules, controller UI (ShopController, IndexController) langsung di ReplicatedStorage.Controllers, dan asset penting disimpan di ServerStorage.Assets lalu di-stream saat dibutuhkan ke ReplicatedStorage.Assets.",
    },
    keyRules: {
      en: [
        "Put UI modules directly in ReplicatedStorage.Controllers (ShopController, IndexController)",
        "Keep StarterGui minimal: HUD.Frames.Center for center menus + PartGUI for world UI",
        "Stream only active assets from ServerStorage.Assets -> ReplicatedStorage.Assets",
      ],
      id: [
        "Taruh modul UI langsung di ReplicatedStorage.Controllers (ShopController, IndexController)",
        "Jaga StarterGui tetap ringkas: HUD.Frames.Center untuk menu tengah + PartGUI untuk UI dunia",
        "Alirkan hanya asset yang aktif dari ServerStorage.Assets -> ReplicatedStorage.Assets",
      ],
    },
  },
  {
    id: "roblox-luau-const",
    folder: "skills/roblox-luau-const",
    title: "Modern Luau: const vs local",
    tag: {
      en: "--!strict Coding Standard",
      id: "Standar Kode --!strict",
    },
    explanation: {
      en: "Teaches AI agents the exact roles of `const` and `local` in modern Luau so every generated script is predictable and self-documenting. Uses `const` (plus `table.freeze` and `const function`) for immutable bindings like services, modules, and constants, while reserving `local` strictly for mutable runtime state.",
      id: "Mengajarkan AI peran pasti `const` dan `local` di Luau modern agar setiap script konsisten dan mudah dibaca. Menggunakan `const` (serta `table.freeze` dan `const function`) untuk binding tetap seperti service, modul, dan konstanta, sedangkan `local` khusus untuk state runtime yang berubah.",
    },
    keyRules: {
      en: [
        "Use `const` for game:GetService(), require(), frozen configs, and helper functions",
        "Use `local` only for variables that are reassigned (isOpen, counters, timers)",
        "Always pair `const` config tables with `table.freeze(...)` to lock values",
      ],
      id: [
        "Gunakan `const` untuk game:GetService(), require(), config frozen, dan fungsi helper",
        "Gunakan `local` khusus untuk variabel yang diubah nilainya (isOpen, counter, timer)",
        "Selalu pasangkan tabel config `const` dengan `table.freeze(...)` agar nilainya terkunci",
      ],
    },
  },
  {
    id: "roblox-remote-security",
    folder: "skills/roblox-remote-security",
    title: "RemoteEvent Anti-Exploit Security",
    tag: {
      en: "Server Authority",
      id: "Otoritas Server",
    },
    explanation: {
      en: "Hardens RemoteEvent and RemoteFunction pipelines against client exploiters who can fire arbitrary payloads at any rate. Enforces server-authoritative pricing/damage/rewards, `unknown` argument validation (NaN, infinity, UTF-8, spoofed instances), per-player rate limiting, and PlayerRemoving memory cleanup.",
      id: "Mengamankan jalur RemoteEvent dan RemoteFunction dari exploiter client yang bisa mengirim payload sembarang dengan kecepatan tinggi. Menegakkan otoritas server untuk harga/damage/hadiah, validasi argumen `unknown` (NaN, infinity, UTF-8, instance palsu), rate limit per-player, dan pembersihan memori di PlayerRemoving.",
    },
    keyRules: {
      en: [
        "Clients only send intent (itemId); server computes cost, damage, and rewards",
        "Type every OnServerEvent parameter after `player` as `unknown` and validate it",
        "Rate-limit every remote with os.clock() and clean up keys on PlayerRemoving",
      ],
      id: [
        "Client hanya mengirim niat/aksi (itemId); server yang menghitung harga, damage, dan hadiah",
        "Beri tipe `unknown` untuk setiap parameter OnServerEvent setelah `player` lalu validasi",
        "Terapkan rate limit di setiap remote dengan os.clock() dan bersihkan key saat PlayerRemoving",
      ],
    },
  },
];

export const HIERARCHY_NODES: HierarchyNode[] = [
  {
    id: "rs-assets",
    path: "game.ReplicatedStorage.Assets",
    label: "ReplicatedStorage.Assets",
    badge: { en: "Runtime Only", id: "Khusus Runtime" },
    desc: {
      en: "Holds only active assets dynamically requested from ServerStorage.Assets at runtime. Never dump your entire static asset catalog here.",
      id: "Hanya menampung asset yang sedang aktif dipanggil dari ServerStorage.Assets saat game berjalan. Jangan menaruh seluruh katalog asset secara statis di sini.",
    },
    rule: {
      en: "Populated and cleaned up dynamically by ServerScriptService.Service.AssetLoaderService.",
      id: "Diisi dan dibersihkan otomatis oleh ServerScriptService.Service.AssetLoaderService.",
    },
  },
  {
    id: "rs-controllers",
    path: "game.ReplicatedStorage.Controllers",
    label: "ReplicatedStorage.Controllers",
    badge: { en: "Direct UI Modules", id: "Modul UI Langsung" },
    desc: {
      en: "Holds all UI ModuleScript controllers directly inside ReplicatedStorage.Controllers (e.g. ShopController, IndexController) with no extra nesting. Each module name maps 1-to-1 with a frame inside HUD.Frames.Center.",
      id: "Menyimpan seluruh ModuleScript controller UI langsung di dalam ReplicatedStorage.Controllers (mis. ShopController, IndexController) tanpa subfolder tambahan. Nama modul sinkron 1-to-1 dengan frame di HUD.Frames.Center.",
    },
    rule: {
      en: "Bootstrapped directly by StarterPlayerScripts.ClientMain.",
      id: "Diinisialisasi langsung oleh StarterPlayerScripts.ClientMain.",
    },
  },
  {
    id: "rs-modules",
    path: "game.ReplicatedStorage.Modules",
    label: "ReplicatedStorage.Modules",
    badge: { en: "Shared + Remotes", id: "Shared + Remotes" },
    desc: {
      en: "Shared modules used by both server and client: frozen configs (AssetConfig), typed Remotes registry, Luau types, and pure helpers.",
      id: "Modul bersama untuk server dan client: konfigurasi frozen (AssetConfig), registri Remotes bertipe, tipe Luau, dan helper murni.",
    },
    rule: {
      en: "Use const + table.freeze for configuration tables and centralized RemoteEvent registries.",
      id: "Gunakan const + table.freeze untuk tabel konfigurasi dan registri RemoteEvent terpusat.",
    },
  },
  {
    id: "sss-service",
    path: "game.ServerScriptService.Service",
    label: "ServerScriptService.Service",
    badge: { en: "Server Authority", id: "Otoritas Server" },
    desc: {
      en: "Central hub for all server-authoritative logic (Main, AssetLoaderService, RemoteValidator, ShopService). All RemoteEvent validation and asset streaming originate here.",
      id: "Pusat seluruh logika otoritatif server (Main, AssetLoaderService, RemoteValidator, ShopService). Semua validasi RemoteEvent dan streaming asset berasal dari sini.",
    },
    rule: {
      en: "Main bootstraps every service ModuleScript cleanly in order (Init then Start).",
      id: "Main memuat setiap ModuleScript service secara berurutan (Init lalu Start).",
    },
  },
  {
    id: "ss-assets",
    path: "game.ServerStorage.Assets",
    label: "ServerStorage.Assets",
    badge: { en: "Anti-Exploit Vault", id: "Brankas Anti-Exploit" },
    desc: {
      en: "Protected master vault for sensitive assets (Models, Weapons, Maps, VFX). Connected clients and exploiters cannot inspect ServerStorage.",
      id: "Brankas utama yang aman untuk asset penting (Models, Weapons, Maps, VFX). Client dan exploiter tidak dapat membaca isi ServerStorage.",
    },
    rule: {
      en: "Server scripts clone only requested assets to ReplicatedStorage.Assets and destroy replicas when released.",
      id: "Script server hanya meng-clone asset yang diminta ke ReplicatedStorage.Assets dan menghapus salinannya saat dilepas.",
    },
  },
  {
    id: "sg-hud-center",
    path: "game.StarterGui.HUD.Frames.Center",
    label: "StarterGui.HUD.Frames.Center",
    badge: { en: "Center Menus", id: "Menu Tengah" },
    desc: {
      en: "Dedicated container for centered modal menu frames such as Shop, Index, Inventory, and Settings to keep StarterGui clean.",
      id: "Wadah khusus frame menu di tengah layar seperti Shop, Index, Inventory, dan Settings agar struktur StarterGui tetap bersih.",
    },
    rule: {
      en: "Every menu frame here pairs directly with ReplicatedStorage.Controllers.<Menu>Controller.",
      id: "Setiap frame menu di sini langsung berpasangan dengan ReplicatedStorage.Controllers.<Menu>Controller.",
    },
  },
  {
    id: "sg-partgui",
    path: "game.StarterGui.PartGUI",
    label: "StarterGui.PartGUI",
    badge: { en: "World UI", id: "UI Dunia" },
    desc: {
      en: "Dedicated container for SurfaceGui and BillboardGui instances adorned to world parts, keeping them separated from the main HUD.",
      id: "Wadah terpisah untuk SurfaceGui dan BillboardGui yang menempel ke objek dunia agar tidak bercampur dengan HUD utama.",
    },
    rule: {
      en: "Never mix BillboardGui/SurfaceGui instances inside the main HUD ScreenGui.",
      id: "Jangan campurkan instance BillboardGui/SurfaceGui ke dalam ScreenGui HUD utama.",
    },
  },
];

export const COPY = {
  en: {
    navTitle: "Roblox Dev Skills",
    navSubtitle: "MCP Architect • Luau const/local • Remote Security",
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
    overviewSectionTag: "Skill Documentation",
    overviewTitle: "Skill Catalog & Explanations",
    overviewSubtitle:
      "Clear breakdown of what each skill enforces, why it prevents common Roblox exploits and messy architectures, and its core rules.",
    archSectionTag: "DataModel",
    archTitle: "Canonical DataModel Hierarchy (Zero Drift)",
    archSubtitle:
      "Select any node on the left to inspect the exact placement rules enforced whenever an AI edits your Roblox Studio place.",
    aiRuleLabel: "AI Rule",
    pairingTitle: "Direct 1-to-1 Controllers Pairing",
    securitySectionTag: "Asset & Remote Security",
    securityTitle: "Anti-Exploit Defense: ServerStorage Streaming & RemoteEvent Hardening",
    securitySubtitle:
      "Two core defensive layers: keep uncalled assets locked inside ServerStorage, and validate every RemoteEvent payload on the server.",
    secStepPrefix: "STEP",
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
    luauSectionTag: "Modern Luau",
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
    summaryLabel: "Summary",
    copyBtn: "Copy",
    copyMarkdownBtn: "Copy Markdown",
    copiedBtn: "Copied!",
    downloadBtn: "Download",
    deployTitle: "Built for Public GitHub & Instant Vercel Deploy",
    deployText:
      "This repository pairs portable skills/ packages with a root Next.js documentation hub—push to GitHub and import directly in Vercel with zero extra configuration.",
    footerLicense: "MIT License • Roblox Studio MCP Public Skill Hub",
  },
  id: {
    navTitle: "Skill Roblox Studio",
    navSubtitle: "Arsitektur MCP • Luau const/local • Keamanan Remote",
    navOverview: "Penjelasan Skill",
    navArch: "Struktur Studio",
    navSecurity: "Asset & Remote",
    navLuau: "const vs local",
    navSkills: "File Skill",
    heroBadge: "Open Source • Roblox Studio MCP • Luau Strict",
    heroTitle: "AI Skill untuk Roblox Studio yang Rapi, Aman & Terstruktur",
    heroSubtitle:
      "Cegah AI menaruh script atau asset sembarangan saat mengedit Roblox Studio lewat MCP. Dilengkapi struktur DataModel baku (controller langsung di ReplicatedStorage.Controllers), proteksi asset ServerStorage → ReplicatedStorage, keamanan RemoteEvent anti-exploit, dan standar Luau const vs local.",
    ctaBrowse: "Lihat & Salin Skill",
    ctaArch: "Jelajahi Struktur",
    installTitle: "Pasang Skill ke AI Agent Kamu",
    installHint: "Mendukung Antigravity, Claude Code, Cursor, Codex, dan Gemini CLI.",
    overviewSectionTag: "Dokumentasi Skill",
    overviewTitle: "Katalog & Penjelasan Skill",
    overviewSubtitle:
      "Penjelasan lengkap fungsi setiap skill, alasan mengapa pola ini mencegah exploit dan struktur berantakan, serta aturan intinya.",
    archSectionTag: "DataModel",
    archTitle: "Struktur DataModel Baku (Anti Berantakan)",
    archSubtitle:
      "Klik tiap folder di kiri untuk melihat aturan penempatan yang wajib dipatuhi AI saat membuat atau mengedit instance di Roblox Studio.",
    aiRuleLabel: "Aturan AI",
    pairingTitle: "Sinkronisasi Langsung 1-to-1 di Controllers",
    securitySectionTag: "Keamanan Asset & Remote",
    securityTitle: "Alur Anti-Exploit: Streaming ServerStorage & Keamanan RemoteEvent",
    securitySubtitle:
      "Dua lapis pertahanan utama: asset yang belum dipanggil dikunci di ServerStorage, dan setiap payload RemoteEvent divalidasi ketat di server.",
    secStepPrefix: "LANGKAH",
    secSteps: [
      {
        step: "01",
        title: "Simpan Asset Utama di ServerStorage.Assets",
        text: "Seluruh model, senjata, map, dan VFX penting disimpan di ServerStorage.Assets. Client tidak memiliki akses baca ke ServerStorage.",
      },
      {
        step: "02",
        title: "Alirkan Hanya Asset yang Aktif",
        text: "AssetLoaderService meng-clone hanya asset yang sedang dibutuhkan ke ReplicatedStorage.Assets dan menghapusnya saat ReleaseAsset dipanggil.",
      },
      {
        step: "03",
        title: "Validasi Setiap Argumen sebagai unknown",
        text: "Seluruh parameter OnServerEvent setelah player bertipe unknown dan dicek memakai RemoteValidator (math.isfinite, utf8.len, IsDescendantOf).",
      },
      {
        step: "04",
        title: "Rate Limit & Otoritas Server",
        text: "Client hanya mengirim niat aksi (mis. itemId), bukan harga atau damage. Terapkan cooldown per-player dengan os.clock() dan bersihkan di PlayerRemoving.",
      },
    ],
    luauSectionTag: "Luau Modern",
    luauTitle: "Pengertian & Penggunaan `const` vs `local` di Luau",
    luauSubtitle:
      "Skill Luau kami membedakan fungsi `const` dan `local` secara disiplin pada setiap script `--!strict`.",
    constTitle: "const — Binding Tetap (Immutable)",
    constPoints: [
      "Tidak bisa di-assign ulang setelah dideklarasikan.",
      "Wajib untuk game:GetService(), require(), referensi folder/UI tetap, dan const function.",
      "Untuk tabel config yang benar-benar terkunci, gabungkan const dengan table.freeze({...}).",
    ],
    localTitle: "local — Variabel Berubah (Mutable State)",
    localPoints: [
      "Digunakan khusus untuk nilai yang memang berubah saat runtime.",
      "Contoh: status UI (isOpen), penghitung (count, coins), timer retry, dan handle sementara.",
      "Memudahkan pembaca kode langsung tahu mana konstanta/dependency dan mana state dinamis.",
    ],
    skillsTitle: "File Skill Publik (Siap Pakai & Fork)",
    skillsSubtitle:
      "Dokumen di bawah ini dibaca langsung dari folder skills/ pada repository ini.",
    summaryLabel: "Ringkasan",
    copyBtn: "Salin",
    copyMarkdownBtn: "Salin Markdown",
    copiedBtn: "Tersalin!",
    downloadBtn: "Unduh",
    deployTitle: "Siap untuk GitHub Publik & Deploy Vercel",
    deployText:
      "Repo ini menggabungkan paket skills/ portabel dan website dokumentasi Next.js di root—cukup push ke GitHub dan import ke Vercel.",
    footerLicense: "Lisensi MIT • Hub Skill Publik Roblox Studio MCP",
  },
} as const;
