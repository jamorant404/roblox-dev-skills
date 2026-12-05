import fs from "node:fs";
import path from "node:path";

export type SkillDocument = {
  id: string;
  skillKey: "architect" | "luau" | "remote";
  title: string;
  filename: string;
  installPath: string;
  englishSummary: string;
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
      englishSummary:
        "Enforces a strict DataModel folder layout (ReplicatedStorage.Assets, ReplicatedStorage.Controllers, ReplicatedStorage.Modules, ServerScriptService.Service, ServerStorage.Assets, StarterGui.HUD.Frames.Center, StarterGui.PartGUI) and streams assets on demand from ServerStorage to ReplicatedStorage to prevent client asset dumping.",
      content: readSkillFile("skills/roblox-studio-architect/SKILL.md"),
    },
    {
      id: "architect-templates",
      skillKey: "architect",
      title: "roblox-studio-architect / templates.md",
      filename: "templates.md",
      installPath: "skills/roblox-studio-architect/references/templates.md",
      englishSummary:
        "Ready-to-use strict Luau templates for AssetLoaderService, Main server bootstrapper, ClientMain controller loader, and ShopController directly under ReplicatedStorage.Controllers.",
      content: readSkillFile("skills/roblox-studio-architect/references/templates.md"),
    },
    {
      id: "luau-skill",
      skillKey: "luau",
      title: "roblox-luau-const / SKILL.md",
      filename: "SKILL.md",
      installPath: "skills/roblox-luau-const/SKILL.md",
      englishSummary:
        "Defines the exact difference between immutable `const` bindings (paired with `table.freeze` and `const function`) and mutable `local` state variables in modern `--!strict` Roblox Luau.",
      content: readSkillFile("skills/roblox-luau-const/SKILL.md"),
    },
    {
      id: "luau-reference",
      skillKey: "luau",
      title: "roblox-luau-const / local-vs-const.md",
      filename: "local-vs-const.md",
      installPath: "skills/roblox-luau-const/references/local-vs-const.md",
      englishSummary:
        "Bilingual deep-dive covering lexical scoping, optional narrowing with `const`, `pcall` multi-return patterns, and a pre-commit checklist for `const` vs `local`.",
      content: readSkillFile("skills/roblox-luau-const/references/local-vs-const.md"),
    },
    {
      id: "remote-skill",
      skillKey: "remote",
      title: "roblox-remote-security / SKILL.md",
      filename: "SKILL.md",
      installPath: "skills/roblox-remote-security/SKILL.md",
      englishSummary:
        "Protects RemoteEvent and RemoteFunction handlers from client exploits: treats all client inputs as `unknown`, rejects NaN/infinity and spoofed instances, enforces per-player rate limits, and keeps all calculations server-authoritative.",
      content: readSkillFile("skills/roblox-remote-security/SKILL.md"),
    },
    {
      id: "remote-patterns",
      skillKey: "remote",
      title: "roblox-remote-security / remote-patterns.md",
      filename: "remote-patterns.md",
      installPath: "skills/roblox-remote-security/references/remote-patterns.md",
      englishSummary:
        "Production-ready Luau patterns for a centralized typed Remotes registry in ReplicatedStorage.Modules.Remotes and a hardened Shop purchase OnServerEvent handler in ServerScriptService.Service.",
      content: readSkillFile("skills/roblox-remote-security/references/remote-patterns.md"),
    },
  ];
}
