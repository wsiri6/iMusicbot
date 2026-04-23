import type { ReactNode } from "react";

import { StatusBar } from "../shared/StatusBar";

type PodScreenProps = {
  title: string;
  status: string;
  children: ReactNode;
};

export function PodScreen({ title, status, children }: PodScreenProps) {
  return (
    <div className="lcd-grid relative overflow-hidden rounded-[1.7rem] border border-black/8 bg-[linear-gradient(180deg,_rgba(217,224,215,0.9),_rgba(194,204,193,0.92))] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),inset_0_-12px_24px_rgba(112,128,114,0.16)]">
      <div className="relative h-[16.5rem] rounded-[1.25rem] border border-black/8 bg-[linear-gradient(180deg,_rgba(226,233,224,0.88),_rgba(198,209,197,0.88))] px-3 py-2 text-[color:var(--screen-ink)] shadow-[inset_0_1px_0_rgba(255,255,255,0.32)] sm:h-[17.5rem]">
        <StatusBar title={title} status={status} />
        <div className="relative mt-3 h-[calc(100%-3rem)] overflow-hidden rounded-[1rem] border border-black/6 bg-white/10 px-3 py-2.5">
          {children}
        </div>
      </div>
    </div>
  );
}
