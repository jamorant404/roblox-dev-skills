"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Play,
  Pause,
  RotateCcw,
  Maximize2,
  EyeOff,
  Eye,
  Languages,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  FolderTree,
  Code2,
  Terminal,
  Sparkles,
  CheckCircle2,
  Volume2,
  VolumeX,
} from "lucide-react";

type Lang = "id" | "en";
type Aspect = "9:16" | "16:9";

type SceneMeta = {
  id: number;
  start: number;
  end: number;
  label: Record<Lang, string>;
};

const TOTAL_DURATION = 60;

const SCENES: SceneMeta[] = [
  { id: 0, start: 0, end: 8.5, label: { id: "01 • Masalah", en: "01 • The Problem" } },
  { id: 1, start: 8.5, end: 18.5, label: { id: "02 • Solusi", en: "02 • The Solution" } },
  { id: 2, start: 18.5, end: 30, label: { id: "03 • Struktur & Vault", en: "03 • Layout & Vault" } },
  { id: 3, start: 30, end: 41, label: { id: "04 • Luau & Remote", en: "04 • Luau & Security" } },
  { id: 4, start: 41, end: 52, label: { id: "05 • Cara Pasang", en: "05 • How to Install" } },
  { id: 5, start: 52, end: 60, label: { id: "06 • Penutup", en: "06 • Try It Now" } },
];

function Highlight({ children }: { children: React.ReactNode }) {
  return <span className="font-extrabold text-yellow-400">{children}</span>;
}

export default function VideoStudioPlayer() {
  const [lang, setLang] = useState<Lang>("id");
  const [aspect, setAspect] = useState<Aspect>("9:16");
  const [playing, setPlaying] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);
  const [elapsed, setElapsed] = useState<number>(0);
  const [cleanMode, setCleanMode] = useState<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastPlayedSceneRef = useRef<string | null>(null);
  const elapsedRef = useRef<number>(0);
  elapsedRef.current = elapsed;

  const currentScene =
    SCENES.find((s) => elapsed >= s.start && elapsed < s.end) ?? SCENES[SCENES.length - 1];
  const progressPct = Math.min(100, (elapsed / TOTAL_DURATION) * 100);
  const isPortrait = aspect === "9:16";

  // Animation loop
  useEffect(() => {
    if (!playing) return;
    let lastTick = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const delta = (now - lastTick) / 1000;
      lastTick = now;
      setElapsed((prev) => {
        const next = prev + delta;
        if (next >= TOTAL_DURATION) {
          setPlaying(false);
          return TOTAL_DURATION;
        }
        return next;
      });
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [playing]);

  // Synchronized neural voiceover playback
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!playing || muted) {
      audio.pause();
      return;
    }

    const clipKey = `${currentScene.id}-${lang}`;
    const expectedSrc = `/audio/scene-${clipKey}.mp3`;

    if (lastPlayedSceneRef.current !== clipKey) {
      lastPlayedSceneRef.current = clipKey;
      audio.src = expectedSrc;
      const offsetWithinScene = Math.max(0, elapsedRef.current - currentScene.start);
      audio.currentTime = offsetWithinScene;
      audio.play().catch(() => {
        // Ignore autoplay promise rejection if browser blocks without gesture
      });
    } else if (audio.paused && !audio.ended) {
      audio.play().catch(() => {});
    }
  }, [playing, muted, currentScene.id, currentScene.start, lang]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === " " || e.code === "Space") {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (e.key.toLowerCase() === "h") {
        setCleanMode((c) => !c);
      } else if (e.key.toLowerCase() === "m") {
        setMuted((m) => !m);
      } else if (e.key.toLowerCase() === "r") {
        lastPlayedSceneRef.current = null;
        setElapsed(0);
        setPlaying(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const jumpToScene = (start: number) => {
    lastPlayedSceneRef.current = null;
    setElapsed(start);
    setPlaying(true);
  };

  const restart = () => {
    lastPlayedSceneRef.current = null;
    setElapsed(0);
    setPlaying(true);
  };

  const togglePlay = () => {
    if (elapsed >= TOTAL_DURATION) {
      restart();
      return;
    }
    if (!playing && !muted && audioRef.current) {
      const clipKey = `${currentScene.id}-${lang}`;
      if (lastPlayedSceneRef.current !== clipKey) {
        lastPlayedSceneRef.current = clipKey;
        audioRef.current.src = `/audio/scene-${clipKey}.mp3`;
        audioRef.current.currentTime = Math.max(0, elapsed - currentScene.start);
      }
      audioRef.current.play().catch(() => {});
    }
    setPlaying((p) => !p);
  };

  const switchLang = () => {
    lastPlayedSceneRef.current = null;
    setLang((l) => (l === "id" ? "en" : "id"));
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black px-3 py-6 text-white sm:px-6">
      <audio ref={audioRef} preload="auto" />

      {/* Top Studio Controls */}
      {!cleanMode && (
        <div className="mb-4 flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-neutral-800 bg-neutral-950/90 px-4 py-3 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-800 bg-black px-3 py-1.5 text-xs font-medium text-neutral-300 transition hover:border-yellow-400/70 hover:text-yellow-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Docs</span>
            </Link>
            <div>
              <p className="text-xs font-bold text-yellow-400 sm:text-sm">
                60s TikTok Motion Player (Voiceover)
              </p>
              <p className="text-[11px] text-neutral-400">
                Space: Play/Pause • M: Mute • R: Restart • H: Hide UI
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-800 bg-black px-3 py-1.5 text-xs font-medium text-white transition hover:border-yellow-400 hover:text-yellow-400"
            >
              {muted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-neutral-400" />
                  <span>Muted</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-yellow-400" />
                  <span>Voice ON</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={switchLang}
              className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-800 bg-black px-3 py-1.5 text-xs font-medium text-white transition hover:border-yellow-400 hover:text-yellow-400"
            >
              <Languages className="h-3.5 w-3.5 text-yellow-400" />
              <span>{lang === "id" ? "ID" : "EN"}</span>
            </button>

            <button
              type="button"
              onClick={() => setAspect((a) => (a === "9:16" ? "16:9" : "9:16"))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-800 bg-black px-3 py-1.5 text-xs font-medium text-white transition hover:border-yellow-400 hover:text-yellow-400"
            >
              <Maximize2 className="h-3.5 w-3.5 text-yellow-400" />
              <span>{aspect}</span>
            </button>

            <button
              type="button"
              onClick={() => setCleanMode(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-800 bg-black px-3 py-1.5 text-xs font-medium text-white transition hover:border-yellow-400 hover:text-yellow-400"
            >
              <EyeOff className="h-3.5 w-3.5 text-yellow-400" />
              <span>Clean Record</span>
            </button>
          </div>
        </div>
      )}

      {cleanMode && (
        <button
          type="button"
          onClick={() => setCleanMode(false)}
          className="fixed right-4 top-4 z-50 inline-flex items-center gap-1.5 rounded-full border border-neutral-800 bg-black/70 px-3 py-1.5 text-[11px] text-neutral-400 opacity-30 backdrop-blur transition hover:opacity-100 hover:text-yellow-400"
        >
          <Eye className="h-3.5 w-3.5" />
          <span>Show UI (H)</span>
        </button>
      )}

      {/* 9:16 TikTok Stage */}
      <div
        className={`bg-grid-pattern relative flex flex-col justify-between overflow-hidden rounded-3xl border border-neutral-800 bg-black shadow-[0_0_80px_-20px_rgba(250,204,21,0.18)] transition-all duration-500 ${
          isPortrait
            ? "aspect-[9/16] w-full max-w-[400px] p-6 sm:p-7"
            : "aspect-video w-full max-w-5xl p-7 sm:p-12"
        }`}
      >
        {/* Ambient Subtle Glow */}
        <div className="motion-glow pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-yellow-400/10 blur-3xl" />

        {/* Click-to-Play Overlay at t=0 so browser allows voiceover immediately */}
        {!playing && elapsed === 0 && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/75 p-6 text-center backdrop-blur-sm">
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-black shadow-2xl transition-all duration-200 hover:scale-105 hover:bg-yellow-400 active:scale-95"
            >
              <Play className="h-4 w-4 fill-black" />
              <span>
                {lang === "id" ? "Putar Video 60s + Suara" : "Play 60s Video + Voice"}
              </span>
            </button>
            <p className="mt-3 text-xs text-neutral-400">
              {aspect} • {lang === "id" ? "Suara Neural Bahasa Indonesia" : "English Neural Voice"}
            </p>
          </div>
        )}

        {/* Top Scene Header */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-800 bg-neutral-950/90 px-3 py-1 font-mono text-[11px] font-medium text-neutral-300">
            <Sparkles className="h-3 w-3 text-yellow-400" />
            <span>{currentScene.label[lang]}</span>
          </span>
          <span className="font-mono text-xs text-neutral-400">
            {elapsed.toFixed(1)}s / {TOTAL_DURATION}s
          </span>
        </div>

        {/* Animated Scene Content */}
        <div
          key={`${currentScene.id}-${lang}`}
          className="relative z-10 my-auto flex flex-col justify-center py-4"
        >
          {currentScene.id === 0 && (
            <div className="space-y-4">
              <p
                className="motion-rise text-xs font-bold uppercase tracking-widest text-neutral-400"
                style={{ animationDelay: "0ms" }}
              >
                {lang === "id" ? "Masalah Developer Roblox" : "Common Roblox AI Problem"}
              </p>
              <h1
                className={`motion-rise font-extrabold leading-tight text-white ${
                  isPortrait ? "text-2xl" : "text-4xl sm:text-5xl"
                }`}
                style={{ animationDelay: "120ms" }}
              >
                {lang === "id" ? (
                  <>
                    AI ngedit Roblox Studio sering{" "}
                    <Highlight>naruh script sembarangan</Highlight>?
                  </>
                ) : (
                  <>
                    Tired of AI <Highlight>scattering scripts randomly</Highlight> in Studio?
                  </>
                )}
              </h1>
              <div
                className="motion-slide-right space-y-2 rounded-2xl border border-neutral-800 bg-neutral-950/90 p-4 text-xs text-neutral-300 sm:text-sm"
                style={{ animationDelay: "280ms" }}
              >
                <p>
                  {lang === "id"
                    ? "• Script nyasar ke Workspace & StarterGui"
                    : "• Scripts scattered inside Workspace & StarterGui"}
                </p>
                <p>
                  {lang === "id" ? (
                    <>
                      • Semua asset ditaruh di ReplicatedStorage →{" "}
                      <Highlight>gampang dicuri exploiter</Highlight>
                    </>
                  ) : (
                    <>
                      • All assets dumped in ReplicatedStorage →{" "}
                      <Highlight>easy for exploiters to steal</Highlight>
                    </>
                  )}
                </p>
              </div>
            </div>
          )}

          {currentScene.id === 1 && (
            <div className="space-y-4">
              <p
                className="motion-rise font-mono text-xs text-neutral-400"
                style={{ animationDelay: "0ms" }}
              >
                roblox-dev-skills.vercel.app
              </p>
              <h2
                className={`motion-rise font-extrabold leading-tight text-yellow-400 ${
                  isPortrait ? "text-2xl" : "text-4xl sm:text-5xl"
                }`}
                style={{ animationDelay: "120ms" }}
              >
                {lang === "id"
                  ? "3 AI Skill Baku untuk Roblox Studio"
                  : "3 Strict AI Skills for Roblox Studio"}
              </h2>
              <div className="space-y-2.5">
                {[
                  {
                    name: "1. roblox-studio-architect",
                    desc:
                      lang === "id"
                        ? "Struktur folder baku & anti-dump asset"
                        : "Strict DataModel hierarchy & asset vault",
                    delay: "240ms",
                  },
                  {
                    name: "2. roblox-luau-const",
                    desc:
                      lang === "id"
                        ? "Standar Luau modern: const vs local"
                        : "Modern strict Luau: const vs local",
                    delay: "380ms",
                  },
                  {
                    name: "3. roblox-remote-security",
                    desc:
                      lang === "id"
                        ? "Validasi RemoteEvent anti-exploit"
                        : "Server-authoritative RemoteEvent security",
                    delay: "520ms",
                  },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="motion-slide-right rounded-2xl border border-neutral-800 bg-neutral-950/90 px-4 py-3"
                    style={{ animationDelay: item.delay }}
                  >
                    <p className="font-mono text-xs font-bold text-yellow-400 sm:text-sm">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-xs text-neutral-300">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentScene.id === 2 && (
            <div className="space-y-3.5">
              <div
                className="motion-rise flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-yellow-400"
                style={{ animationDelay: "0ms" }}
              >
                <FolderTree className="h-4 w-4" />
                <span>
                  {lang === "id" ? "Struktur & Alur Anti-Dump" : "Layout & Anti-Dump Flow"}
                </span>
              </div>

              <h2
                className={`motion-rise font-extrabold leading-snug text-white ${
                  isPortrait ? "text-xl" : "text-3xl"
                }`}
                style={{ animationDelay: "110ms" }}
              >
                {lang === "id" ? (
                  <>
                    Asset aman di <Highlight>ServerStorage</Highlight>, dipanggil hanya saat{" "}
                    <Highlight>dibutuhkan</Highlight>
                  </>
                ) : (
                  <>
                    Assets locked in <Highlight>ServerStorage</Highlight>, streamed only{" "}
                    <Highlight>on demand</Highlight>
                  </>
                )}
              </h2>

              <div
                className="motion-rise space-y-2 rounded-2xl border border-neutral-800 bg-neutral-950 p-3.5 font-mono text-[11px] sm:p-4 sm:text-xs"
                style={{ animationDelay: "260ms" }}
              >
                <p className="font-semibold text-yellow-400">
                  ServerStorage.Assets → Master Vault
                </p>
                <p className="text-neutral-300">
                  ServerScriptService.Service → Main, AssetLoaderService
                </p>
                <p className="font-semibold text-yellow-400">
                  ReplicatedStorage.Controllers → ShopController, IndexController
                </p>
                <p className="text-neutral-300">
                  StarterGui.HUD.Frames.Center → Shop, Index + PartGUI
                </p>
              </div>
            </div>
          )}

          {currentScene.id === 3 && (
            <div className="space-y-3.5">
              <div
                className="motion-rise flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-yellow-400"
                style={{ animationDelay: "0ms" }}
              >
                <Code2 className="h-4 w-4" />
                <span>
                  {lang === "id"
                    ? "Luau const/local & Remote Aman"
                    : "Luau const/local & Safe Remotes"}
                </span>
              </div>

              <h2
                className={`motion-rise font-extrabold leading-snug text-white ${
                  isPortrait ? "text-xl" : "text-3xl"
                }`}
                style={{ animationDelay: "110ms" }}
              >
                {lang === "id" ? (
                  <>
                    Pakai <Highlight>const</Highlight> untuk tetap,{" "}
                    <Highlight>local</Highlight> untuk berubah
                  </>
                ) : (
                  <>
                    Use <Highlight>const</Highlight> for fixed, <Highlight>local</Highlight>{" "}
                    for mutable state
                  </>
                )}
              </h2>

              <div
                className="motion-slide-right rounded-2xl border border-neutral-800 bg-neutral-950 p-3.5 font-mono text-[11px] leading-relaxed sm:p-4 sm:text-xs"
                style={{ animationDelay: "250ms" }}
              >
                <p className="text-yellow-400">
                  const Players = game:GetService(&quot;Players&quot;)
                </p>
                <p className="text-yellow-400">
                  const CONFIG = table.freeze(&#123; Price = 100 &#125;)
                </p>
                <p className="text-neutral-300">local isOpen: boolean = false</p>
              </div>

              <div
                className="motion-slide-right flex items-start gap-2.5 rounded-2xl border border-neutral-800 bg-neutral-950 p-3.5 text-xs text-neutral-200"
                style={{ animationDelay: "410ms" }}
              >
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400" />
                <span>
                  {lang === "id" ? (
                    <>
                      <Highlight>RemoteValidator</Highlight> cek input{" "}
                      <Highlight>unknown</Highlight>, tolak NaN, dan wajib rate-limit di server.
                    </>
                  ) : (
                    <>
                      <Highlight>RemoteValidator</Highlight> checks{" "}
                      <Highlight>unknown</Highlight> inputs, blocks NaN, and rate-limits on server.
                    </>
                  )}
                </span>
              </div>
            </div>
          )}

          {currentScene.id === 4 && (
            <div className="space-y-3.5">
              <div
                className="motion-rise flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-yellow-400"
                style={{ animationDelay: "0ms" }}
              >
                <Terminal className="h-4 w-4" />
                <span>
                  {lang === "id" ? "Cara Pasang Skill (3 Langkah)" : "How to Install (3 Steps)"}
                </span>
              </div>

              <h2
                className={`motion-rise font-extrabold leading-snug text-white ${
                  isPortrait ? "text-xl" : "text-3xl"
                }`}
                style={{ animationDelay: "100ms" }}
              >
                {lang === "id" ? (
                  <>
                    Pasang dalam <Highlight>10 Detik</Highlight> ke AI Agent Kamu
                  </>
                ) : (
                  <>
                    Install in <Highlight>10 Seconds</Highlight> Into Your AI Agent
                  </>
                )}
              </h2>

              <div className="space-y-2.5 text-xs sm:text-sm">
                <div
                  className="motion-slide-right rounded-2xl border border-neutral-800 bg-neutral-950 p-3"
                  style={{ animationDelay: "220ms" }}
                >
                  <p className="font-bold text-yellow-400">
                    {lang === "id"
                      ? "Langkah 1 — Aktifkan MCP di Studio"
                      : "Step 1 — Enable Studio MCP"}
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-300">
                    Assistant → … → Manage MCP Servers → Enable Studio as MCP server
                  </p>
                </div>

                <div
                  className="motion-slide-right rounded-2xl border border-neutral-800 bg-neutral-950 p-3"
                  style={{ animationDelay: "360ms" }}
                >
                  <p className="font-bold text-yellow-400">
                    {lang === "id"
                      ? "Langkah 2 — Jalankan Command Ini"
                      : "Step 2 — Run Install Command"}
                  </p>
                  <code className="mt-1 block break-all rounded-lg bg-black px-2.5 py-1.5 text-[11px] font-semibold text-yellow-400">
                    npx skills add jamorant404/roblox-dev-skills
                  </code>
                </div>

                <div
                  className="motion-slide-right rounded-2xl border border-neutral-800 bg-neutral-950 p-3"
                  style={{ animationDelay: "500ms" }}
                >
                  <p className="font-bold text-yellow-400">
                    {lang === "id" ? "Langkah 3 — Suruh AI Edit Studio" : "Step 3 — Prompt Your AI"}
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-300">
                    {lang === "id"
                      ? "AI otomatis ikut struktur rapi, anti-dump, dan const/local!"
                      : "AI automatically follows clean folders, anti-dump, and const/local!"}
                  </p>
                </div>
              </div>
            </div>
          )}

          {currentScene.id === 5 && (
            <div className="space-y-4 text-center">
              <div
                className="motion-rise mx-auto inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-yellow-400"
                style={{ animationDelay: "0ms" }}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{lang === "id" ? "Gratis & Open Source" : "Free & Open Source"}</span>
              </div>

              <h2
                className={`motion-rise font-extrabold leading-tight text-yellow-400 ${
                  isPortrait ? "text-3xl" : "text-4xl sm:text-5xl"
                }`}
                style={{ animationDelay: "130ms" }}
              >
                {lang === "id" ? "Coba Sekarang!" : "Try It Now!"}
              </h2>

              <div
                className="motion-rise mx-auto max-w-md space-y-2 rounded-2xl border border-neutral-800 bg-neutral-950 p-4"
                style={{ animationDelay: "280ms" }}
              >
                <p className="font-mono text-sm font-bold text-white">
                  roblox-dev-skills.vercel.app
                </p>
                <p className="font-mono text-xs font-semibold text-yellow-400">
                  github.com/jamorant404/roblox-dev-skills
                </p>
              </div>

              <p
                className="motion-rise inline-flex items-center justify-center gap-1.5 text-xs text-neutral-300"
                style={{ animationDelay: "420ms" }}
              >
                <span>
                  {lang === "id"
                    ? "Save & share ke sesama dev Roblox!"
                    : "Save & share with fellow Roblox devs!"}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-yellow-400" />
              </p>
            </div>
          )}
        </div>

        {/* Smooth Bottom Progress Bar */}
        <div className="relative z-10 space-y-2">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-900">
            <div
              className="h-full rounded-full bg-yellow-400 transition-[width] duration-100 ease-linear"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] text-neutral-500">
            <span>@jamorant404</span>
            <span>60s TikTok • 9:16</span>
          </div>
        </div>
      </div>

      {/* Bottom Playback & Scene Scrubber */}
      {!cleanMode && (
        <div className="mt-4 flex w-full max-w-5xl flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-950/90 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-black transition hover:bg-yellow-400"
              >
                {playing ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>Play</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={restart}
                className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-800 bg-black px-3.5 py-2 text-xs font-medium text-white transition hover:border-yellow-400 hover:text-yellow-400"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Restart</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {SCENES.map((scene) => {
                const active = scene.id === currentScene.id;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => jumpToScene(scene.start)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                      active
                        ? "border-yellow-400 bg-neutral-900 font-semibold text-yellow-400"
                        : "border-neutral-800 bg-black text-neutral-400 hover:text-white"
                    }`}
                  >
                    {scene.label[lang]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
