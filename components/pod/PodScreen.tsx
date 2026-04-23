import type { ReactNode } from "react";

import { StatusBar } from "../shared/StatusBar";

type PodScreenProps = {
  title: string;
  status: string;
  children: ReactNode;
};

export function PodScreen({ title, status, children }: PodScreenProps) {
  return (
    <div className="relative overflow-hidden rounded-[0.95rem] border-[3px] border-[#121212] bg-[#f8f8f6] p-0.5 shadow-[0_2px_0_rgba(255,255,255,0.8),0_8px_18px_rgba(47,47,47,0.16)]">
      <div className="relative h-[16rem] rounded-[0.68rem] bg-[linear-gradient(180deg,_#fefefe,_#f4f4f1_100%)] text-[#121212] sm:h-[17rem]">
        <StatusBar title={title} status={status} />
        <div className="relative h-[calc(100%-2rem)] overflow-hidden rounded-b-[0.58rem] bg-[linear-gradient(180deg,_rgba(255,255,255,0.96),_rgba(246,246,243,0.94))] px-3 py-3">
          {children}
        </div>
      </div>
    </div>
  );
}
