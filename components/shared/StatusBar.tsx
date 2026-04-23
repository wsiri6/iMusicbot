"use client";

import { useEffect, useState } from "react";

type StatusBarProps = {
  title: string;
  status: string;
};

export function StatusBar({ title, status }: StatusBarProps) {
  const [time, setTime] = useState(() =>
    new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date()),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTime(
        new Intl.DateTimeFormat("en-US", {
          hour: "numeric",
          minute: "2-digit",
        }).format(new Date()),
      );
    }, 60_000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="screen-copy flex items-center justify-between border-b border-black/8 pb-2 text-[0.62rem] uppercase tracking-[0.18em] text-[color:var(--screen-muted)]">
      <span>{title}</span>
      <span className="flex items-center gap-2">
        <span>{status}</span>
        <span className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--highlight)]/80" />
          <span>{time}</span>
        </span>
      </span>
    </div>
  );
}
