"use client";

import { AnimatePresence, motion } from "framer-motion";

import { usePodStore } from "@/store/usePodStore";

export function VoiceOverlay() {
  const appMode = usePodStore((state) => state.appMode);
  const screenState = usePodStore((state) => state.screenState);
  const active = appMode === "talk" && screenState === "listening";

  return (
    <AnimatePresence>
      {active ? (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.98 }}
          className="pointer-events-none absolute left-1/2 top-6 z-40 w-[min(90vw,20rem)] -translate-x-1/2 rounded-[1.4rem] border border-white/55 bg-[linear-gradient(180deg,_rgba(255,255,255,0.92),_rgba(241,244,239,0.9))] px-5 py-4 text-center shadow-[0_18px_36px_rgba(63,71,66,0.14)]"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center">
            <motion.span
              className="absolute h-16 w-16 rounded-full border border-[#3c5348]/25"
              animate={{ scale: [0.86, 1.15], opacity: [0.7, 0] }}
              transition={{ duration: 1.2, repeat: Number.POSITIVE_INFINITY }}
            />
            <motion.span
              className="absolute h-12 w-12 rounded-full border border-[#3c5348]/28"
              animate={{ scale: [0.9, 1.12], opacity: [0.6, 0] }}
              transition={{
                duration: 1.2,
                repeat: Number.POSITIVE_INFINITY,
                delay: 0.18,
              }}
            />
            <div className="relative h-8 w-8 rounded-full bg-[#32483e]" />
          </div>

          <p className="screen-copy mt-2 text-[0.68rem] uppercase tracking-[0.2em] text-[#5a6d64]">
            Voice Placeholder
          </p>
          <p className="mt-2 text-sm leading-6 text-[#24342c]">
            Listening... release the center button to generate a result.
          </p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
