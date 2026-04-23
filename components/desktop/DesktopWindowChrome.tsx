"use client";

import { motion } from "framer-motion";
import { Maximize2, Minus, X } from "lucide-react";

const isDesktopShell = process.env.NEXT_PUBLIC_DESKTOP_SHELL === "tauri";

async function runWindowAction(action: "minimize" | "close" | "toggleMaximize") {
  const { getCurrentWindow } = await import("@tauri-apps/api/window");
  const appWindow = getCurrentWindow();

  await appWindow[action]();
}

const WINDOW_BUTTONS = [
  {
    label: "关闭窗口",
    tone: "bg-[#ff5f57]",
    icon: X,
    action: "close" as const,
    disabled: false,
  },
  {
    label: "最小化窗口",
    tone: "bg-[#febc2e]",
    icon: Minus,
    action: "minimize" as const,
    disabled: false,
  },
  {
    label: "固定尺寸",
    tone: "bg-[#28c840]",
    icon: Maximize2,
    action: "toggleMaximize" as const,
    disabled: true,
  },
];

export function DesktopWindowChrome() {
  if (!isDesktopShell) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="absolute left-4 top-2 z-30 flex items-center gap-2"
      data-no-drag="true"
    >
      {WINDOW_BUTTONS.map(({ label, tone, icon: Icon, action, disabled }) => (
        <button
          key={label}
          type="button"
          aria-label={label}
          onClick={() => {
            if (disabled) {
              return;
            }

            void runWindowAction(action);
          }}
          className={`group flex h-3.5 w-3.5 items-center justify-center rounded-full border border-black/15 ${tone} shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] ${
            disabled ? "cursor-default opacity-95" : ""
          }`}
        >
          <Icon
            className={`h-2.2 w-2.2 text-black/45 transition-opacity ${
              disabled ? "opacity-0" : "opacity-0 group-hover:opacity-90"
            }`}
          />
        </button>
      ))}
    </motion.div>
  );
}
