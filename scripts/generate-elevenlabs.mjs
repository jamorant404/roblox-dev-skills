#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const VOICE_ID = process.env.ELEVENLABS_VOICE_ID || "TX3LPaxmHKxFdv7VOQHJ"; // Liam (premade young energetic voice)
const API_KEY = process.env.ELEVENLABS_API_KEY;

if (!API_KEY) {
  console.error("Missing ELEVENLABS_API_KEY environment variable.");
  console.error("PowerShell example: $env:ELEVENLABS_API_KEY='sk_...'; node scripts/generate-elevenlabs.mjs");
  process.exit(1);
}

const OUT_DIR = path.join(process.cwd(), "public", "audio");
fs.mkdirSync(OUT_DIR, { recursive: true });

const CLIPS = [
  {
    file: "scene-0-id.mp3",
    text: "Jujur deh, pasti kesel banget kan kalau nyuruh AI ngedit Roblox Studio, eh script-nya malah ditaruh ngasal, dan semua aset gampang banget dicolong exploiter?",
  },
  {
    file: "scene-1-id.mp3",
    text: "Nah, kenalin nih, Roblox Dev Skills! Tiga skill AI khusus buat Roblox Studio MCP, biar AI kerja super rapi, terstruktur, dan pastinya aman!",
  },
  {
    file: "scene-2-id.mp3",
    text: "Pertama, struktur foldernya langsung rapi! Controller UI masuk ke ReplicatedStorage Controllers, dan aset penting dikunci di ServerStorage, baru muncul pas dipanggil aja!",
  },
  {
    file: "scene-3-id.mp3",
    text: "Kedua, koding Luau-nya juga modern banget, pakai const dan local sesuai fungsi! Plus ada RemoteValidator buat ngeblokir NaN dan nge-limit spam dari exploiter!",
  },
  {
    file: "scene-4-id.mp3",
    text: "Cara pasangnya? Gampang pol! Tinggal nyalain Manage MCP Servers di Roblox Studio, terus jalanin aja npx skills add jamorant404 slash roblox dev skills!",
  },
  {
    file: "scene-5-id.mp3",
    text: "Semuanya gratis dan open source di roblox dev skills dot vercel dot app! Jangan lupa save dan share ke temen dev Roblox kamu ya!",
  },
  {
    file: "scene-0-en.mp3",
    text: "Okay, be honest! Isn't it super annoying when AI scatters scripts everywhere in Roblox Studio and leaves your assets wide open for exploiters?",
  },
  {
    file: "scene-1-en.mp3",
    text: "Say hello to Roblox Dev Skills! Three focused AI skills for Roblox Studio MCP that keep every project super clean, fast, and secure!",
  },
  {
    file: "scene-2-en.mp3",
    text: "First, rock-solid structure! UI controllers go straight into ReplicatedStorage Controllers, and your master assets stay locked safely in ServerStorage until needed!",
  },
  {
    file: "scene-3-en.mp3",
    text: "Second, clean modern Luau using const and local the right way, plus RemoteValidator to reject NaN payloads and stop remote spam cold!",
  },
  {
    file: "scene-4-en.mp3",
    text: "Setup takes literally ten seconds! Turn on Manage MCP Servers in Studio, then run npx skills add jamorant404 slash roblox dev skills!",
  },
  {
    file: "scene-5-en.mp3",
    text: "It's completely free and open source at roblox dev skills dot vercel dot app! Hit save and share this with your dev squad!",
  },
];

for (const clip of CLIPS) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: "POST",
    headers: {
      "xi-api-key": API_KEY,
      "Content-Type": "application/json",
      Accept: "audio/mpeg",
    },
    body: JSON.stringify({
      text: clip.text,
      model_id: "eleven_multilingual_v2",
      voice_settings: {
        stability: 0.35,
        similarity_boost: 0.85,
        style: 0.65,
        use_speaker_boost: true,
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`ElevenLabs failed for ${clip.file} (${res.status}): ${errText}`);
  }

  const buffer = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(path.join(OUT_DIR, clip.file), buffer);
  console.log(`Generated ${clip.file} (${buffer.length} bytes)`);
}
