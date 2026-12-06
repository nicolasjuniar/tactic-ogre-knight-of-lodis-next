import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { Sidebar } from "@/components/Sidebar";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "The Ashen Codex — Tactics Ogre: The Knight of Lodis Wiki",
    template: "%s | The Ashen Codex",
  },
  description:
    "An independent, open-source field guide for Tactics Ogre: The Knight of Lodis on Game Boy Advance. Characters, classes, items, spells, emblems, quests, battles and secrets.",
  keywords: [
    "Tactics Ogre",
    "Knight of Lodis",
    "Game Boy Advance",
    "wiki",
    "walkthrough",
    "Ogre Battle",
  ],
  openGraph: {
    title: "The Ashen Codex — Tactics Ogre: The Knight of Lodis Wiki",
    description: "Characters, classes, items, spells, emblems, quests and secrets in one codex.",
    type: "website",
  },
};

const themeScript = `try{var t=localStorage.getItem('kod-theme')||'system';var d=(t==='light'||(t==='system'&&window.matchMedia('(prefers-color-scheme: light)').matches))?'parchment':'obsidian';document.documentElement.dataset.theme=d}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="obsidian" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SiteHeader />
        <div className="shell">
          <Sidebar />
          <main className="main" id="main">{children}</main>
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
