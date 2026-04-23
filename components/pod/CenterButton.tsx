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
      whileTap={{ scale: 0.985 }}
      className="absolute left-1/2 top-1/2 h-[44%] w-[44%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c9c9c9] bg-[radial-gradient(circle_at_35%_28%,_#f2f2f2,_#d7d7d7_55%,_#c3c3c3_100%)] shadow-[inset_0_14px_20px_rgba(255,255,255,0.45),inset_0_-8px_14px_rgba(0,0,0,0.08)]"
      onPointerDown={onPressStart}
      onPointerUp={onPressEnd}
      onPointerLeave={onPressEnd}
    />
  );
}
