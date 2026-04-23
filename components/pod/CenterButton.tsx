"use client";

import { motion } from "framer-motion";

type CenterButtonProps = {
  onPressStart: () => void;
  onPressEnd: () => void;
};

export function CenterButton({
  onPressStart,
  onPressEnd,
}: CenterButtonProps) {
  return (
    <motion.button
      type="button"
      aria-label="Center button"
      data-wheel-button="true"
      whileTap={{ scale: 0.97 }}
      className="absolute left-1/2 top-1/2 flex h-[46%] w-[46%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-black/6 bg-[linear-gradient(180deg,_rgba(255,255,255,0.95),_rgba(243,244,239,0.92))] shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_10px_20px_rgba(92,91,83,0.12)]"
      onPointerDown={onPressStart}
      onPointerUp={onPressEnd}
      onPointerLeave={onPressEnd}
    >
      <div className="rounded-full border border-black/6 px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[color:var(--highlight)]">
        Select
      </div>
    </motion.button>
  );
}
