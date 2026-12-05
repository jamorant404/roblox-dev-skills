import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Skill Roblox Studio — AI Architect, Luau const/local & RemoteEvent Security",
  description:
    "Public AI skills for Roblox Studio MCP: strict DataModel architecture, ServerStorage-to-ReplicatedStorage anti-exploit asset streaming, HUD.Frames.Center + Controllers, Modern Luau const vs local, and RemoteEvent security.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black text-white antialiased selection:bg-yellow-400 selection:text-black">
        {children}
      </body>
    </html>
  );
}
