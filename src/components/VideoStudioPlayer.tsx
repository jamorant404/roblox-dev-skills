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
  Volume2,
  VolumeX,
  Download,
  Loader2,
  X,
} from "lucide-react";

type Lang = "id" | "en";
type Aspect = "9:16" | "16:9";
type MascotPose = "think" | "wave" | "teach" | "cheer";

type CaptionWord = {
  text: string;
  highlight?: boolean;
};

type CaptionChunk = {
  lines: CaptionWord[][];
  weight: number;
};

type FloatingBadge = {
  title: string;
  subtitle?: string;
  accent?: boolean;
  x: number; // normalized 0..1
  y: number; // normalized 0..1
  rot: number; // degrees
};

type SceneSpec = {
  id: number;
  mascot: MascotPose;
  duration: Record<Lang, number>;
  label: Record<Lang, string>;
  badges: Record<Lang, FloatingBadge[]>;
  chunks: Record<Lang, CaptionChunk[]>;
};

const AUDIO_PLAYBACK_RATE: Record<Lang, number> = {
  id: 1.03,
  en: 1.0,
};

const MASCOT_PATHS: Record<MascotPose, string> = {
  think: "/mascot/mascot-think.png",
  wave: "/mascot/mascot-wave.png",
  teach: "/mascot/mascot-teach.png",
  cheer: "/mascot/mascot-cheer.png",
};

const SCENES: SceneSpec[] = [
  {
    id: 0,
    mascot: "think",
    duration: { id: 9.36, en: 8.9 },
    label: { id: "01 • MASALAH", en: "01 • PROBLEM" },
    badges: {
      id: [
        { title: "Workspace?", subtitle: "Script nyasar", x: 0.22, y: 0.2, rot: -6 },
        { title: "EXPLOIT RISK", subtitle: "ReplicatedStorage", accent: true, x: 0.77, y: 0.24, rot: 5 },
      ],
      en: [
        { title: "Workspace?", subtitle: "Random scripts", x: 0.22, y: 0.2, rot: -6 },
        { title: "EXPLOIT RISK", subtitle: "ReplicatedStorage", accent: true, x: 0.77, y: 0.24, rot: 5 },
      ],
    },
    chunks: {
      id: [
        {
          weight: 22,
          lines: [
            [{ text: "JUJUR DEH," }],
            [{ text: "PASTI" }, { text: "KESEL BANGET", highlight: true }],
          ],
        },
        {
          weight: 26,
          lines: [
            [{ text: "KALAU NYURUH AI" }],
            [{ text: "NGEDIT" }, { text: "ROBLOX STUDIO", highlight: true }],
          ],
        },
        {
          weight: 24,
          lines: [
            [{ text: "EH SCRIPT-NYA MALAH" }],
            [{ text: "DITARUH" }, { text: "NGASAL", highlight: true }],
          ],
        },
        {
          weight: 30,
          lines: [
            [{ text: "DAN SEMUA ASET" }],
            [{ text: "GAMPANG" }, { text: "DICOLONG", highlight: true }],
            [{ text: "EXPLOITER?", highlight: true }],
          ],
        },
      ],
      en: [
        {
          weight: 20,
          lines: [
            [{ text: "BE HONEST," }],
            [{ text: "ISN'T IT" }, { text: "ANNOYING", highlight: true }],
          ],
        },
        {
          weight: 26,
          lines: [
            [{ text: "WHEN AI" }, { text: "SCATTERS SCRIPTS", highlight: true }],
            [{ text: "IN ROBLOX STUDIO" }],
          ],
        },
        {
          weight: 26,
          lines: [
            [{ text: "AND LEAVES YOUR" }],
            [{ text: "ASSETS" }, { text: "WIDE OPEN", highlight: true }],
          ],
        },
        {
          weight: 18,
          lines: [
            [{ text: "FOR" }, { text: "EXPLOITERS", highlight: true }],
            [{ text: "TO STEAL?" }],
          ],
        },
      ],
    },
  },
  {
    id: 1,
    mascot: "wave",
    duration: { id: 10.52, en: 9.5 },
    label: { id: "02 • SOLUSI", en: "02 • SOLUTION" },
    badges: {
      id: [
        { title: "01. Architect", subtitle: "DataModel Baku", accent: true, x: 0.24, y: 0.17, rot: -4 },
        { title: "02. Luau Const", subtitle: "const vs local", x: 0.76, y: 0.19, rot: 4 },
        { title: "03. Remote Sec", subtitle: "Anti-Exploit", accent: true, x: 0.5, y: 0.29, rot: 0 },
      ],
      en: [
        { title: "01. Architect", subtitle: "Strict Layout", accent: true, x: 0.24, y: 0.17, rot: -4 },
        { title: "02. Luau Const", subtitle: "const vs local", x: 0.76, y: 0.19, rot: 4 },
        { title: "03. Remote Sec", subtitle: "Anti-Exploit", accent: true, x: 0.5, y: 0.29, rot: 0 },
      ],
    },
    chunks: {
      id: [
        {
          weight: 24,
          lines: [
            [{ text: "NAH, KENALIN NIH," }],
            [{ text: "ROBLOX DEV SKILLS!", highlight: true }],
          ],
        },
        {
          weight: 28,
          lines: [
            [{ text: "3 SKILL AI", highlight: true }, { text: "KHUSUS" }],
            [{ text: "ROBLOX STUDIO MCP", highlight: true }],
          ],
        },
        {
          weight: 24,
          lines: [
            [{ text: "BIAR AI KERJA" }],
            [{ text: "SUPER RAPI &", highlight: true }],
            [{ text: "TERSTRUKTUR", highlight: true }],
          ],
        },
        {
          weight: 18,
          lines: [
            [{ text: "DAN PASTINYA" }],
            [{ text: "AMAN!", highlight: true }],
          ],
        },
      ],
      en: [
        {
          weight: 22,
          lines: [
            [{ text: "SAY HELLO TO" }],
            [{ text: "ROBLOX DEV SKILLS!", highlight: true }],
          ],
        },
        {
          weight: 26,
          lines: [
            [{ text: "3 FOCUSED" }, { text: "AI SKILLS", highlight: true }],
            [{ text: "FOR STUDIO MCP" }],
          ],
        },
        {
          weight: 24,
          lines: [
            [{ text: "KEEP EVERY PROJECT" }],
            [{ text: "CLEAN & FAST", highlight: true }],
          ],
        },
        {
          weight: 18,
          lines: [
            [{ text: "AND FULLY" }],
            [{ text: "SECURE!", highlight: true }],
          ],
        },
      ],
    },
  },
  {
    id: 2,
    mascot: "teach",
    duration: { id: 10.52, en: 10.1 },
    label: { id: "03 • STRUKTUR", en: "03 • LAYOUT" },
    badges: {
      id: [
        { title: "ServerStorage.Assets", subtitle: "Master Vault (Locked)", accent: true, x: 0.27, y: 0.17, rot: -3 },
        { title: "Controllers/", subtitle: "Shop & Index", x: 0.74, y: 0.21, rot: 4 },
        { title: "HUD.Frames.Center", subtitle: "Clean UI", x: 0.48, y: 0.29, rot: -1 },
      ],
      en: [
        { title: "ServerStorage.Assets", subtitle: "Master Vault (Locked)", accent: true, x: 0.27, y: 0.17, rot: -3 },
        { title: "Controllers/", subtitle: "Shop & Index", x: 0.74, y: 0.21, rot: 4 },
        { title: "HUD.Frames.Center", subtitle: "Clean UI", x: 0.48, y: 0.29, rot: -1 },
      ],
    },
    chunks: {
      id: [
        {
          weight: 22,
          lines: [
            [{ text: "PERTAMA, STRUKTUR" }],
            [{ text: "FOLDERNYA" }, { text: "RAPI!", highlight: true }],
          ],
        },
        {
          weight: 28,
          lines: [
            [{ text: "CONTROLLER UI" }],
            [{ text: "DI REPLICATED", highlight: true }],
            [{ text: "CONTROLLERS", highlight: true }],
          ],
        },
        {
          weight: 26,
          lines: [
            [{ text: "ASET PENTING DIKUNCI" }],
            [{ text: "DI" }, { text: "SERVERSTORAGE", highlight: true }],
          ],
        },
        {
          weight: 22,
          lines: [
            [{ text: "BARU MUNCUL" }],
            [{ text: "PAS DIPANGGIL AJA!", highlight: true }],
          ],
        },
      ],
      en: [
        {
          weight: 20,
          lines: [
            [{ text: "FIRST," }],
            [{ text: "ROCK-SOLID STRUCTURE!", highlight: true }],
          ],
        },
        {
          weight: 26,
          lines: [
            [{ text: "CONTROLLERS INSIDE" }],
            [{ text: "REPLICATEDSTORAGE", highlight: true }],
          ],
        },
        {
          weight: 26,
          lines: [
            [{ text: "MASTER ASSETS LOCKED" }],
            [{ text: "IN" }, { text: "SERVERSTORAGE", highlight: true }],
          ],
        },
        {
          weight: 20,
          lines: [
            [{ text: "STREAMED ONLY" }],
            [{ text: "WHEN NEEDED!", highlight: true }],
          ],
        },
      ],
    },
  },
  {
    id: 3,
    mascot: "teach",
    duration: { id: 9.74, en: 9.2 },
    label: { id: "04 • LUAU & AMAN", en: "04 • SECURITY" },
    badges: {
      id: [
        { title: "const CONFIG =", subtitle: "table.freeze({...})", accent: true, x: 0.26, y: 0.17, rot: -4 },
        { title: "local isOpen", subtitle: "Mutable State", x: 0.76, y: 0.21, rot: 4 },
        { title: "RemoteValidator", subtitle: "Anti-NaN + Rate Limit", accent: true, x: 0.5, y: 0.29, rot: 0 },
      ],
      en: [
        { title: "const CONFIG =", subtitle: "table.freeze({...})", accent: true, x: 0.26, y: 0.17, rot: -4 },
        { title: "local isOpen", subtitle: "Mutable State", x: 0.76, y: 0.21, rot: 4 },
        { title: "RemoteValidator", subtitle: "Anti-NaN + Rate Limit", accent: true, x: 0.5, y: 0.29, rot: 0 },
      ],
    },
    chunks: {
      id: [
        {
          weight: 24,
          lines: [
            [{ text: "KEDUA, KODING LUAU" }],
            [{ text: "MODERN BANGET!", highlight: true }],
          ],
        },
        {
          weight: 26,
          lines: [
            [{ text: "PAKAI" }, { text: "CONST & LOCAL", highlight: true }],
            [{ text: "SESUAI FUNGSI!" }],
          ],
        },
        {
          weight: 24,
          lines: [
            [{ text: "PLUS" }, { text: "REMOTE", highlight: true }],
            [{ text: "VALIDATOR", highlight: true }, { text: "ANTI" }, { text: "NAN", highlight: true }],
          ],
        },
        {
          weight: 22,
          lines: [
            [{ text: "DAN" }, { text: "LIMIT SPAM", highlight: true }],
            [{ text: "DARI EXPLOITER!" }],
          ],
        },
      ],
      en: [
        {
          weight: 22,
          lines: [
            [{ text: "SECOND, CLEAN" }],
            [{ text: "MODERN LUAU!", highlight: true }],
          ],
        },
        {
          weight: 24,
          lines: [
            [{ text: "USING" }, { text: "CONST & LOCAL", highlight: true }],
            [{ text: "THE RIGHT WAY" }],
          ],
        },
        {
          weight: 24,
          lines: [
            [{ text: "PLUS" }, { text: "REMOTEVALIDATOR", highlight: true }],
            [{ text: "TO REJECT" }, { text: "NAN", highlight: true }],
          ],
        },
        {
          weight: 18,
          lines: [
            [{ text: "AND STOP" }],
            [{ text: "REMOTE SPAM COLD!", highlight: true }],
          ],
        },
      ],
    },
  },
  {
    id: 4,
    mascot: "teach",
    duration: { id: 11.69, en: 10.8 },
    label: { id: "05 • CARA PASANG", en: "05 • INSTALL" },
    badges: {
      id: [
        { title: "1. Studio MCP", subtitle: "Manage MCP Servers", x: 0.25, y: 0.17, rot: -4 },
        { title: "2. npx skills add", subtitle: "jamorant404/roblox-dev-skills", accent: true, x: 0.62, y: 0.26, rot: 2 },
      ],
      en: [
        { title: "1. Studio MCP", subtitle: "Manage MCP Servers", x: 0.25, y: 0.17, rot: -4 },
        { title: "2. npx skills add", subtitle: "jamorant404/roblox-dev-skills", accent: true, x: 0.62, y: 0.26, rot: 2 },
      ],
    },
    chunks: {
      id: [
        {
          weight: 20,
          lines: [
            [{ text: "CARA PASANGNYA?" }],
            [{ text: "GAMPANG POL!", highlight: true }],
          ],
        },
        {
          weight: 28,
          lines: [
            [{ text: "NYALAIN" }, { text: "MANAGE MCP", highlight: true }],
            [{ text: "DI ROBLOX STUDIO" }],
          ],
        },
        {
          weight: 24,
          lines: [
            [{ text: "TERUS JALANIN" }],
            [{ text: "NPX SKILLS ADD", highlight: true }],
          ],
        },
        {
          weight: 26,
          lines: [
            [{ text: "JAMORANT404 /", highlight: true }],
            [{ text: "ROBLOX-DEV-SKILLS!", highlight: true }],
          ],
        },
      ],
      en: [
        {
          weight: 20,
          lines: [
            [{ text: "SETUP TAKES" }],
            [{ text: "TEN SECONDS!", highlight: true }],
          ],
        },
        {
          weight: 24,
          lines: [
            [{ text: "ENABLE" }, { text: "MANAGE MCP", highlight: true }],
            [{ text: "IN STUDIO" }],
          ],
        },
        {
          weight: 22,
          lines: [
            [{ text: "THEN RUN" }],
            [{ text: "NPX SKILLS ADD", highlight: true }],
          ],
        },
        {
          weight: 26,
          lines: [
            [{ text: "JAMORANT404 /", highlight: true }],
            [{ text: "ROBLOX-DEV-SKILLS!", highlight: true }],
          ],
        },
      ],
    },
  },
  {
    id: 5,
    mascot: "cheer",
    duration: { id: 7.74, en: 7.6 },
    label: { id: "06 • COBA SEKARANG!", en: "06 • TRY NOW!" },
    badges: {
      id: [
        { title: "FREE & OPEN SOURCE", subtitle: "MIT License", accent: true, x: 0.5, y: 0.16, rot: 0 },
        { title: "roblox-dev-skills.vercel.app", subtitle: "github.com/jamorant404", x: 0.5, y: 0.27, rot: 0 },
      ],
      en: [
        { title: "FREE & OPEN SOURCE", subtitle: "MIT License", accent: true, x: 0.5, y: 0.16, rot: 0 },
        { title: "roblox-dev-skills.vercel.app", subtitle: "github.com/jamorant404", x: 0.5, y: 0.27, rot: 0 },
      ],
    },
    chunks: {
      id: [
        {
          weight: 26,
          lines: [
            [{ text: "SEMUANYA" }, { text: "GRATIS", highlight: true }],
            [{ text: "DAN" }, { text: "OPEN SOURCE", highlight: true }],
          ],
        },
        {
          weight: 28,
          lines: [
            [{ text: "ROBLOX-DEV-SKILLS", highlight: true }],
            [{ text: ".VERCEL.APP!", highlight: true }],
          ],
        },
        {
          weight: 24,
          lines: [
            [{ text: "JANGAN LUPA" }, { text: "SAVE & SHARE", highlight: true }],
            [{ text: "KE TEMEN DEV KAMU!" }],
          ],
        },
      ],
      en: [
        {
          weight: 24,
          lines: [
            [{ text: "COMPLETELY" }, { text: "FREE", highlight: true }],
            [{ text: "AND" }, { text: "OPEN SOURCE", highlight: true }],
          ],
        },
        {
          weight: 26,
          lines: [
            [{ text: "ROBLOX-DEV-SKILLS", highlight: true }],
            [{ text: ".VERCEL.APP!", highlight: true }],
          ],
        },
        {
          weight: 22,
          lines: [
            [{ text: "HIT" }, { text: "SAVE & SHARE", highlight: true }],
            [{ text: "WITH YOUR DEV SQUAD!" }],
          ],
        },
      ],
    },
  },
];

function easeOutBack(x: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

function easeOutCubic(x: number): number {
  return 1 - Math.pow(1 - x, 3);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

type FrameRenderParams = {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  aspect: Aspect;
  lang: Lang;
  scene: SceneSpec;
  sceneTime: number;
  sceneDuration: number;
  totalProgress: number;
  totalElapsed: number;
  totalDuration: number;
  audioEnergy: number; // 0..1 live voice bounce
  mascots: Partial<Record<MascotPose, HTMLImageElement>>;
};

function renderCanvasFrame({
  ctx,
  w,
  h,
  aspect,
  lang,
  scene,
  sceneTime,
  sceneDuration,
  totalProgress,
  totalElapsed,
  totalDuration,
  audioEnergy,
  mascots,
}: FrameRenderParams) {
  const isPortrait = aspect === "9:16";
  const progress = Math.min(1, sceneTime / Math.max(sceneDuration, 0.1));
  const timeGlobal = totalElapsed;

  // 1. Pure black base + subtle moving grid
  ctx.fillStyle = "#040405";
  ctx.fillRect(0, 0, w, h);

  const gridSize = isPortrait ? 64 : 72;
  const gridShift = (timeGlobal * 18) % gridSize;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.045)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let gx = 0; gx <= w; gx += gridSize) {
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, h);
  }
  for (let gy = gridShift - gridSize; gy <= h; gy += gridSize) {
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
  }
  ctx.stroke();

  // 2. Soft yellow radial spotlight behind character
  const spotX = isPortrait ? w * 0.5 : w * 0.68;
  const spotY = isPortrait ? h * 0.54 : h * 0.52;
  const spotR = isPortrait ? w * 0.68 : h * 0.65;
  const pulse = 0.13 + audioEnergy * 0.09 + Math.sin(timeGlobal * 2.5) * 0.025;
  const grad = ctx.createRadialGradient(spotX, spotY, 10, spotX, spotY, spotR);
  grad.addColorStop(0, `rgba(250, 204, 21, ${pulse.toFixed(3)})`);
  grad.addColorStop(0.55, "rgba(250, 204, 21, 0.03)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // 3. Top pill badge + timer
  const padX = isPortrait ? 52 : 68;
  const topY = isPortrait ? 58 : 48;
  ctx.font = `700 ${isPortrait ? 26 : 24}px "JetBrains Mono", ui-monospace, monospace`;
  const pillLabel = scene.label[lang];
  const pillTextW = ctx.measureText(pillLabel).width;
  const pillW = pillTextW + 52;
  const pillH = isPortrait ? 54 : 48;

  ctx.fillStyle = "rgba(15, 15, 18, 0.92)";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, padX, topY, pillW, pillH, pillH / 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#facc15";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(pillLabel, padX + 26, topY + pillH / 2 + 1);

  ctx.fillStyle = "rgba(212, 212, 216, 0.85)";
  ctx.textAlign = "right";
  ctx.fillText(
    `${totalElapsed.toFixed(1)}s / ${Math.round(totalDuration)}s`,
    w - padX,
    topY + pillH / 2 + 1
  );

  // 4. Floating topic badges behind/above character (clamped inside safe margins)
  const badges = scene.badges[lang];
  badges.forEach((badge, idx) => {
    const enterT = Math.min(1, Math.max(0, (sceneTime - idx * 0.16) / 0.36));
    const scale = easeOutBack(enterT);
    const alpha = easeOutCubic(enterT);
    if (alpha <= 0.01) return;

    ctx.font = `800 ${isPortrait ? 30 : 28}px "Inter", system-ui, sans-serif`;
    const titleW = ctx.measureText(badge.title).width;
    ctx.font = `600 ${isPortrait ? 22 : 20}px "JetBrains Mono", monospace`;
    const subW = badge.subtitle ? ctx.measureText(badge.subtitle).width : 0;

    const cardW = Math.min(w - 96, Math.max(titleW, subW) + 54);
    const cardH = badge.subtitle ? (isPortrait ? 96 : 88) : isPortrait ? 66 : 62;

    const rawBx = isPortrait ? w * badge.x : w * (0.12 + badge.x * 0.42);
    const bx = Math.max(cardW / 2 + 44, Math.min(w - cardW / 2 - 44, rawBx));
    const by =
      (isPortrait ? h * badge.y : h * (0.2 + idx * 0.22)) +
      Math.sin(timeGlobal * 2.2 + idx * 1.7) * 8;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(bx, by);
    ctx.rotate((badge.rot * Math.PI) / 180);
    ctx.scale(scale, scale);

    ctx.fillStyle = "rgba(12, 12, 14, 0.92)";
    ctx.strokeStyle = badge.accent ? "rgba(250, 204, 21, 0.75)" : "rgba(255, 255, 255, 0.18)";
    ctx.lineWidth = badge.accent ? 2.5 : 2;
    drawRoundedRect(ctx, -cardW / 2, -cardH / 2, cardW, cardH, 22);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${isPortrait ? 30 : 28}px "Inter", system-ui, sans-serif`;
    ctx.fillStyle = badge.accent ? "#facc15" : "#ffffff";
    ctx.fillText(badge.title, 0, badge.subtitle ? -15 : 0, cardW - 28);

    if (badge.subtitle) {
      ctx.font = `600 ${isPortrait ? 22 : 20}px "JetBrains Mono", monospace`;
      ctx.fillStyle = "#d4d4d8";
      ctx.fillText(badge.subtitle, 0, 20, cardW - 28);
    }

    ctx.restore();
  });

  // 5. Big Centered Animated Mascot (matching TikTok commentary style!)
  const mascotImg = mascots[scene.mascot];
  if (mascotImg && mascotImg.complete && mascotImg.naturalWidth > 0) {
    const enterT = Math.min(1, sceneTime / 0.34);
    const popScale = easeOutBack(enterT);
    const voiceBounce = 1 + audioEnergy * 0.045;
    const floatY =
      scene.mascot === "cheer"
        ? Math.sin(timeGlobal * 5.2) * 16
        : Math.sin(timeGlobal * 2.8) * 10;
    const tilt =
      scene.mascot === "cheer"
        ? Math.sin(timeGlobal * 4.5) * 0.04
        : Math.sin(timeGlobal * 2.1) * 0.025;

    const charSize = isPortrait ? 800 : 700;
    const charX = isPortrait ? w * 0.5 : w * 0.72;
    const charY = (isPortrait ? h * 0.59 : h * 0.55) + floatY;

    ctx.save();
    ctx.globalAlpha = easeOutCubic(enterT);
    ctx.translate(charX, charY);
    ctx.rotate(tilt);
    ctx.scale(popScale * voiceBounce, popScale * voiceBounce);
    ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
    ctx.shadowBlur = 32;
    ctx.drawImage(mascotImg, -charSize / 2, -charSize / 2, charSize, charSize);
    ctx.restore();
  }

  // 6. Bold Chunked TikTok Captions right over lower-chest area (ZERO delay, pure color highlight!)
  const chunks = scene.chunks[lang];
  const totalWeight = chunks.reduce((a, c) => a + c.weight, 0) || 1;
  let runningW = 0;
  let activeChunk = chunks[0];
  let chunkLocalProgress = 0;

  for (const ch of chunks) {
    const startFrac = runningW / totalWeight;
    runningW += ch.weight;
    const endFrac = runningW / totalWeight;
    if (progress >= startFrac && (progress <= endFrac || ch === chunks[chunks.length - 1])) {
      activeChunk = ch;
      chunkLocalProgress = Math.min(1, (progress - startFrac) / Math.max(endFrac - startFrac, 0.01));
      break;
    }
  }

  if (activeChunk) {
    const popT = Math.min(1, chunkLocalProgress / 0.18);
    const baseFontSize = isPortrait ? 58 : 54;
    const maxSafeWidth = isPortrait ? w - 148 : w * 0.52;

    ctx.font = `900 ${baseFontSize}px "Inter", "Segoe UI", system-ui, sans-serif`;
    const baseSpaceW = baseFontSize * 0.26;
    let widestLineW = 0;
    for (const lineWords of activeChunk.lines) {
      const lw =
        lineWords.reduce((sum, wd) => sum + ctx.measureText(wd.text).width, 0) +
        Math.max(0, lineWords.length - 1) * baseSpaceW;
      if (lw > widestLineW) widestLineW = lw;
    }

    const fitRatio = widestLineW > maxSafeWidth ? maxSafeWidth / widestLineW : 1;
    const fontSize = Math.round(baseFontSize * fitRatio);
    const lineGap = Math.round((isPortrait ? 74 : 68) * Math.max(0.78, fitRatio));
    const chunkScale = 0.9 + 0.1 * easeOutBack(popT);
    const captionX = isPortrait ? w * 0.5 : w * 0.34;
    const captionY = isPortrait ? h * 0.72 : h * 0.74;

    ctx.save();
    ctx.translate(captionX, captionY);
    ctx.scale(chunkScale, chunkScale);
    ctx.font = `900 ${fontSize}px "Inter", "Segoe UI", system-ui, sans-serif`;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.lineJoin = "round";
    ctx.miterLimit = 2;

    const totalLinesH = (activeChunk.lines.length - 1) * lineGap;
    const spaceW = fontSize * 0.26;

    activeChunk.lines.forEach((lineWords, lineIdx) => {
      const widths = lineWords.map((wd) => ctx.measureText(wd.text).width);
      const totalLineW =
        widths.reduce((a, b) => a + b, 0) + Math.max(0, lineWords.length - 1) * spaceW;

      let cursorX = -totalLineW / 2;
      const ly = -totalLinesH / 2 + lineIdx * lineGap;

      lineWords.forEach((wd, wIdx) => {
        ctx.shadowColor = "rgba(0, 0, 0, 0.95)";
        ctx.shadowBlur = 16;
        ctx.shadowOffsetY = 5;
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = Math.max(10, Math.round(fontSize * 0.24));
        ctx.strokeText(wd.text, cursorX, ly);

        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        ctx.fillStyle = wd.highlight ? "#facc15" : "#ffffff";
        ctx.fillText(wd.text, cursorX, ly);

        cursorX += widths[wIdx] + spaceW;
      });
    });

    ctx.restore();
  }

  // 7. Bottom Progress Bar + Watermark
  const barY = h - (isPortrait ? 74 : 56);
  const barW = w - padX * 2;
  ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
  drawRoundedRect(ctx, padX, barY, barW, 10, 5);
  ctx.fill();

  ctx.fillStyle = "#facc15";
  drawRoundedRect(ctx, padX, barY, Math.max(10, barW * totalProgress), 10, 5);
  ctx.fill();

  ctx.font = `600 ${isPortrait ? 22 : 20}px "JetBrains Mono", monospace`;
  ctx.fillStyle = "rgba(163, 163, 163, 0.85)";
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillText("@jamorant404", padX, barY + 32);

  ctx.textAlign = "right";
  ctx.fillText("roblox-dev-skills.vercel.app", w - padX, barY + 32);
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
  const [exporting, setExporting] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mascotImgsRef = useRef<Partial<Record<MascotPose, HTMLImageElement>>>({});

  // Web Audio API refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const freqDataRef = useRef<Uint8Array<ArrayBuffer> | null>(null);
  const streamDestRef = useRef<MediaStreamAudioDestinationNode | null>(null);
  const bufferCacheRef = useRef<Record<string, AudioBuffer>>({});
  const activeSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const clipStartCtxTimeRef = useRef<number>(0);
  const clipStartOffsetRef = useRef<number>(0);
  const actualDurationsRef = useRef<Record<string, number>>({});
  const fallbackAudioRef = useRef<HTMLAudioElement | null>(null);
  const sceneTimeRef = useRef<number>(0);
  const lastUiSyncRef = useRef<number>(0);

  // MediaRecorder refs for 1-click Video Download
  const recorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const exportingRef = useRef<boolean>(false);
  exportingRef.current = exporting;

  const isPortrait = aspect === "9:16";
  const canvasW = isPortrait ? 1080 : 1920;
  const canvasH = isPortrait ? 1920 : 1080;

  const currentScene = SCENES[sceneIndex] ?? SCENES[0];
  const playbackRate = AUDIO_PLAYBACK_RATE[lang];
  const sceneKey = `${currentScene.id}-${lang}`;
  const rawDur = actualDurationsRef.current[sceneKey];
  const sceneDuration = rawDur ? rawDur / playbackRate : currentScene.duration[lang];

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
  const totalProgress = Math.min(1, totalElapsed / Math.max(totalDuration, 0.1));

  // Preload mascot PNGs
  useEffect(() => {
    (Object.keys(MASCOT_PATHS) as MascotPose[]).forEach((pose) => {
      if (mascotImgsRef.current[pose]) return;
      const img = new Image();
      img.src = MASCOT_PATHS[pose];
      mascotImgsRef.current[pose] = img;
    });
  }, []);

  const ensureAudioContext = useCallback(() => {
    if (!audioCtxRef.current && typeof window !== "undefined") {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (Ctx) {
        const ctx = new Ctx();
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 128;
        const streamDest = ctx.createMediaStreamDestination();
        audioCtxRef.current = ctx;
        analyserRef.current = analyser;
        freqDataRef.current = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
        streamDestRef.current = streamDest;
      }
    }
    if (audioCtxRef.current?.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  // Preload & decode all MP3 buffers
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
        // Fallback handles edge cases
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
        // ignore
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

  const finishRecording = useCallback(() => {
    const rec = recorderRef.current;
    if (rec && rec.state !== "inactive") {
      rec.stop();
    }
    setExporting(false);
  }, []);

  const advanceScene = useCallback(() => {
    setSceneIndex((idx) => {
      if (idx + 1 >= SCENES.length) {
        setPlaying(false);
        setFinished(true);
        if (exportingRef.current) {
          finishRecording();
        }
        return idx;
      }
      sceneTimeRef.current = 0;
      setSceneTime(0);
      return idx + 1;
    });
  }, [finishRecording]);

  // Synchronized Audio Playback
  useEffect(() => {
    stopActiveSound();
    if (!playing || (muted && !exporting)) return;

    const ctx = ensureAudioContext();
    const key = `${currentScene.id}-${lang}`;
    const rate = AUDIO_PLAYBACK_RATE[lang];
    const buffer = bufferCacheRef.current[key];

    if (ctx && buffer) {
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.playbackRate.value = rate;

      if (analyserRef.current) {
        src.connect(analyserRef.current);
      }
      if (!muted) {
        src.connect(ctx.destination);
      }
      if (streamDestRef.current) {
        src.connect(streamDestRef.current);
      }

      const offsetSec = Math.min(sceneTimeRef.current * rate, Math.max(0, buffer.duration - 0.04));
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

    const audio = new Audio(`/audio/scene-${key}.mp3`);
    audio.playbackRate = rate;
    audio.currentTime = sceneTimeRef.current * rate;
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
  }, [
    playing,
    muted,
    exporting,
    currentScene.id,
    lang,
    advanceScene,
    stopActiveSound,
    ensureAudioContext,
  ]);

  // 60fps Canvas Render & Clock Loop (zero React re-render churn)
  useEffect(() => {
    let last = performance.now();
    let rafId = 0;

    const draw = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;

      let localTime = sceneTimeRef.current;
      if (playing) {
        const ctx = audioCtxRef.current;
        const rate = AUDIO_PLAYBACK_RATE[lang];

        if ((!muted || exporting) && activeSourceRef.current && ctx) {
          const audioPos =
            (clipStartOffsetRef.current + (ctx.currentTime - clipStartCtxTimeRef.current) * rate) /
            rate;
          localTime = Math.min(Math.max(0, audioPos), sceneDuration);
          sceneTimeRef.current = localTime;
        } else if (!muted && fallbackAudioRef.current && !fallbackAudioRef.current.paused) {
          localTime = Math.min(fallbackAudioRef.current.currentTime / rate, sceneDuration);
          sceneTimeRef.current = localTime;
        } else {
          localTime = Math.min(sceneTimeRef.current + dt, sceneDuration);
          if (muted && !exporting && localTime >= sceneDuration) {
            sceneTimeRef.current = 0;
            advanceScene();
            localTime = 0;
          } else {
            sceneTimeRef.current = localTime;
          }
        }

        if (now - lastUiSyncRef.current > 100) {
          lastUiSyncRef.current = now;
          setSceneTime(localTime);
        }
      }

      // Compute smooth audio energy for mascot bounce
      let energy = 0;
      if (playing && analyserRef.current && freqDataRef.current) {
        analyserRef.current.getByteFrequencyData(freqDataRef.current);
        let sum = 0;
        const bins = Math.min(20, freqDataRef.current.length);
        for (let i = 0; i < bins; i++) {
          sum += freqDataRef.current[i];
        }
        energy = Math.min(1, sum / (bins * 170));
      }

      const liveElapsed = Math.min(totalDuration, elapsedBefore + localTime);
      const liveProgress = Math.min(1, liveElapsed / Math.max(totalDuration, 0.1));

      const canvas = canvasRef.current;
      if (canvas) {
        const c2d = canvas.getContext("2d");
        if (c2d) {
          renderCanvasFrame({
            ctx: c2d,
            w: canvasW,
            h: canvasH,
            aspect,
            lang,
            scene: currentScene,
            sceneTime: localTime,
            sceneDuration,
            totalProgress: liveProgress,
            totalElapsed: liveElapsed,
            totalDuration,
            audioEnergy: energy,
            mascots: mascotImgsRef.current,
          });
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [
    playing,
    muted,
    exporting,
    lang,
    aspect,
    canvasW,
    canvasH,
    currentScene,
    sceneDuration,
    totalDuration,
    elapsedBefore,
    advanceScene,
  ]);

  const restart = useCallback(() => {
    stopActiveSound();
    ensureAudioContext();
    sceneTimeRef.current = 0;
    setFinished(false);
    setSceneIndex(0);
    setSceneTime(0);
    setPlaying(true);
  }, [stopActiveSound, ensureAudioContext]);

  const jumpToScene = (idx: number) => {
    if (exporting) return;
    stopActiveSound();
    ensureAudioContext();
    sceneTimeRef.current = 0;
    setFinished(false);
    setSceneIndex(idx);
    setSceneTime(0);
    setPlaying(true);
  };

  const togglePlay = () => {
    if (exporting) return;
    ensureAudioContext();
    if (finished) {
      restart();
      return;
    }
    setPlaying((p) => !p);
  };

  // 1-Click Export & Download Video (.webm / .mp4 with Voiceover Audio)
  const startDownloadVideo = async () => {
    if (exporting) return;
    const canvas = canvasRef.current;
    const ctx = ensureAudioContext();
    if (!canvas || !ctx || !streamDestRef.current) return;

    // Ensure every scene MP3 is decoded before starting recording for zero-gap export
    for (const s of SCENES) {
      const key = `${s.id}-${lang}`;
      if (!bufferCacheRef.current[key]) {
        const res = await fetch(`/audio/scene-${key}.mp3`);
        const arr = await res.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arr);
        bufferCacheRef.current[key] = decoded;
        actualDurationsRef.current[key] = decoded.duration;
      }
    }

    stopActiveSound();
    recordedChunksRef.current = [];

    const canvasStream = canvas.captureStream(60);
    const combinedTracks = [
      ...canvasStream.getVideoTracks(),
      ...streamDestRef.current.stream.getAudioTracks(),
    ];
    const combinedStream = new MediaStream(combinedTracks);

    const preferredTypes = [
      "video/webm;codecs=vp9,opus",
      "video/webm;codecs=vp8,opus",
      "video/webm",
      "video/mp4",
    ];
    const mimeType = preferredTypes.find((t) => MediaRecorder.isTypeSupported(t)) || "";

    const recorder = new MediaRecorder(combinedStream, {
      ...(mimeType ? { mimeType } : {}),
      videoBitsPerSecond: 8_000_000,
      audioBitsPerSecond: 192_000,
    });

    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) {
        recordedChunksRef.current.push(ev.data);
      }
    };

    recorder.onstop = () => {
      const outType = mimeType || "video/webm";
      const ext = outType.includes("mp4") ? "mp4" : "webm";
      const blob = new Blob(recordedChunksRef.current, { type: outType });
      if (blob.size > 0) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `roblox-dev-skills-${aspect === "9:16" ? "tiktok-9x16" : "youtube-16x9"}-${lang}.${ext}`;
        a.click();
        URL.revokeObjectURL(url);
      }
    };

    recorderRef.current = recorder;
    recorder.start(250);
    sceneTimeRef.current = 0;
    setExporting(true);
    setFinished(false);
    setSceneIndex(0);
    setSceneTime(0);
    setPlaying(true);
  };

  const cancelExport = () => {
    const rec = recorderRef.current;
    if (rec && rec.state !== "inactive") {
      rec.ondataavailable = null;
      rec.onstop = null;
      rec.stop();
    }
    recordedChunksRef.current = [];
    setExporting(false);
    setPlaying(false);
    stopActiveSound();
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
      } else if (e.key.toLowerCase() === "r" && !exporting) {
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
                TikTok 9:16 Studio • Mascot + Video Export
              </p>
              <p className="text-[11px] text-neutral-400">
                Space: Play/Pause • M: Mute • R: Restart • H: Hide UI
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {exporting ? (
              <button
                type="button"
                onClick={cancelExport}
                className="inline-flex items-center gap-1.5 rounded-xl border border-yellow-400 bg-yellow-400 px-3.5 py-1.5 text-xs font-bold text-black transition hover:bg-yellow-300"
              >
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>
                  Rendering {totalElapsed.toFixed(0)}s/{Math.round(totalDuration)}s
                </span>
                <X className="ml-1 h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={startDownloadVideo}
                className="inline-flex items-center gap-1.5 rounded-xl bg-yellow-400 px-3.5 py-1.5 text-xs font-bold text-black transition hover:bg-yellow-300 active:scale-95"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Video</span>
              </button>
            )}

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
              disabled={exporting}
              onClick={() => {
                stopActiveSound();
                sceneTimeRef.current = 0;
                setLang((l) => (l === "id" ? "en" : "id"));
                setSceneTime(0);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-800 bg-black px-3 py-1.5 text-xs font-medium text-white transition hover:border-yellow-400 hover:text-yellow-400 disabled:opacity-40"
            >
              <Languages className="h-3.5 w-3.5 text-yellow-400" />
              <span>{lang === "id" ? "ID" : "EN"}</span>
            </button>

            <button
              type="button"
              disabled={exporting}
              onClick={() => setAspect((a) => (a === "9:16" ? "16:9" : "9:16"))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-800 bg-black px-3 py-1.5 text-xs font-medium text-white transition hover:border-yellow-400 hover:text-yellow-400 disabled:opacity-40"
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
              <span>Clean</span>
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

      {/* 60fps 1080p HD Canvas Stage */}
      <div
        className={`relative overflow-hidden rounded-3xl border border-neutral-800 bg-black shadow-[0_0_90px_-24px_rgba(250,204,21,0.22)] ${
          isPortrait ? "aspect-[9/16] w-full max-w-[400px]" : "aspect-video w-full max-w-5xl"
        }`}
      >
        <canvas
          ref={canvasRef}
          width={canvasW}
          height={canvasH}
          className="h-full w-full object-contain"
        />

        {/* Tap to Start Overlay */}
        {!playing && totalElapsed === 0 && !finished && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 p-6 text-center backdrop-blur-[2px]">
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-black shadow-2xl transition-all duration-200 hover:scale-105 hover:bg-yellow-400 active:scale-95"
            >
              <Play className="h-4 w-4 fill-black" />
              <span>{lang === "id" ? "Putar Video + Suara" : "Play Video + Voice"}</span>
            </button>
            <button
              type="button"
              onClick={startDownloadVideo}
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-black/90 px-5 py-2 text-xs font-semibold text-yellow-400 transition hover:border-yellow-400"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{lang === "id" ? "Atau Download Video" : "Or Download Video"}</span>
            </button>
          </div>
        )}
      </div>

      {/* Bottom Playback & Scene Scrubber */}
      {!cleanMode && (
        <div className="mt-4 flex w-full max-w-5xl flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-950/90 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={exporting}
                onClick={togglePlay}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-black transition hover:bg-yellow-400 disabled:opacity-40"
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
                disabled={exporting}
                onClick={restart}
                className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-800 bg-black px-3.5 py-2 text-xs font-medium text-white transition hover:border-yellow-400 hover:text-yellow-400 disabled:opacity-40"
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
                    disabled={exporting}
                    onClick={() => jumpToScene(idx)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition disabled:opacity-40 ${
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
