# Skill Roblox Studio — AI Architect, Modern Luau (`const` / `local`) & RemoteEvent Security

Public AI skills for **Roblox Studio MCP**, **Modern Strict Luau**, and **RemoteEvent Anti-Exploit Security**, paired with a black-and-white (yellow headings) Next.js documentation website ready for **Vercel**.

---

## What's Inside

### 1. `skills/roblox-studio-architect`
Enforces a strict, predictable Roblox DataModel layout so AI agents never scatter scripts or assets randomly:

```text
game
├── ReplicatedStorage
│   ├── Assets                       -- Runtime-streamed active assets ONLY
│   ├── Controllers                  -- Direct UI controllers (ShopController, IndexController, ...)
│   └── Modules                      -- Shared frozen configs, typed Remotes, utilities
├── ServerScriptService
│   └── Service                      -- Server entry (Main) + services (AssetLoaderService, RemoteValidator)
├── ServerStorage
│   └── Assets                       -- Master vault (Models, Weapons, Maps, VFX) hidden from clients
├── StarterGui
│   ├── HUD.Frames.Center            -- Centered modal menus (Shop, Index, ...)
│   └── PartGUI                      -- SurfaceGui / BillboardGui container
└── StarterPlayer.StarterPlayerScripts
    └── ClientMain                   -- Discovers & initializes ReplicatedStorage.Controllers
```

**Anti-Exploit Asset Flow (`ServerStorage.Assets` → `ReplicatedStorage.Assets`)**:
- Keep all important/sensitive assets inside `ServerStorage.Assets` (inaccessible to clients/exploiters).
- At runtime, `ServerScriptService.Service.AssetLoaderService` clones only requested assets to `ReplicatedStorage.Assets` with reference counting (`RequestAsset`) and destroys them when no longer needed (`ReleaseAsset`).

### 2. `skills/roblox-luau-const`
Defines and enforces modern strict Luau variable discipline:
- **`const`** — immutable binding for `game:GetService(...)`, `require(...)`, fixed instance references, `table.freeze(...)` configs, and `const function` helpers.
- **`local`** — mutable runtime state (`isOpen`, counters, timers, nullable handles).

### 3. `skills/roblox-remote-security`
Protects `RemoteEvent` and `RemoteFunction` endpoints against client exploits:
- Clients send **intent** only; server computes prices, damage, and rewards.
- Every parameter after `player` is typed `unknown` and checked with `RemoteValidator` (`math.isfinite`, `utf8.len`, `IsDescendantOf`).
- Per-player rate limiting via `os.clock()` and cleanup on `Players.PlayerRemoving`.

---

## Install Skills Locally

### Via `npx skills` (if published on GitHub)
```bash
npx skills add <your-github-username>/roblox-dev-skills
```

### Via Included Installers
- **Windows PowerShell:**
  ```powershell
  .\scripts\install.ps1 -Target antigravity   # or claude | project
  ```
- **macOS / Linux:**
  ```bash
  ./scripts/install.sh antigravity            # or claude | project
  ```

---

## Run Website Locally & Deploy to Vercel

```bash
npm install
npm run dev
```

To deploy publicly:
1. Push this repository to **GitHub** (public repo).
2. Import the repository in **Vercel** (`Framework Preset: Next.js`, root directory `./`).
3. Deploy — `src/lib/skills.ts` automatically bundles and serves the `skills/` markdown docs.
