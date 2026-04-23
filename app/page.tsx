"use client";

import { PodShell } from "@/components/pod/PodShell";

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-8 sm:px-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.72),_transparent_45%),linear-gradient(180deg,_rgba(255,255,255,0.22),_transparent_42%)]" />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-white/50 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#d9e0da]/70 blur-3xl" />
      <PodShell />
    </main>
  );
}
