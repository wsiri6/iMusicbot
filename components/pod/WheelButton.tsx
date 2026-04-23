"use client";

import type { ComponentType, ReactNode } from "react";

import { motion } from "framer-motion";

type WheelButtonProps = {
  label?: string;
  icon?: ComponentType<{ className?: string }>;
  content?: ReactNode;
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
  content,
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
      whileTap={{ scale: 0.97 }}
      className={`absolute flex select-none items-center justify-center rounded-full text-[#959595] transition-colors hover:bg-white/34 ${className}`}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerLeave}
      onClick={onClick}
    >
      {content ? content : null}
      {!content && Icon ? <Icon className="h-5 w-5" /> : null}
      {!content && label ? (
        <span className="text-[0.82rem] font-semibold uppercase tracking-[0.08em] text-[#9b9b9b]">
          {label}
        </span>
      ) : null}
    </motion.button>
  );
}
