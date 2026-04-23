"use client";

import type { ComponentType } from "react";

import { motion } from "framer-motion";

type WheelButtonProps = {
  label?: string;
  icon?: ComponentType<{ className?: string }>;
  className: string;
  title: string;
  onPointerDown?: () => void;
  onPointerUp?: () => void;
  onPointerLeave?: () => void;
  onClick?: () => void;
};

export function WheelButton({
  label,
  icon: Icon,
  className,
  title,
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  onClick,
}: WheelButtonProps) {
  return (
    <motion.button
      type="button"
      aria-label={title}
      data-wheel-button="true"
      whileTap={{ scale: 0.96 }}
      className={`absolute flex select-none items-center justify-center rounded-full text-[color:var(--highlight)] transition-colors hover:bg-white/45 ${className}`}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerLeave}
      onClick={onClick}
    >
      {Icon ? <Icon className="h-5 w-5" /> : null}
      {label ? (
        <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em]">
          {label}
        </span>
      ) : null}
    </motion.button>
  );
}
