"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
type MascotPose = "wave" | "teach" | "cheer";

type SpokenWord = {
  text: string;
  highlight?: boolean;
  weight?: number;
};

type SceneConfig = {
  id: number;
  mascot: MascotPose;
  duration: Record<Lang, number>;
  label: Record<Lang, string>;
  spoken: Record<Lang, SpokenWord[]>;
};

const AUDIO_PLAYBACK_RATE: Record<Lang, number> = {
  id: 1.03,
  en: 1.0,
};

const MASCOT_SRC: Record<MascotPose, string> = {
  wave: "/mascot/mascot-wave.png",
  teach: "/mascot/mascot-teach.png",
  cheer: "/mascot/mascot-cheer.png",
};

const SCENES: SceneConfig[] = [
  {
    id: 0,
    mascot: "wave",
    duration: { id: 9.36, en: 8.9 },
    label: { id: "01 • Masalah", en: "01 • Problem" },
    spoken: {
      id: [
        { text: "Jujur" },
        { text: "deh," },
        { text: "pasti" },
        { text: "kesel", highlight: true },
        { text: "banget" },
        { text: "kan" },
        { text: "kalau" },
        { text: "nyuruh" },
        { text: "AI" },
        { text: "ngedit" },
        { text: "Roblox" },
        { text: "Studio," },
        { text: "eh" },
        { text: "script-nya" },
        { text: "malah" },
        { text: "ditaruh" },
        { text: "ngasal,", highlight: true },
        { text: "dan" },
        { text: "semua" },
        { text: "aset" },
        { text: "gampang" },
        { text: "banget" },
        { text: "dicolong", highlight: true },
        { text: "exploiter?", highlight: true },
      ],
      en: [
        { text: "Okay," },
        { text: "be" },
        { text: "honest!" },
        { text: "Isn't" },
        { text: "it" },
        { text: "super" },
        { text: "annoying", highlight: true },
        { text: "when" },
        { text: "AI" },
        { text: "scatters", highlight: true },
        { text: "scripts", highlight: true },
        { text: "everywhere" },
        { text: "in" },
        { text: "Roblox" },
        { text: "Studio" },
        { text: "and" },
        { text: "leaves" },
        { text: "your" },
        { text: "assets" },
        { text: "wide" },
        { text: "open" },
        { text: "for" },
        { text: "exploiters?", highlight: true },
      ],
    },
  },
  {
    id: 1,
    mascot: "wave",
    duration: { id: 10.52, en: 9.5 },
    label: { id: "02 • Solusi", en: "02 • Solution" },
    spoken: {
      id: [
        { text: "Nah," },
        { text: "kenalin" },
        { text: "nih," },
        { text: "Roblox", highlight: true },
        { text: "Dev", highlight: true },
        { text: "Skills!", highlight: true },
        { text: "Tiga" },
        { text: "skill" },
        { text: "AI" },
        { text: "khusus" },
        { text: "buat" },
        { text: "Roblox" },
        { text: "Studio" },
        { text: "MCP," },
        { text: "biar" },
        { text: "AI" },
        { text: "kerja" },
        { text: "super" },
        { text: "rapi,", highlight: true },
        { text: "terstruktur,", highlight: true },
        { text: "dan" },
        { text: "pastinya" },
        { text: "aman!", highlight: true },
      ],
      en: [
        { text: "Say" },
        { text: "hello" },
        { text: "to" },
        { text: "Roblox", highlight: true },
        { text: "Dev", highlight: true },
        { text: "Skills!", highlight: true },
        { text: "Three" },
        { text: "focused" },
        { text: "AI" },
        { text: "skills" },
        { text: "for" },
        { text: "Roblox" },
        { text: "Studio" },
        { text: "MCP" },
        { text: "that" },
        { text: "keep" },
        { text: "every" },
        { text: "project" },
        { text: "clean,", highlight: true },
        { text: "fast," },
        { text: "and" },
        { text: "secure!", highlight: true },
      ],
    },
  },
  {
    id: 2,
    mascot: "teach",
    duration: { id: 10.52, en: 10.1 },
    label: { id: "03 • Struktur", en: "03 • Layout" },
    spoken: {
      id: [
        { text: "Pertama," },
        { text: "struktur" },
        { text: "foldernya" },
        { text: "langsung" },
        { text: "rapi!", highlight: true },
        { text: "Controller" },
        { text: "UI" },
        { text: "masuk" },
        { text: "ke" },
        { text: "ReplicatedStorage" },
        { text: "Controllers,", highlight: true },
        { text: "dan" },
        { text: "aset" },
        { text: "penting" },
        { text: "dikunci" },
        { text: "di" },
        { text: "ServerStorage,", highlight: true },
        { text: "baru" },
        { text: "muncul" },
        { text: "pas" },
        { text: "dipanggil", highlight: true },
        { text: "aja!" },
      ],
      en: [
        { text: "First," },
        { text: "rock-solid" },
        { text: "structure!", highlight: true },
        { text: "UI" },
        { text: "controllers" },
        { text: "go" },
        { text: "straight" },
        { text: "into" },
        { text: "ReplicatedStorage" },
        { text: "Controllers,", highlight: true },
        { text: "and" },
        { text: "master" },
        { text: "assets" },
        { text: "stay" },
        { text: "locked" },
        { text: "in" },
        { text: "ServerStorage", highlight: true },
        { text: "until" },
        { text: "needed!", highlight: true },
      ],
    },
  },
  {
    id: 3,
    mascot: "teach",
    duration: { id: 9.74, en: 9.2 },
    label: { id: "04 • Luau & Aman", en: "04 • Security" },
    spoken: {
      id: [
        { text: "Kedua," },
        { text: "koding" },
        { text: "Luau-nya" },
        { text: "modern" },
        { text: "banget," },
        { text: "pakai" },
        { text: "const", highlight: true },
        { text: "dan" },
        { text: "local", highlight: true },
        { text: "sesuai" },
        { text: "fungsi!" },
        { text: "Plus" },
        { text: "RemoteValidator", highlight: true },
        { text: "buat" },
        { text: "blokir" },
        { text: "NaN", highlight: true },
        { text: "dan" },
        { text: "limit" },
        { text: "spam", highlight: true },
        { text: "exploiter!" },
      ],
      en: [
        { text: "Second," },
        { text: "clean" },
        { text: "modern" },
        { text: "Luau" },
        { text: "using" },
        { text: "const", highlight: true },
        { text: "and" },
        { text: "local", highlight: true },
        { text: "properly," },
        { text: "plus" },
        { text: "RemoteValidator", highlight: true },
        { text: "to" },
        { text: "reject" },
        { text: "NaN", highlight: true },
        { text: "and" },
        { text: "stop" },
        { text: "spam", highlight: true },
        { text: "cold!" },
      ],
    },
  },
  {
    id: 4,
    mascot: "teach",
    duration: { id: 11.69, en: 10.8 },
    label: { id: "05 • Cara Pasang", en: "05 • Install" },
    spoken: {
      id: [
        { text: "Cara" },
        { text: "pasangnya?" },
        { text: "Gampang", highlight: true },
        { text: "pol!", highlight: true },
        { text: "Nyalain" },
        { text: "Manage" },
        { text: "MCP" },
        { text: "Servers", highlight: true },
        { text: "di" },
        { text: "Roblox" },
        { text: "Studio," },
        { text: "terus" },
        { text: "jalanin" },
        { text: "npx", highlight: true },
        { text: "skills", highlight: true },
        { text: "add", highlight: true },
        { text: "jamorant404/roblox-dev-skills!", highlight: true },
      ],
      en: [
        { text: "Setup" },
        { text: "takes" },
        { text: "literally" },
        { text: "ten", highlight: true },
        { text: "seconds!", highlight: true },
        { text: "Enable" },
        { text: "Manage" },
        { text: "MCP" },
        { text: "Servers", highlight: true },
        { text: "in" },
        { text: "Studio," },
        { text: "then" },
        { text: "run" },
        { text: "npx", highlight: true },
        { text: "skills", highlight: true },
        { text: "add", highlight: true },
        { text: "jamorant404/roblox-dev-skills!", highlight: true },
      ],
    },
  },
  {
    id: 5,
    mascot: "cheer",
    duration: { id: 7.74, en: 7.6 },
    label: { id: "06 • Mulai!", en: "06 • Try Now!" },
    spoken: {
      id: [
        { text: "Semuanya" },
        { text: "gratis", highlight: true },
        { text: "dan" },
        { text: "open", highlight: true },
        { text: "source", highlight: true },
        { text: "di" },
        { text: "roblox-dev-skills.vercel.app!", highlight: true },
        { text: "Jangan" },
        { text: "lupa" },
        { text: "save", highlight: true },
        { text: "dan" },
        { text: "share", highlight: true },
        { text: "ke" },
        { text: "temen" },
        { text: "dev" },
        { text: "Roblox" },
        { text: "kamu!" },
      ],
      en: [
        { text: "It's" },
        { text: "completely" },
        { text: "free", highlight: true },
        { text: "and" },
        { text: "open", highlight: true },
        { text: "source", highlight: true },
        { text: "at" },
        { text: "roblox-dev-skills.vercel.app!", highlight: true },
        { text: "Hit" },
        { text: "save", highlight: true },
        { text: "and" },
        { text: "share", highlight: true },
        { text: "with" },
        { text: "your" },
        { text: "dev" },
        { text: "squad!" },
      ],
    },
  },
];

function Highlight({ children }: { children: React.ReactNode }) {
  return <span className="font-extrabold text-yellow-400">{children}</span>;
}

function LiveSyncedCaptions({
  words,
  progress,
}: {
  words: SpokenWord[];
  progress: number;
}) {
  // Compute character-weighted start offsets (plus small punctuation pauses) for tight 1:1 speech sync
  const timeline = useMemo(() => {
    const weights = words.map((w) => {
      const base = Math.max(w.text.replace(/[^a-zA-Z0-9]/g, "").length, 2);
      const pause = /[,.!?]$/.test(w.text) ? 3.5 : 0;
      return (w.weight ?? base) + pause;
    });
    const sum = weights.reduce((a, b) => a + b, 0) || 1;
    let running = 0;
    return weights.map((wt) => {
      const start = running / sum;
      running += wt;
      const end = running / sum;
      return { start, end };
    });
  }, [words]);

  return (
    <div className="rounded-2xl border border-neutral-800/90 bg-neutral-950/90 px-3.5 py-2.5">
      <p className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 text-[13px] font-semibold leading-snug sm:text-sm">
        {words.map((word, idx) => {
          const slot = timeline[idx];
          const isCurrent = progress >= slot.start && progress < slot.end;
          const isSpoken = progress >= slot.start;
          return (
            <span
              key={`${word.text}-${idx}`}
              className={`inline-block transition-transform duration-150 ease-out ${
                isCurrent ? "scale-105" : "scale-100"
              } ${
                word.highlight
                  ? isSpoken
                    ? "font-extrabold text-yellow-400"
                    : "font-bold text-yellow-400/45"
                  : isCurrent
                    ? "text-white"
                    : isSpoken
                      ? "text-neutral-200"
                      : "text-neutral-500"
              }`}
            >
              {word.text}
            </span>
          );
        })}
      </p>
    </div>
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

  // Web Audio API refs for sample-accurate 0ms-gap audio & 60fps word sync
  const audioCtxRef = useRef<AudioContext | null>(null);
  const bufferCacheRef = useRef<Record<string, AudioBuffer>>({});
  const activeSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const clipStartCtxTimeRef = useRef<number>(0);
  const clipStartOffsetRef = useRef<number>(0);
  const actualDurationsRef = useRef<Record<string, number>>({});

  // Fallback HTMLAudio if Web Audio decode isn't finished yet
  const fallbackAudioRef = useRef<HTMLAudioElement | null>(null);

  const currentScene = SCENES[sceneIndex] ?? SCENES[0];
  const sceneKey = `${currentScene.id}-${lang}`;
  const playbackRate = AUDIO_PLAYBACK_RATE[lang];
  const rawClipDur = actualDurationsRef.current[sceneKey];
  const sceneDuration = rawClipDur ? rawClipDur / playbackRate : currentScene.duration[lang];
  const sceneProgress = Math.min(1, sceneTime / Math.max(sceneDuration, 0.1));

  const totalDuration = SCENES.reduce((acc, s) => {
    const k = `${s.id}-${lang}`;
    const d = actualDurationsRef.current[k];
    return acc + (d ? d / playbackRate : s.duration[lang]);
  }, 0);

  const elapsedBefore = SCENES.slice(0, sceneIndex).reduce((acc, s) => {
    const k = `${s.id}-${lang}`;
    const d = actualDurationsRef.current[k];
    return acc + (d ? d / playbackRate : s.duration[lang]);
  }, 0);

  const totalElapsed = Math.min(totalDuration, elapsedBefore + sceneTime);
  const progressPct = Math.min(100, (totalElapsed / Math.max(totalDuration, 0.1)) * 100);
  const isPortrait = aspect === "9:16";

  const ensureAudioContext = useCallback(() => {
    if (!audioCtxRef.current && typeof window !== "undefined") {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (Ctx) {
        audioCtxRef.current = new Ctx();
      }
    }
    if (audioCtxRef.current?.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  // Preload and decode all 6 MP3 buffers into memory for zero-delay Web Audio switching
  useEffect(() => {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    let cancelled = false;
    SCENES.forEach(async (s) => {
      const key = `${s.id}-${lang}`;
      if (bufferCacheRef.current[key]) return;
      try {
        const res = await fetch(`/audio/scene-${key}.mp3`);
        const arr = await res.arrayBuffer();
        if (cancelled) return;
        const decoded = await ctx.decodeAudioData(arr);
        bufferCacheRef.current[key] = decoded;
        actualDurationsRef.current[key] = decoded.duration;
      } catch {
        // Fallback audio handles network edge cases
      }
    });

    return () => {
      cancelled = true;
    };
  }, [lang, ensureAudioContext]);

  const stopActiveSound = useCallback(() => {
    if (activeSourceRef.current) {
      activeSourceRef.current.onended = null;
      try {
        activeSourceRef.current.stop();
      } catch {
        // Ignore if already stopped
      }
      activeSourceRef.current.disconnect();
      activeSourceRef.current = null;
    }
    if (fallbackAudioRef.current) {
      fallbackAudioRef.current.pause();
      fallbackAudioRef.current.onended = null;
      fallbackAudioRef.current = null;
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

  // Audio playback synchronized to AudioContext hardware clock
  useEffect(() => {
    stopActiveSound();
    if (!playing || muted) return;

    const ctx = ensureAudioContext();
    const key = `${currentScene.id}-${lang}`;
    const rate = AUDIO_PLAYBACK_RATE[lang];
    const buffer = bufferCacheRef.current[key];

    if (ctx && buffer) {
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.playbackRate.value = rate;
      src.connect(ctx.destination);

      const offsetSec = Math.min(sceneTime * rate, Math.max(0, buffer.duration - 0.05));
      clipStartCtxTimeRef.current = ctx.currentTime;
      clipStartOffsetRef.current = offsetSec;

      let intentionallyStopped = false;
      src.onended = () => {
        if (!intentionallyStopped) {
          advanceScene();
        }
      };

      src.start(0, offsetSec);
      activeSourceRef.current = src;

      return () => {
        intentionallyStopped = true;
        src.onended = null;
        try {
          src.stop();
        } catch {
          // ignore
        }
        src.disconnect();
      };
    }

    // Immediate fallback while buffer decodes on very first tap
    const audio = new Audio(`/audio/scene-${key}.mp3`);
    audio.playbackRate = rate;
    audio.currentTime = sceneTime * rate;
    fallbackAudioRef.current = audio;

    let intentionallyStopped = false;
    audio.onended = () => {
      if (!intentionallyStopped) {
        advanceScene();
      }
    };
    audio.play().catch(() => {});

    return () => {
      intentionallyStopped = true;
      audio.onended = null;
      audio.pause();
    };
  }, [playing, muted, currentScene.id, lang, advanceScene, stopActiveSound, ensureAudioContext]);

  // 60fps animation clock tightly locked to AudioContext.currentTime
  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;

      const ctx = audioCtxRef.current;
      const rate = AUDIO_PLAYBACK_RATE[lang];

      if (!muted && activeSourceRef.current && ctx) {
        const audioPos =
          (clipStartOffsetRef.current + (ctx.currentTime - clipStartCtxTimeRef.current) * rate) /
          rate;
        setSceneTime(Math.min(Math.max(0, audioPos), sceneDuration));
      } else if (!muted && fallbackAudioRef.current && !fallbackAudioRef.current.paused) {
        setSceneTime(Math.min(fallbackAudioRef.current.currentTime / rate, sceneDuration));
      } else {
        setSceneTime((prev) => {
          const next = prev + dt;
          if (muted && next >= sceneDuration) {
            advanceScene();
            return 0;
          }
          return Math.min(next, sceneDuration);
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, muted, lang, sceneDuration, advanceScene]);

  const restart = useCallback(() => {
    stopActiveSound();
    ensureAudioContext();
    setFinished(false);
    setSceneIndex(0);
    setSceneTime(0);
    setPlaying(true);
  }, [stopActiveSound, ensureAudioContext]);

  const jumpToScene = (idx: number) => {
    stopActiveSound();
    ensureAudioContext();
    setFinished(false);
    setSceneIndex(idx);
    setSceneTime(0);
    setPlaying(true);
  };

  const togglePlay = () => {
    ensureAudioContext();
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

  const mascotClass =
    currentScene.mascot === "cheer" ? "mascot-cheer" : "mascot-float";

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
                TikTok 9:16 Studio • Mascot + 1:1 Voice Sync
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
                stopActiveSound();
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
            ? "aspect-[9/16] w-full max-w-[400px] p-5 sm:p-6"
            : "aspect-video w-full max-w-5xl p-7 sm:p-10"
        }`}
      >
        <div className="motion-glow pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-yellow-400/12 blur-3xl" />

        {/* Tap to Start Overlay */}
        {!playing && totalElapsed === 0 && !finished && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/75 p-6 text-center backdrop-blur-sm">
            <img
              src="/mascot/mascot-wave.png"
              alt="Mascot"
              className="mascot-float mb-4 h-36 w-36 object-contain drop-shadow-[0_10px_28px_rgba(250,204,21,0.2)]"
            />
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-black shadow-2xl transition-all duration-200 hover:scale-105 hover:bg-yellow-400 active:scale-95"
            >
              <Play className="h-4 w-4 fill-black" />
              <span>{lang === "id" ? "Putar Video + Suara" : "Play Video + Voice"}</span>
            </button>
            <p className="mt-3 text-xs text-neutral-400">
              {aspect} • {Math.round(totalDuration)}s • ElevenLabs Voice + Animated Mascot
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
                <span className="eq-bar h-3 w-0.5 rounded-full bg-yellow-400" />
                <span
                  className="eq-bar h-3.5 w-0.5 rounded-full bg-yellow-400"
                  style={{ animationDelay: "120ms" }}
                />
                <span
                  className="eq-bar h-2.5 w-0.5 rounded-full bg-yellow-400"
                  style={{ animationDelay: "240ms" }}
                />
                <span
                  className="eq-bar h-3.5 w-0.5 rounded-full bg-yellow-400"
                  style={{ animationDelay: "80ms" }}
                />
              </div>
            )}
            <span className="font-mono text-xs text-neutral-400">
              {totalElapsed.toFixed(1)}s / {Math.round(totalDuration)}s
            </span>
          </div>
        </div>

        {/* Animated Stage Body (Mascot + Visual Card + 1:1 Voice-Synced Captions) */}
        <div
          key={`${currentScene.id}-${lang}`}
          className={`relative z-10 my-auto flex flex-col justify-between gap-3 py-2 ${
            isPortrait ? "" : "sm:flex-row sm:items-center sm:gap-8"
          }`}
        >
          {/* Animated Chibi Mascot */}
          <div
            className={`relative flex shrink-0 items-center justify-center ${
              isPortrait ? "h-36" : "sm:order-2 sm:h-64 sm:w-64"
            }`}
          >
            <div className="motion-glow pointer-events-none absolute h-28 w-28 rounded-full bg-yellow-400/15 blur-2xl" />
            <div key={currentScene.mascot} className="mascot-enter">
              <img
                src={MASCOT_SRC[currentScene.mascot]}
                alt="Roblox Dev Mascot"
                className={`${mascotClass} object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.9)] ${
                  isPortrait ? "h-36 w-36" : "h-56 w-56"
                }`}
              />
            </div>
          </div>

          {/* Visual Content + Synced Word-by-Word Captions */}
          <div className="min-w-0 flex-1 space-y-3">
            {currentScene.id === 0 && (
              <div className="motion-rise space-y-2.5">
                <h1
                  className={`font-extrabold leading-tight text-yellow-400 ${
                    isPortrait ? "text-xl" : "text-3xl"
                  }`}
                >
                  {lang === "id"
                    ? "Script Berantakan & Aset Dicolong?"
                    : "Messy Scripts & Stolen Assets?"}
                </h1>
                <div className="space-y-1.5 rounded-2xl border border-neutral-800 bg-neutral-950/90 p-3 text-xs text-neutral-200">
                  <p>
                    {lang === "id"
                      ? "• Script AI nyasar ke Workspace & StarterGui"
                      : "• AI scatters scripts into Workspace & StarterGui"}
                  </p>
                  <p>
                    {lang === "id" ? (
                      <>
                        • Aset di ReplicatedStorage →{" "}
                        <Highlight>gampang di-dump exploiter</Highlight>
                      </>
                    ) : (
                      <>
                        • Assets in ReplicatedStorage →{" "}
                        <Highlight>easy for exploiters to dump</Highlight>
                      </>
                    )}
                  </p>
                </div>
              </div>
            )}

            {currentScene.id === 1 && (
              <div className="motion-rise space-y-2">
                <h2
                  className={`font-extrabold leading-tight text-yellow-400 ${
                    isPortrait ? "text-xl" : "text-3xl"
                  }`}
                >
                  {lang === "id" ? "3 AI Skill Roblox Studio" : "3 Strict Roblox AI Skills"}
                </h2>
                <div className="space-y-1.5">
                  {[
                    {
                      name: "1. roblox-studio-architect",
                      desc:
                        lang === "id"
                          ? "Struktur rapi + anti-dump vault"
                          : "Clean hierarchy + asset vault",
                      at: 0.12,
                    },
                    {
                      name: "2. roblox-luau-const",
                      desc:
                        lang === "id"
                          ? "Luau modern: const vs local"
                          : "Modern strict Luau: const vs local",
                      at: 0.36,
                    },
                    {
                      name: "3. roblox-remote-security",
                      desc:
                        lang === "id"
                          ? "RemoteEvent anti-exploit"
                          : "Server-authoritative remotes",
                      at: 0.58,
                    },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className={`rounded-xl border px-3 py-2 transition-all duration-200 ${
                        sceneProgress >= item.at
                          ? "translate-x-0 border-neutral-700 bg-neutral-950 opacity-100"
                          : "-translate-x-2 border-neutral-900 bg-neutral-950/50 opacity-40"
                      }`}
                    >
                      <p className="font-mono text-xs font-bold text-yellow-400">{item.name}</p>
                      <p className="text-[11px] text-neutral-300">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentScene.id === 2 && (
              <div className="motion-rise space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-yellow-400">
                  <FolderTree className="h-3.5 w-3.5" />
                  <span>{lang === "id" ? "DataModel & Vault" : "DataModel & Vault"}</span>
                </div>
                <div className="space-y-1.5 rounded-2xl border border-neutral-800 bg-neutral-950 p-3 font-mono text-[11px]">
                  {[
                    { text: "ServerStorage.Assets → Master Vault", yellow: true, at: 0.1 },
                    {
                      text: "ServerScriptService.Service → AssetLoaderService",
                      yellow: false,
                      at: 0.3,
                    },
                    {
                      text: "ReplicatedStorage.Controllers → ShopController",
                      yellow: true,
                      at: 0.48,
                    },
                    {
                      text: "StarterGui.HUD.Frames.Center → Shop, Index",
                      yellow: false,
                      at: 0.68,
                    },
                  ].map((line) => (
                    <p
                      key={line.text}
                      className={`transition-opacity duration-200 ${
                        sceneProgress >= line.at ? "opacity-100" : "opacity-35"
                      } ${line.yellow ? "font-semibold text-yellow-400" : "text-neutral-300"}`}
                    >
                      {line.text}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {currentScene.id === 3 && (
              <div className="motion-rise space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-yellow-400">
                  <Code2 className="h-3.5 w-3.5" />
                  <span>{lang === "id" ? "Luau & Remote Aman" : "Luau & Safe Remotes"}</span>
                </div>
                <div className="space-y-1 rounded-2xl border border-neutral-800 bg-neutral-950 p-3 font-mono text-[11px]">
                  <p className="text-yellow-400">const Players = game:GetService(&quot;Players&quot;)</p>
                  <p className="text-yellow-400">const CONFIG = table.freeze(&#123; Price = 100 &#125;)</p>
                  <p className="text-neutral-300">local isOpen: boolean = false</p>
                </div>
                <div className="flex items-start gap-2 rounded-xl border border-neutral-800 bg-neutral-950 p-2.5 text-[11px] text-neutral-200">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-yellow-400" />
                  <span>
                    <Highlight>RemoteValidator</Highlight>: unknown, anti-NaN &amp; rate-limit
                  </span>
                </div>
              </div>
            )}

            {currentScene.id === 4 && (
              <div className="motion-rise space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-yellow-400">
                  <Terminal className="h-3.5 w-3.5" />
                  <span>{lang === "id" ? "Cara Pasang" : "Quick Install"}</span>
                </div>
                <div className="space-y-1.5 text-xs">
                  <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-2.5">
                    <p className="font-bold text-yellow-400">
                      1. {lang === "id" ? "Aktifkan MCP Studio" : "Enable Studio MCP"}
                    </p>
                    <p className="text-[11px] text-neutral-300">
                      Assistant → … → Manage MCP Servers
                    </p>
                  </div>
                  <div className="rounded-xl border border-neutral-700 bg-neutral-950 p-2.5">
                    <p className="font-bold text-yellow-400">
                      2. {lang === "id" ? "Install Skill" : "Run Command"}
                    </p>
                    <code className="mt-0.5 block break-all text-[11px] font-semibold text-yellow-400">
                      npx skills add jamorant404/roblox-dev-skills
                    </code>
                  </div>
                </div>
              </div>
            )}

            {currentScene.id === 5 && (
              <div className="motion-rise space-y-2 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-yellow-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{lang === "id" ? "Gratis & Open Source" : "Free & Open Source"}</span>
                </div>
                <h2
                  className={`font-extrabold text-yellow-400 ${
                    isPortrait ? "text-2xl" : "text-4xl"
                  }`}
                >
                  {lang === "id" ? "Coba Sekarang!" : "Try It Now!"}
                </h2>
                <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-3 font-mono text-xs">
                  <p className="font-bold text-white">roblox-dev-skills.vercel.app</p>
                  <p className="mt-0.5 text-yellow-400">github.com/jamorant404/roblox-dev-skills</p>
                </div>
              </div>
            )}

            {/* 1:1 Word-by-Word Live Voice Synced Caption Box */}
            <LiveSyncedCaptions words={currentScene.spoken[lang]} progress={sceneProgress} />
          </div>
        </div>

        {/* Smooth Bottom Progress Bar */}
        <div className="relative z-10 space-y-1.5">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-900">
            <div
              className="h-full rounded-full bg-yellow-400 transition-[width] duration-75 ease-linear"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] text-neutral-500">
            <span>@jamorant404</span>
            <span className="inline-flex items-center gap-1">
              <span>{aspect}</span>
              <ArrowRight className="h-2.5 w-2.5 text-yellow-400" />
              <span>roblox-dev-skills</span>
            </span>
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
