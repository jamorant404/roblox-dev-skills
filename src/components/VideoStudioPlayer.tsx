"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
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

type SceneConfig = {
  id: number;
  duration: Record<Lang, number>;
  label: Record<Lang, string>;
};

const SCENES: SceneConfig[] = [
  { id: 0, duration: { id: 8.0, en: 8.0 }, label: { id: "01 • Masalah", en: "01 • The Problem" } },
  { id: 1, duration: { id: 9.7, en: 9.4 }, label: { id: "02 • Solusi", en: "02 • The Solution" } },
  { id: 2, duration: { id: 9.8, en: 9.9 }, label: { id: "03 • Struktur", en: "03 • Architecture" } },
  { id: 3, duration: { id: 9.2, en: 8.3 }, label: { id: "04 • Luau & Aman", en: "04 • Luau & Vault" } },
  { id: 4, duration: { id: 10.5, en: 9.8 }, label: { id: "05 • Cara Pasang", en: "05 • Install" } },
  { id: 5, duration: { id: 7.4, en: 7.0 }, label: { id: "06 • Mulai!", en: "06 • Try Now!" } },
];

function Highlight({ children }: { children: React.ReactNode }) {
  return <span className="font-extrabold text-yellow-400">{children}</span>;
}

type WordToken = { text: string; highlight?: boolean };

function KineticHeadline({
  words,
  progress,
  className,
}: {
  words: WordToken[];
  progress: number;
  className: string;
}) {
  return (
    <h2 className={className}>
      {words.map((token, idx) => {
        const threshold = (idx / Math.max(words.length, 1)) * 0.55;
        const active = progress >= threshold;
        return (
          <span
            key={`${token.text}-${idx}`}
            className={`mr-1.5 inline-block transition-all duration-300 ease-out ${
              active ? "translate-y-0 opacity-100 scale-100" : "translate-y-2 opacity-20 scale-95"
            } ${token.highlight ? "font-extrabold text-yellow-400" : "text-white"}`}
          >
            {token.text}
          </span>
        );
      })}
    </h2>
  );
}

export default function VideoStudioPlayer() {
  const [lang, setLang] = useState<Lang>("id");
  const [aspect, setAspect] = useState<Aspect>("9:16");
  const [playing, setPlaying] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);
  const [sceneIndex, setSceneIndex] = useState<number>(0);
  const [sceneTime, setSceneTime] = useState<number>(0);
  const [finished, setFinished] = useState<boolean>(false);
  const [cleanMode, setCleanMode] = useState<boolean>(false);

  const audioPoolRef = useRef<Record<string, HTMLAudioElement>>({});
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);

  const currentScene = SCENES[sceneIndex] ?? SCENES[0];
  const sceneDuration = currentScene.duration[lang];
  const sceneProgress = Math.min(1, sceneTime / Math.max(sceneDuration, 0.1));

  const totalDuration = SCENES.reduce((acc, s) => acc + s.duration[lang], 0);
  const elapsedBefore = SCENES.slice(0, sceneIndex).reduce((acc, s) => acc + s.duration[lang], 0);
  const totalElapsed = Math.min(totalDuration, elapsedBefore + sceneTime);
  const progressPct = Math.min(100, (totalElapsed / totalDuration) * 100);
  const isPortrait = aspect === "9:16";

  // Preload all 6 MP3 clips for the active language into memory for zero-delay transitions
  useEffect(() => {
    SCENES.forEach((s) => {
      const key = `${s.id}-${lang}`;
      if (!audioPoolRef.current[key]) {
        const audio = new Audio(`/audio/scene-${key}.mp3`);
        audio.preload = "auto";
        audioPoolRef.current[key] = audio;
      }
    });
  }, [lang]);

  const stopActiveAudio = useCallback(() => {
    if (activeAudioRef.current) {
      activeAudioRef.current.pause();
      activeAudioRef.current.onended = null;
      activeAudioRef.current = null;
    }
  }, []);

  const advanceScene = useCallback(() => {
    setSceneIndex((idx) => {
      if (idx + 1 >= SCENES.length) {
        setPlaying(false);
        setFinished(true);
        return idx;
      }
      setSceneTime(0);
      return idx + 1;
    });
  }, []);

  // High-precision animation clock
  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;

      setSceneTime((prev) => {
        const next = prev + dt;
        // When muted or if audio is absent, advance cleanly on exact duration
        if (muted && next >= sceneDuration) {
          advanceScene();
          return 0;
        }
        return Math.min(next, sceneDuration);
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, muted, sceneDuration, advanceScene]);

  // Instant audio playback with zero-delay onended transition
  useEffect(() => {
    stopActiveAudio();
    if (!playing || muted) return;

    const key = `${currentScene.id}-${lang}`;
    let audio = audioPoolRef.current[key];
    if (!audio) {
      audio = new Audio(`/audio/scene-${key}.mp3`);
      audioPoolRef.current[key] = audio;
    }

    activeAudioRef.current = audio;
    audio.currentTime = Math.min(sceneTime, Math.max(0, (audio.duration || sceneDuration) - 0.1));
    audio.onended = () => {
      advanceScene();
    };
    audio.play().catch(() => {});

    return () => {
      audio.pause();
      audio.onended = null;
    };
  }, [playing, muted, currentScene.id, lang, advanceScene, stopActiveAudio]);

  const restart = useCallback(() => {
    stopActiveAudio();
    Object.values(audioPoolRef.current).forEach((a) => {
      a.currentTime = 0;
    });
    setFinished(false);
    setSceneIndex(0);
    setSceneTime(0);
    setPlaying(true);
  }, [stopActiveAudio]);

  const jumpToScene = (idx: number) => {
    stopActiveAudio();
    setFinished(false);
    setSceneIndex(idx);
    setSceneTime(0);
    setPlaying(true);
  };

  const togglePlay = () => {
    if (finished) {
      restart();
      return;
    }
    setPlaying((p) => !p);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === " " || e.code === "Space") {
        e.preventDefault();
        togglePlay();
      } else if (e.key.toLowerCase() === "h") {
        setCleanMode((c) => !c);
      } else if (e.key.toLowerCase() === "m") {
        setMuted((m) => !m);
      } else if (e.key.toLowerCase() === "r") {
        restart();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black px-3 py-6 text-white sm:px-6">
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
                TikTok 9:16 Kinetic Player (Zero-Delay Sync)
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
              onClick={() => {
                stopActiveAudio();
                setLang((l) => (l === "id" ? "en" : "id"));
                setSceneTime(0);
              }}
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
        className={`bg-grid-pattern relative flex flex-col justify-between overflow-hidden rounded-3xl border border-neutral-800 bg-black shadow-[0_0_90px_-24px_rgba(250,204,21,0.22)] transition-all duration-500 ${
          isPortrait
            ? "aspect-[9/16] w-full max-w-[400px] p-6 sm:p-7"
            : "aspect-video w-full max-w-5xl p-7 sm:p-12"
        }`}
      >
        <div className="motion-glow pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-yellow-400/12 blur-3xl" />

        {/* Tap to Start Overlay */}
        {!playing && totalElapsed === 0 && !finished && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/75 p-6 text-center backdrop-blur-sm">
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-black shadow-2xl transition-all duration-200 hover:scale-105 hover:bg-yellow-400 active:scale-95"
            >
              <Play className="h-4 w-4 fill-black" />
              <span>{lang === "id" ? "Putar Video + Suara" : "Play Video + Voice"}</span>
            </button>
            <p className="mt-3 text-xs text-neutral-400">
              {aspect} • {Math.round(totalDuration)}s •{" "}
              {lang === "id" ? "Suara Penuh Semangat" : "Energetic Voiceover"}
            </p>
          </div>
        )}

        {/* Top Scene Header + Live Equalizer */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-800 bg-neutral-950/90 px-3 py-1 font-mono text-[11px] font-medium text-neutral-300">
            <Sparkles className="h-3 w-3 text-yellow-400" />
            <span>{currentScene.label[lang]}</span>
          </span>

          <div className="flex items-center gap-2.5">
            {playing && !muted && (
              <div className="flex h-3.5 items-end gap-0.5" aria-hidden="true">
                <span className="eq-bar w-0.5 h-3 rounded-full bg-yellow-400" />
                <span
                  className="eq-bar w-0.5 h-3.5 rounded-full bg-yellow-400"
                  style={{ animationDelay: "140ms" }}
                />
                <span
                  className="eq-bar w-0.5 h-2.5 rounded-full bg-yellow-400"
                  style={{ animationDelay: "280ms" }}
                />
                <span
                  className="eq-bar w-0.5 h-3.5 rounded-full bg-yellow-400"
                  style={{ animationDelay: "90ms" }}
                />
              </div>
            )}
            <span className="font-mono text-xs text-neutral-400">
              {totalElapsed.toFixed(1)}s / {Math.round(totalDuration)}s
            </span>
          </div>
        </div>

        {/* Animated Scene Content */}
        <div
          key={`${currentScene.id}-${lang}`}
          className="relative z-10 my-auto flex flex-col justify-center py-4"
        >
          {currentScene.id === 0 && (
            <div className="space-y-4">
              <p className="motion-rise text-xs font-bold uppercase tracking-widest text-neutral-400">
                {lang === "id" ? "Masalah Developer Roblox" : "Common Roblox AI Problem"}
              </p>

              <KineticHeadline
                progress={sceneProgress}
                className={`font-extrabold leading-tight ${
                  isPortrait ? "text-2xl" : "text-4xl sm:text-5xl"
                }`}
                words={
                  lang === "id"
                    ? [
                        { text: "AI" },
                        { text: "ngedit" },
                        { text: "Roblox" },
                        { text: "Studio" },
                        { text: "sering" },
                        { text: "naruh", highlight: true },
                        { text: "script", highlight: true },
                        { text: "ngasal?", highlight: true },
                      ]
                    : [
                        { text: "Tired" },
                        { text: "of" },
                        { text: "AI" },
                        { text: "scattering", highlight: true },
                        { text: "scripts", highlight: true },
                        { text: "everywhere", highlight: true },
                        { text: "in" },
                        { text: "Studio?" },
                      ]
                }
              />

              <div
                className="motion-slide-right space-y-2.5 rounded-2xl border border-neutral-800 bg-neutral-950/90 p-4 text-xs text-neutral-200 sm:text-sm"
                style={{ animationDelay: "220ms" }}
              >
                <p>
                  {lang === "id"
                    ? "• Script nyasar ke Workspace & StarterGui"
                    : "• Scripts dumped inside Workspace & StarterGui"}
                </p>
                <p
                  className={`transition-all duration-500 ${
                    sceneProgress > 0.35 ? "opacity-100 translate-x-0" : "opacity-25 -translate-x-2"
                  }`}
                >
                  {lang === "id" ? (
                    <>
                      • Semua asset di ReplicatedStorage →{" "}
                      <Highlight>gampang dicolong exploiter</Highlight>
                    </>
                  ) : (
                    <>
                      • Assets left in ReplicatedStorage →{" "}
                      <Highlight>easy for exploiters to steal</Highlight>
                    </>
                  )}
                </p>
              </div>
            </div>
          )}

          {currentScene.id === 1 && (
            <div className="space-y-4">
              <p className="motion-rise font-mono text-xs text-neutral-400">
                roblox-dev-skills.vercel.app
              </p>

              <KineticHeadline
                progress={sceneProgress}
                className={`font-extrabold leading-tight ${
                  isPortrait ? "text-2xl" : "text-4xl sm:text-5xl"
                }`}
                words={
                  lang === "id"
                    ? [
                        { text: "Kenalin:" },
                        { text: "3", highlight: true },
                        { text: "AI", highlight: true },
                        { text: "Skill", highlight: true },
                        { text: "Baku", highlight: true },
                        { text: "Roblox" },
                        { text: "Studio!" },
                      ]
                    : [
                        { text: "Meet" },
                        { text: "3", highlight: true },
                        { text: "Strict", highlight: true },
                        { text: "AI", highlight: true },
                        { text: "Skills", highlight: true },
                        { text: "for" },
                        { text: "Studio!" },
                      ]
                }
              />

              <div className="space-y-2.5">
                {[
                  {
                    name: "1. roblox-studio-architect",
                    desc:
                      lang === "id"
                        ? "Struktur folder baku & anti-dump asset"
                        : "Strict DataModel layout & asset vault",
                    at: 0.15,
                  },
                  {
                    name: "2. roblox-luau-const",
                    desc:
                      lang === "id"
                        ? "Standar Luau modern: const vs local"
                        : "Modern strict Luau: const vs local",
                    at: 0.38,
                  },
                  {
                    name: "3. roblox-remote-security",
                    desc:
                      lang === "id"
                        ? "Validasi RemoteEvent anti-exploit"
                        : "Server-authoritative RemoteEvent security",
                    at: 0.6,
                  },
                ].map((item) => {
                  const visible = sceneProgress >= item.at;
                  return (
                    <div
                      key={item.name}
                      className={`rounded-2xl border px-4 py-3 transition-all duration-400 ease-out ${
                        visible
                          ? "translate-x-0 border-neutral-700 bg-neutral-950/95 opacity-100 scale-100"
                          : "-translate-x-4 border-neutral-900 bg-neutral-950/40 opacity-20 scale-95"
                      }`}
                    >
                      <p className="font-mono text-xs font-bold text-yellow-400 sm:text-sm">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs text-neutral-300">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {currentScene.id === 2 && (
            <div className="space-y-3.5">
              <div className="motion-rise flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-yellow-400">
                <FolderTree className="h-4 w-4" />
                <span>{lang === "id" ? "Struktur Rapi & Vault" : "Clean Layout & Vault"}</span>
              </div>

              <KineticHeadline
                progress={sceneProgress}
                className={`font-extrabold leading-snug ${isPortrait ? "text-xl" : "text-3xl"}`}
                words={
                  lang === "id"
                    ? [
                        { text: "Asset" },
                        { text: "dikunci" },
                        { text: "di" },
                        { text: "ServerStorage,", highlight: true },
                        { text: "muncul" },
                        { text: "saat" },
                        { text: "dipanggil!", highlight: true },
                      ]
                    : [
                        { text: "Master" },
                        { text: "assets" },
                        { text: "locked" },
                        { text: "in" },
                        { text: "ServerStorage,", highlight: true },
                        { text: "streamed" },
                        { text: "on", highlight: true },
                        { text: "demand!", highlight: true },
                      ]
                }
              />

              <div className="space-y-2 rounded-2xl border border-neutral-800 bg-neutral-950 p-3.5 font-mono text-[11px] sm:p-4 sm:text-xs">
                {[
                  { text: "ServerStorage.Assets → Master Vault", yellow: true, at: 0.1 },
                  {
                    text: "ServerScriptService.Service → Main, AssetLoaderService",
                    yellow: false,
                    at: 0.3,
                  },
                  {
                    text: "ReplicatedStorage.Controllers → ShopController, IndexController",
                    yellow: true,
                    at: 0.5,
                  },
                  {
                    text: "StarterGui.HUD.Frames.Center → Shop, Index + PartGUI",
                    yellow: false,
                    at: 0.68,
                  },
                ].map((line) => (
                  <p
                    key={line.text}
                    className={`transition-all duration-300 ${
                      sceneProgress >= line.at ? "translate-x-0 opacity-100" : "translate-x-3 opacity-20"
                    } ${line.yellow ? "font-semibold text-yellow-400" : "text-neutral-300"}`}
                  >
                    {line.text}
                  </p>
                ))}
              </div>
            </div>
          )}

          {currentScene.id === 3 && (
            <div className="space-y-3.5">
              <div className="motion-rise flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-yellow-400">
                <Code2 className="h-4 w-4" />
                <span>
                  {lang === "id" ? "Luau Modern & Remote Aman" : "Modern Luau & Safe Remotes"}
                </span>
              </div>

              <KineticHeadline
                progress={sceneProgress}
                className={`font-extrabold leading-snug ${isPortrait ? "text-xl" : "text-3xl"}`}
                words={
                  lang === "id"
                    ? [
                        { text: "Pakai" },
                        { text: "const", highlight: true },
                        { text: "untuk" },
                        { text: "tetap," },
                        { text: "local", highlight: true },
                        { text: "untuk" },
                        { text: "berubah!" },
                      ]
                    : [
                        { text: "Use" },
                        { text: "const", highlight: true },
                        { text: "for" },
                        { text: "fixed," },
                        { text: "local", highlight: true },
                        { text: "for" },
                        { text: "state!" },
                      ]
                }
              />

              <div className="space-y-1 rounded-2xl border border-neutral-800 bg-neutral-950 p-3.5 font-mono text-[11px] leading-relaxed sm:p-4 sm:text-xs">
                <p
                  className={`text-yellow-400 transition-opacity duration-300 ${
                    sceneProgress >= 0.12 ? "opacity-100" : "opacity-20"
                  }`}
                >
                  const Players = game:GetService(&quot;Players&quot;)
                </p>
                <p
                  className={`text-yellow-400 transition-opacity duration-300 ${
                    sceneProgress >= 0.28 ? "opacity-100" : "opacity-20"
                  }`}
                >
                  const CONFIG = table.freeze(&#123; Price = 100 &#125;)
                </p>
                <p
                  className={`text-neutral-300 transition-opacity duration-300 ${
                    sceneProgress >= 0.44 ? "opacity-100" : "opacity-20"
                  }`}
                >
                  local isOpen: boolean = false
                </p>
              </div>

              <div
                className={`flex items-start gap-2.5 rounded-2xl border border-neutral-800 bg-neutral-950 p-3.5 text-xs text-neutral-200 transition-all duration-400 ${
                  sceneProgress >= 0.55
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-20"
                }`}
              >
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400" />
                <span>
                  {lang === "id" ? (
                    <>
                      <Highlight>RemoteValidator</Highlight> cek input{" "}
                      <Highlight>unknown</Highlight>, blokir NaN, dan wajib rate-limit!
                    </>
                  ) : (
                    <>
                      <Highlight>RemoteValidator</Highlight> checks{" "}
                      <Highlight>unknown</Highlight> inputs, blocks NaN, and rate-limits!
                    </>
                  )}
                </span>
              </div>
            </div>
          )}

          {currentScene.id === 4 && (
            <div className="space-y-3.5">
              <div className="motion-rise flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-yellow-400">
                <Terminal className="h-4 w-4" />
                <span>{lang === "id" ? "Cara Pasang (10 Detik)" : "Install in 10 Seconds"}</span>
              </div>

              <KineticHeadline
                progress={sceneProgress}
                className={`font-extrabold leading-snug ${isPortrait ? "text-xl" : "text-3xl"}`}
                words={
                  lang === "id"
                    ? [
                        { text: "Pasang" },
                        { text: "ke" },
                        { text: "AI" },
                        { text: "Agent" },
                        { text: "gampang", highlight: true },
                        { text: "banget!", highlight: true },
                      ]
                    : [
                        { text: "Setup" },
                        { text: "takes" },
                        { text: "literally" },
                        { text: "ten", highlight: true },
                        { text: "seconds!", highlight: true },
                      ]
                }
              />

              <div className="space-y-2.5 text-xs sm:text-sm">
                {[
                  {
                    title:
                      lang === "id"
                        ? "1. Aktifkan MCP di Studio"
                        : "1. Enable Studio MCP",
                    body: "Assistant → … → Manage MCP Servers → Enable",
                    code: false,
                    at: 0.15,
                  },
                  {
                    title:
                      lang === "id"
                        ? "2. Jalankan Command Ini"
                        : "2. Run Install Command",
                    body: "npx skills add jamorant404/roblox-dev-skills",
                    code: true,
                    at: 0.42,
                  },
                  {
                    title:
                      lang === "id"
                        ? "3. Suruh AI Edit Studio!"
                        : "3. Prompt Your AI!",
                    body:
                      lang === "id"
                        ? "AI otomatis ikut struktur rapi & anti-exploit."
                        : "AI follows clean folders & anti-exploit rules.",
                    code: false,
                    at: 0.7,
                  },
                ].map((step) => (
                  <div
                    key={step.title}
                    className={`rounded-2xl border p-3 transition-all duration-400 ${
                      sceneProgress >= step.at
                        ? "translate-x-0 border-neutral-700 bg-neutral-950 opacity-100"
                        : "-translate-x-3 border-neutral-900 bg-neutral-950/40 opacity-25"
                    }`}
                  >
                    <p className="font-bold text-yellow-400">{step.title}</p>
                    {step.code ? (
                      <code className="mt-1 block break-all rounded-lg bg-black px-2.5 py-1.5 text-[11px] font-semibold text-yellow-400">
                        {step.body}
                      </code>
                    ) : (
                      <p className="mt-0.5 text-xs text-neutral-300">{step.body}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentScene.id === 5 && (
            <div className="space-y-4 text-center">
              <div className="motion-rise mx-auto inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-yellow-400">
                <CheckCircle2 className="h-4 w-4" />
                <span>{lang === "id" ? "Gratis & Open Source" : "Free & Open Source"}</span>
              </div>

              <h2
                className={`motion-rise font-extrabold leading-tight text-yellow-400 ${
                  isPortrait ? "text-3xl" : "text-4xl sm:text-5xl"
                }`}
              >
                {lang === "id" ? "Coba Sekarang!" : "Try It Now!"}
              </h2>

              <div
                className="motion-rise mx-auto max-w-md space-y-2 rounded-2xl border border-neutral-800 bg-neutral-950 p-4"
                style={{ animationDelay: "140ms" }}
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
                style={{ animationDelay: "260ms" }}
              >
                <span>
                  {lang === "id"
                    ? "Save & share ke temen dev Roblox kamu!"
                    : "Save & share with your Roblox dev squad!"}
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
              className="h-full rounded-full bg-yellow-400 transition-[width] duration-75 ease-linear"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] text-neutral-500">
            <span>@jamorant404</span>
            <span>TikTok • 9:16</span>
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
                    <span>{finished ? "Replay" : "Play"}</span>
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
              {SCENES.map((scene, idx) => {
                const active = scene.id === currentScene.id;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => jumpToScene(idx)}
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
