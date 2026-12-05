import fs from "node:fs";
import path from "node:path";

export type SkillDocument = {
  id: string;
  skillKey: "architect" | "luau" | "remote";
  title: string;
  filename: string;
  installPath: string;
  summary: {
    en: string;
    id: string;
  };
  content: string;
};

function readSkillFile(relativePath: string): string {
  const fullPath = path.join(process.cwd(), relativePath);
  return fs.readFileSync(fullPath, "utf8");
}

export function loadPublicSkills(): SkillDocument[] {
  return [
    {
      id: "architect-skill",
      skillKey: "architect",
      title: "roblox-studio-architect / SKILL.md",
      filename: "SKILL.md",
      installPath: "skills/roblox-studio-architect/SKILL.md",
      summary: {
        en: "Enforces a strict DataModel folder layout (ReplicatedStorage.Assets, ReplicatedStorage.Controllers, ReplicatedStorage.Modules, ServerScriptService.Service, ServerStorage.Assets, StarterGui.HUD.Frames.Center, StarterGui.PartGUI) and streams assets on demand from ServerStorage to ReplicatedStorage to prevent client asset dumping.",
        id: "Mengunci struktur folder DataModel baku (ReplicatedStorage.Assets, ReplicatedStorage.Controllers, ReplicatedStorage.Modules, ServerScriptService.Service, ServerStorage.Assets, StarterGui.HUD.Frames.Center, StarterGui.PartGUI) serta mengalirkan asset secara dinamis dari ServerStorage ke ReplicatedStorage untuk mencegah pencurian asset oleh client.",
      },
      content: readSkillFile("skills/roblox-studio-architect/SKILL.md"),
    },
    {
      id: "architect-templates",
      skillKey: "architect",
      title: "roblox-studio-architect / templates.md",
      filename: "templates.md",
      installPath: "skills/roblox-studio-architect/references/templates.md",
      summary: {
        en: "Ready-to-use strict Luau templates for AssetLoaderService, Main server bootstrapper, ClientMain controller loader, and ShopController directly under ReplicatedStorage.Controllers.",
        id: "Template Luau strict siap pakai untuk AssetLoaderService, bootstrapper server Main, loader ClientMain, dan ShopController langsung di bawah ReplicatedStorage.Controllers.",
      },
      content: readSkillFile("skills/roblox-studio-architect/references/templates.md"),
    },
    {
      id: "luau-skill",
      skillKey: "luau",
      title: "roblox-luau-const / SKILL.md",
      filename: "SKILL.md",
      installPath: "skills/roblox-luau-const/SKILL.md",
      summary: {
        en: "Defines the exact difference between immutable `const` bindings (paired with `table.freeze` and `const function`) and mutable `local` state variables in modern `--!strict` Roblox Luau.",
        id: "Menjelaskan perbedaan tepat antara binding tetap `const` (dipasangkan dengan `table.freeze` dan `const function`) dan variabel state berubah `local` pada Luau `--!strict` modern.",
      },
      content: readSkillFile("skills/roblox-luau-const/SKILL.md"),
    },
    {
      id: "luau-reference",
      skillKey: "luau",
      title: "roblox-luau-const / local-vs-const.md",
      filename: "local-vs-const.md",
      installPath: "skills/roblox-luau-const/references/local-vs-const.md",
      summary: {
        en: "Deep-dive covering lexical scoping, optional narrowing with `const`, `pcall` multi-return patterns, and a pre-commit checklist for `const` vs `local`.",
        id: "Pembahasan mendalam tentang scoping leksikal, narrowing nilai opsional dengan `const`, pola multi-return `pcall`, dan checklist sebelum commit untuk `const` vs `local`.",
      },
      content: readSkillFile("skills/roblox-luau-const/references/local-vs-const.md"),
    },
    {
      id: "remote-skill",
      skillKey: "remote",
      title: "roblox-remote-security / SKILL.md",
      filename: "SKILL.md",
      installPath: "skills/roblox-remote-security/SKILL.md",
      summary: {
        en: "Protects RemoteEvent and RemoteFunction handlers from client exploits: treats all client inputs as `unknown`, rejects NaN/infinity and spoofed instances, enforces per-player rate limits, and keeps all calculations server-authoritative.",
        id: "Melindungi handler RemoteEvent dan RemoteFunction dari eksploitasi client: mengetik semua input client sebagai `unknown`, menolak NaN/infinity dan instance palsu, menerapkan rate limit per-player, serta menjaga semua kalkulasi otoritatif di server.",
      },
      content: readSkillFile("skills/roblox-remote-security/SKILL.md"),
    },
    {
      id: "remote-patterns",
      skillKey: "remote",
      title: "roblox-remote-security / remote-patterns.md",
      filename: "remote-patterns.md",
      installPath: "skills/roblox-remote-security/references/remote-patterns.md",
      summary: {
        en: "Production-ready Luau patterns for a centralized typed Remotes registry in ReplicatedStorage.Modules.Remotes and a hardened Shop purchase OnServerEvent handler in ServerScriptService.Service.",
        id: "Pola Luau siap produksi untuk registri Remotes terpusat di ReplicatedStorage.Modules.Remotes dan handler OnServerEvent pembelian Shop yang aman di ServerScriptService.Service.",
      },
      content: readSkillFile("skills/roblox-remote-security/references/remote-patterns.md"),
    },
  ];
}
