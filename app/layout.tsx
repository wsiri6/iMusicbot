import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const isDesktopShell = process.env.NEXT_PUBLIC_DESKTOP_SHELL === "tauri";
const shellClassName = isDesktopShell ? "desktop-shell" : "";

const plexSans = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-screen",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "音乐助理",
  description: "一个住在 iPod 风格设备里的桌面音乐助理。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${plexSans.variable} ${plexMono.variable} ${shellClassName} h-full antialiased`}
    >
      <body className={`${shellClassName} min-h-full flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
