"use client";

import { PodShell } from "@/components/pod/PodShell";

const isDesktopShell = process.env.NEXT_PUBLIC_DESKTOP_SHELL === "tauri";

export default function Home() {
  return (
    <main
      className={`relative flex min-h-screen items-center justify-center overflow-hidden ${
        isDesktopShell ? "p-0" : "px-4 py-8 sm:px-6"
      }`}
    >
      <div
        className={`relative flex w-full flex-col items-center ${
          isDesktopShell ? "h-screen justify-center" : "max-w-[470px]"
        }`}
      >
        {!isDesktopShell ? (
          <>
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[46%] bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.78),_transparent_42%),linear-gradient(180deg,_rgba(255,255,255,0.22),_transparent_40%)]" />
            <div className="pointer-events-none absolute -left-10 top-10 h-52 w-52 rounded-full bg-white/44 blur-3xl" />
            <div className="pointer-events-none absolute bottom-6 right-0 h-60 w-60 rounded-full bg-[#d8d8d8]/50 blur-3xl" />
          </>
        ) : null}
        <PodShell />
      </div>
    </main>
  );
}
