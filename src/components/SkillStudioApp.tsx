"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  FolderTree,
  Code2,
  Copy,
  Check,
  Download,
  Terminal,
  Layers,
  Lock,
  Sparkles,
  ArrowRight,
  Languages,
  Github,
  BookOpen,
} from "lucide-react";
import { COPY, HIERARCHY_NODES, SKILL_OVERVIEWS, type Lang } from "@/lib/i18n";
import type { SkillDocument } from "@/lib/skills";

const LUAU_EXAMPLE = `--!strict
-- game.ReplicatedStorage.Controllers.ShopController
const ReplicatedStorage = game:GetService("ReplicatedStorage")
const TweenService = game:GetService("TweenService")

const SHOP_CONFIG = table.freeze({
	FrameName = "Shop",
	AnimationSeconds = 0.2,
})

local shopFrame: GuiObject? = nil
local isOpen: boolean = false
local openCount: number = 0

const function animateVisibility(frame: GuiObject, visible: boolean): ()
	frame.Visible = visible
	const tweenInfo = TweenInfo.new(SHOP_CONFIG.AnimationSeconds, Enum.EasingStyle.Quad)
	const goal = { BackgroundTransparency = if visible then 0.05 else 1 }
	TweenService:Create(frame, tweenInfo, goal):Play()
end

const ShopController = {}

function ShopController.Init(centerRoot: Instance): ()
	const found = centerRoot:FindFirstChild(SHOP_CONFIG.FrameName)
	if found and found:IsA("GuiObject") then
		shopFrame = found
		found.Visible = false
	end
end

function ShopController.Toggle(): ()
	const frame = shopFrame
	if not frame then
		return
	end
	isOpen = not isOpen
	if isOpen then
		openCount += 1
	end
	animateVisibility(frame, isOpen)
end

return ShopController`;

type Props = {
  skills: SkillDocument[];
};

export default function SkillStudioApp({ skills }: Props) {
  const [lang, setLang] = useState<Lang>("en");
  const [selectedNodeId, setSelectedNodeId] = useState<string>(HIERARCHY_NODES[0].id);
  const [activeSkillId, setActiveSkillId] = useState<string>(skills[0]?.id ?? "");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [installTab, setInstallTab] = useState<"npx" | "ps1" | "sh">("npx");

  const t = COPY[lang];
  const selectedNode =
    HIERARCHY_NODES.find((node) => node.id === selectedNodeId) ?? HIERARCHY_NODES[0];
  const activeSkill = skills.find((s) => s.id === activeSkillId) ?? skills[0];

  const installCommand =
    installTab === "npx"
      ? "npx skills add jamorant404/roblox-dev-skills"
      : installTab === "ps1"
        ? "irm https://raw.githubusercontent.com/jamorant404/roblox-dev-skills/main/scripts/install.ps1 | iex"
        : "curl -fsSL https://raw.githubusercontent.com/jamorant404/roblox-dev-skills/main/scripts/install.sh | bash";

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      window.setTimeout(() => setCopiedId((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const downloadMarkdown = (doc: SkillDocument) => {
    const blob = new Blob([doc.content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = doc.filename;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-black text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-neutral-800/80 bg-black/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-950 text-yellow-400 shadow-inner">
              <Layers className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold tracking-tight text-yellow-400">
                {t.navTitle}
              </p>
              <p className="hidden truncate text-[11px] text-neutral-400 sm:block">
                {t.navSubtitle}
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-neutral-300 md:flex">
            <a href="#overview" className="transition-colors duration-200 hover:text-yellow-400">
              {t.navOverview}
            </a>
            <a
              href="#architecture"
              className="transition-colors duration-200 hover:text-yellow-400"
            >
              {t.navArch}
            </a>
            <a href="#security" className="transition-colors duration-200 hover:text-yellow-400">
              {t.navSecurity}
            </a>
            <a href="#luau" className="transition-colors duration-200 hover:text-yellow-400">
              {t.navLuau}
            </a>
            <a href="#skills" className="transition-colors duration-200 hover:text-yellow-400">
              {t.navSkills}
            </a>
            <Link href="/video" className="transition-colors duration-200 hover:text-yellow-400">
              60s Video
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "id" : "en")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-950 px-3 py-1.5 text-xs font-medium text-white transition-all duration-200 hover:border-yellow-400/70 hover:text-yellow-400 active:scale-95"
              aria-label="Switch language"
            >
              <Languages className="h-3.5 w-3.5 text-yellow-400" />
              <span>{lang === "en" ? "EN / ID" : "ID / EN"}</span>
            </button>
            <a
              href="https://github.com/jamorant404/roblox-dev-skills"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-950 px-3 py-1.5 text-xs font-medium text-white transition-all duration-200 hover:border-yellow-400/70 hover:text-yellow-400 active:scale-95"
            >
              <Github className="h-3.5 w-3.5 text-yellow-400" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-grid-pattern relative overflow-hidden border-b border-neutral-800/80">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-950/90 px-3.5 py-1.5 text-[11px] font-medium text-neutral-200 sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-yellow-400" />
              <span className="truncate">{t.heroBadge}</span>
            </span>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-yellow-400 sm:text-5xl sm:leading-[1.12]">
              {t.heroTitle}
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:mt-5 sm:text-lg">
              {t.heroSubtitle}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#skills"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black transition-all duration-200 hover:-translate-y-0.5 hover:bg-yellow-400 active:translate-y-0"
              >
                {t.ctaBrowse}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#architecture"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-neutral-800 bg-neutral-950/90 px-5 py-3 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-yellow-400/70 hover:text-yellow-400 active:translate-y-0"
              >
                {t.ctaArch}
              </a>
            </div>
          </div>

          {/* Quick Install Box */}
          <div className="mt-10 rounded-3xl border border-neutral-800/90 bg-gradient-to-b from-neutral-900/60 to-neutral-950 p-4 shadow-2xl shadow-black/60 sm:mt-12 sm:p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <h2 className="flex items-center gap-2 text-sm font-bold text-yellow-400">
                  <Terminal className="h-4 w-4 shrink-0 text-yellow-400" />
                  <span>{t.installTitle}</span>
                </h2>
                <p className="mt-0.5 text-xs text-neutral-400">{t.installHint}</p>
              </div>
              <div className="flex flex-wrap rounded-xl border border-neutral-800 bg-black p-1 text-xs">
                {(
                  [
                    { id: "npx", label: "npx skills" },
                    { id: "ps1", label: "Windows PS" },
                    { id: "sh", label: "macOS / Linux" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setInstallTab(tab.id)}
                    className={`flex-1 whitespace-nowrap rounded-lg px-2.5 py-1.5 font-medium transition-all duration-200 sm:flex-none ${
                      installTab === tab.id
                        ? "bg-white text-black shadow-sm"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3 flex flex-col gap-2.5 rounded-2xl border border-neutral-800 bg-black p-3 sm:flex-row sm:items-center sm:justify-between sm:px-4 sm:py-3">
              <code className="min-w-0 overflow-x-auto whitespace-nowrap text-xs text-neutral-100 sm:text-sm">
                {installCommand}
              </code>
              <button
                type="button"
                onClick={() => copyText("install-cmd", installCommand)}
                className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-xl border border-neutral-800 bg-neutral-950 px-3.5 py-2 text-xs font-medium text-white transition-all duration-200 hover:border-yellow-400/70 hover:text-yellow-400 active:scale-95 sm:w-auto sm:py-1.5"
              >
                {copiedId === "install-cmd" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-yellow-400" />
                    <span>{t.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{t.copyBtn}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Skill Catalog & Explanations */}
      <section id="overview" className="border-b border-neutral-800/80 bg-neutral-950/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
              <BookOpen className="h-4 w-4 text-yellow-400" />
              <span>{t.overviewSectionTag}</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold text-yellow-400 sm:text-3xl">
              {t.overviewTitle}
            </h2>
            <p className="mt-2 text-sm text-neutral-300 sm:text-base">{t.overviewSubtitle}</p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_OVERVIEWS.map((card) => (
              <article
                key={card.id}
                className="flex min-w-0 flex-col justify-between rounded-3xl border border-neutral-800/90 bg-gradient-to-b from-neutral-950 to-black p-5 transition-all duration-300 hover:-translate-y-1 hover:border-neutral-600 sm:p-6"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="whitespace-nowrap rounded-full border border-neutral-700 bg-neutral-950 px-3 py-1 text-[11px] font-medium text-neutral-200">
                      {card.tag[lang]}
                    </span>
                  </div>
                  <code className="mt-3 block truncate text-xs text-neutral-400">
                    {card.folder}
                  </code>
                  <h3 className="mt-2 text-xl font-bold text-yellow-400">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-200">
                    {card.explanation[lang]}
                  </p>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-neutral-800/80 pt-4 text-xs leading-relaxed text-neutral-300">
                  {card.keyRules[lang].map((rule) => (
                    <li key={rule} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" />
                      <span className="min-w-0 break-words">{rule}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Explorer */}
      <section id="architecture" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
            <FolderTree className="h-4 w-4 text-yellow-400" />
            <span>{t.archSectionTag}</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold text-yellow-400 sm:text-3xl">{t.archTitle}</h2>
          <p className="mt-2 text-sm text-neutral-400 sm:text-base">{t.archSubtitle}</p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-2.5 lg:col-span-6">
            {HIERARCHY_NODES.map((node) => {
              const active = node.id === selectedNode.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`flex w-full min-w-0 items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 ${
                    active
                      ? "border-yellow-400/90 bg-neutral-950 shadow-[0_0_24px_-12px_rgba(250,204,21,0.35)]"
                      : "border-neutral-800/90 bg-neutral-950/60 hover:border-neutral-600 hover:bg-neutral-950"
                  }`}
                >
                  <code className="min-w-0 truncate text-xs font-medium text-white sm:text-sm">
                    {node.label}
                  </code>
                  <span className="shrink-0 whitespace-nowrap rounded-full border border-neutral-700 bg-black px-2.5 py-0.5 text-[11px] font-medium text-neutral-200">
                    {node.badge[lang]}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            key={selectedNode.id}
            className="animate-panel flex min-w-0 flex-col justify-between rounded-3xl border border-neutral-800/90 bg-gradient-to-b from-neutral-950 to-black p-5 sm:p-6 lg:col-span-6"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="whitespace-nowrap rounded-full border border-neutral-700 bg-black px-3 py-0.5 text-xs font-medium text-white">
                  {selectedNode.badge[lang]}
                </span>
                <code className="break-all text-xs text-neutral-400">{selectedNode.path}</code>
              </div>

              <h3 className="mt-4 break-words text-xl font-bold text-yellow-400">
                {selectedNode.label}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-200">
                {selectedNode.desc[lang]}
              </p>

              <div className="mt-5 rounded-2xl border border-neutral-800 bg-black/90 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-yellow-400">
                  {t.aiRuleLabel}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-200">
                  {selectedNode.rule[lang]}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-neutral-800 bg-black/90 p-4 text-xs text-neutral-300">
              <p className="font-bold text-yellow-400">{t.pairingTitle}</p>
              <p className="mt-1.5 break-all font-mono text-[11px] text-neutral-200">
                StarterGui.HUD.Frames.Center.Shop ↔ ReplicatedStorage.Controllers.ShopController
              </p>
              <p className="mt-1 break-all font-mono text-[11px] text-neutral-200">
                StarterGui.HUD.Frames.Center.Index ↔ ReplicatedStorage.Controllers.IndexController
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Anti-Exploit Streaming + RemoteEvent Security */}
      <section id="security" className="border-y border-neutral-800/80 bg-neutral-950/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
              <ShieldCheck className="h-4 w-4 text-yellow-400" />
              <span>{t.securitySectionTag}</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold text-yellow-400 sm:text-3xl">
              {t.securityTitle}
            </h2>
            <p className="mt-2 text-sm text-neutral-300 sm:text-base">{t.securitySubtitle}</p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.secSteps.map((item) => (
              <div
                key={item.step}
                className="min-w-0 rounded-3xl border border-neutral-800/90 bg-gradient-to-b from-neutral-950 to-black p-5 transition-all duration-300 hover:-translate-y-1 hover:border-neutral-600"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-yellow-400">
                    {t.secStepPrefix} {item.step}
                  </span>
                  <Lock className="h-4 w-4 text-neutral-500" />
                </div>
                <h3 className="mt-3 text-base font-bold text-yellow-400">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-neutral-300 sm:text-sm">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Luau local vs const */}
      <section id="luau" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
            <Code2 className="h-4 w-4 text-yellow-400" />
            <span>{t.luauSectionTag}</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold text-yellow-400 sm:text-3xl">{t.luauTitle}</h2>
          <p className="mt-2 text-sm text-neutral-300 sm:text-base">{t.luauSubtitle}</p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="min-w-0 rounded-3xl border border-neutral-800/90 bg-gradient-to-b from-neutral-950 to-black p-5 transition-all duration-300 hover:border-neutral-600 sm:p-6">
            <div className="inline-flex rounded-xl border border-neutral-700 bg-black px-3 py-1 font-mono text-xs font-semibold text-white">
              const
            </div>
            <h3 className="mt-3 text-lg font-bold text-yellow-400">{t.constTitle}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-200">
              {t.constPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" />
                  <span className="min-w-0 break-words">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 rounded-3xl border border-neutral-800/90 bg-gradient-to-b from-neutral-950 to-black p-5 transition-all duration-300 hover:border-neutral-600 sm:p-6">
            <div className="inline-flex rounded-xl border border-neutral-700 bg-black px-3 py-1 font-mono text-xs font-semibold text-white">
              local
            </div>
            <h3 className="mt-3 text-lg font-bold text-yellow-400">{t.localTitle}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-200">
              {t.localPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" />
                  <span className="min-w-0 break-words">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl border border-neutral-800/90 bg-neutral-950">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800 px-4 py-3">
            <code className="min-w-0 break-all text-xs text-neutral-300">
              ReplicatedStorage.Controllers.ShopController
            </code>
            <button
              type="button"
              onClick={() => copyText("luau-example", LUAU_EXAMPLE)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-neutral-700 bg-black px-3 py-1.5 text-xs text-white transition-all duration-200 hover:border-yellow-400/70 hover:text-yellow-400 active:scale-95"
            >
              {copiedId === "luau-example" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-yellow-400" />
                  <span>{t.copiedBtn}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{t.copyBtn}</span>
                </>
              )}
            </button>
          </div>
          <pre className="max-w-full overflow-x-auto bg-black p-4 text-xs leading-relaxed text-neutral-200 sm:p-5">
            <code>{LUAU_EXAMPLE}</code>
          </pre>
        </div>
      </section>

      {/* Live Skill Viewer */}
      <section id="skills" className="border-t border-neutral-800/80 bg-neutral-950/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-yellow-400 sm:text-3xl">{t.skillsTitle}</h2>
            <p className="mt-2 text-sm text-neutral-300 sm:text-base">{t.skillsSubtitle}</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {skills.map((skill) => {
              const active = skill.id === activeSkill?.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setActiveSkillId(skill.id)}
                  className={`max-w-full rounded-xl border px-3.5 py-2 text-left font-mono text-xs transition-all duration-200 break-all sm:break-normal ${
                    active
                      ? "border-yellow-400 bg-white font-semibold text-black shadow-sm"
                      : "border-neutral-800 bg-black text-neutral-300 hover:border-neutral-600 hover:text-white"
                  }`}
                >
                  {skill.title}
                </button>
              );
            })}
          </div>

          {activeSkill && (
            <div
              key={activeSkill.id}
              className="animate-panel mt-4 overflow-hidden rounded-3xl border border-neutral-800/90 bg-black"
            >
              <div className="border-b border-neutral-800 bg-neutral-950/90 px-4 py-3.5 sm:px-5">
                <p className="text-xs font-bold uppercase tracking-wider text-yellow-400">
                  {t.summaryLabel}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-neutral-200">
                  {activeSkill.summary[lang]}
                </p>
              </div>
              <div className="flex flex-col gap-3 border-b border-neutral-800 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <code className="min-w-0 break-all text-xs text-neutral-400">
                  {activeSkill.installPath}
                </code>
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => copyText(activeSkill.id, activeSkill.content)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-xs font-medium text-white transition-all duration-200 hover:border-yellow-400/70 hover:text-yellow-400 active:scale-95"
                  >
                    {copiedId === activeSkill.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-yellow-400" />
                        <span>{t.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{t.copyMarkdownBtn}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadMarkdown(activeSkill)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-xs font-medium text-white transition-all duration-200 hover:border-yellow-400/70 hover:text-yellow-400 active:scale-95"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{t.downloadBtn}</span>
                  </button>
                </div>
              </div>
              <pre className="max-h-[30rem] max-w-full overflow-auto p-4 text-xs leading-relaxed text-neutral-200 sm:p-5">
                <code>{activeSkill.content}</code>
              </pre>
            </div>
          )}
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="border-t border-neutral-800/80 bg-black">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-neutral-500 sm:flex-row sm:px-6">
          <p>{t.footerText}</p>
          <a
            href="https://github.com/jamorant404/roblox-dev-skills"
            target="_blank"
            rel="noreferrer"
            className="text-neutral-400 transition-colors hover:text-yellow-400"
          >
            github.com/jamorant404/roblox-dev-skills
          </a>
        </div>
      </footer>
    </div>
  );
}
