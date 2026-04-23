"use client";

import { useEffect, useState } from "react";
import { BatteryFull, Play } from "lucide-react";

type StatusBarProps = {
  title: string;
  status: string;
};

export function StatusBar({ title, status }: StatusBarProps) {
  const [time, setTime] = useState(() =>
    new Intl.DateTimeFormat("zh-CN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date()),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTime(
        new Intl.DateTimeFormat("zh-CN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    }, 60_000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="screen-copy flex h-8 items-center justify-between rounded-t-[0.55rem] bg-[linear-gradient(180deg,_#eaeaea,_#d4d4d4)] px-3 text-[0.67rem] font-semibold text-[#111] shadow-[inset_0_-1px_0_rgba(0,0,0,0.18)]">
      <span className="truncate pr-3">{title}</span>
      <span className="flex shrink-0 items-center gap-2 text-[#2f2f2f]">
        <Play className="h-3 w-3 fill-[#4b86c2] text-[#4b86c2]" />
        <span>{status}</span>
        <span>{time}</span>
        <BatteryFull className="h-3.5 w-3.5 text-[#71b34f]" />
      </span>
    </div>
  );
}
