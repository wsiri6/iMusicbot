"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

import { APP_NAME, BOOT_DURATION_MS } from "@/lib/constants";
import { usePodStore } from "@/store/usePodStore";

export function BootScreen() {
  const finishBoot = usePodStore((state) => state.finishBoot);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      finishBoot();
    }, BOOT_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [finishBoot]);

  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <motion.div
        initial={{ opacity: 0.4, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="rounded-[1.2rem] border border-black/8 bg-white/16 px-6 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]"
      >
        <p className="screen-copy text-[0.68rem] uppercase tracking-[0.22em] text-[color:var(--screen-muted)]">
          Boot Sequence
        </p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[color:var(--screen-ink)]">
          {APP_NAME}
        </h1>
        <p className="mt-2 text-sm text-[color:var(--screen-ink)]/82">
          Booting music intelligence...
        </p>

        <div className="mt-5 flex items-center justify-center gap-2">
          {[0, 1, 2].map((dot) => (
            <motion.span
              key={dot}
              className="h-2.5 w-2.5 rounded-full bg-[color:var(--highlight)]/70"
              animate={{
                opacity: [0.25, 1, 0.25],
                scale: [0.92, 1.06, 0.92],
              }}
              transition={{
                duration: 1.1,
                repeat: Number.POSITIVE_INFINITY,
                delay: dot * 0.12,
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
