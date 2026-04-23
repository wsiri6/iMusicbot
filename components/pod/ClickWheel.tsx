"use client";

import type { PointerEvent as ReactPointerEvent } from "react";
import { useEffect, useRef } from "react";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { motion } from "framer-motion";

import { LONG_PRESS_MS } from "@/lib/constants";
import { usePodStore } from "@/store/usePodStore";

import { CenterButton } from "./CenterButton";
import { WheelButton } from "./WheelButton";

function angleFromPoint(clientX: number, clientY: number, rect: DOMRect) {
  const x = clientX - (rect.left + rect.width / 2);
  const y = clientY - (rect.top + rect.height / 2);
  return Math.atan2(y, x) * (180 / Math.PI);
}

export function ClickWheel() {
  const navigateWheel = usePodStore((state) => state.navigateWheel);
  const selectCenter = usePodStore((state) => state.selectCenter);
  const goBack = usePodStore((state) => state.goBack);
  const goHome = usePodStore((state) => state.goHome);
  const startListening = usePodStore((state) => state.startListening);
  const finishListening = usePodStore((state) => state.finishListening);
  const shiftResult = usePodStore((state) => state.shiftResult);
  const triggerBottomAction = usePodStore((state) => state.triggerBottomAction);
  const isTextInputOpen = usePodStore((state) => state.isTextInputOpen);

  const wheelDrag = useRef({
    active: false,
    lastAngle: 0,
    accumulated: 0,
    rect: null as DOMRect | null,
  });
  const centerHoldTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const centerHoldTriggered = useRef(false);
  const menuHoldTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuHoldTriggered = useRef(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;

      if (
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable
      ) {
        return;
      }

      if (isTextInputOpen) {
        return;
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        navigateWheel(1);
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        navigateWheel(-1);
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        shiftResult(-1);
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        shiftResult(1);
      }

      if (event.key === "Enter") {
        event.preventDefault();
        selectCenter();
      }

      if (event.key === "Escape") {
        event.preventDefault();
        goBack();
      }

      if (event.key.toLowerCase() === "m") {
        event.preventDefault();
        goHome();
      }

      if (event.key.toLowerCase() === "s") {
        event.preventDefault();
        triggerBottomAction();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    goBack,
    goHome,
    isTextInputOpen,
    navigateWheel,
    selectCenter,
    shiftResult,
    triggerBottomAction,
  ]);

  const clearCenterTimer = () => {
    if (centerHoldTimer.current) {
      clearTimeout(centerHoldTimer.current);
      centerHoldTimer.current = null;
    }
  };

  const clearMenuTimer = () => {
    if (menuHoldTimer.current) {
      clearTimeout(menuHoldTimer.current);
      menuHoldTimer.current = null;
    }
  };

  const handleRingPointerDown = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    const target = event.target as HTMLElement;

    if (target.closest("[data-wheel-button='true']")) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();

    wheelDrag.current = {
      active: true,
      lastAngle: angleFromPoint(event.clientX, event.clientY, rect),
      accumulated: 0,
      rect,
    };
  };

  const handleRingPointerMove = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    if (!wheelDrag.current.active || !wheelDrag.current.rect) {
      return;
    }

    const nextAngle = angleFromPoint(
      event.clientX,
      event.clientY,
      wheelDrag.current.rect,
    );
    let delta = nextAngle - wheelDrag.current.lastAngle;

    if (delta > 180) {
      delta -= 360;
    }

    if (delta < -180) {
      delta += 360;
    }

    wheelDrag.current.lastAngle = nextAngle;
    wheelDrag.current.accumulated += delta;

    while (wheelDrag.current.accumulated >= 24) {
      navigateWheel(1);
      wheelDrag.current.accumulated -= 24;
    }

    while (wheelDrag.current.accumulated <= -24) {
      navigateWheel(-1);
      wheelDrag.current.accumulated += 24;
    }
  };

  const handleRingPointerUp = () => {
    wheelDrag.current.active = false;
    wheelDrag.current.accumulated = 0;
    wheelDrag.current.rect = null;
  };

  const handleCenterPressStart = () => {
    centerHoldTriggered.current = false;
    clearCenterTimer();
    centerHoldTimer.current = setTimeout(() => {
      centerHoldTriggered.current = true;
      startListening();
    }, LONG_PRESS_MS);
  };

  const handleCenterPressEnd = () => {
    clearCenterTimer();

    if (centerHoldTriggered.current) {
      centerHoldTriggered.current = false;
      void finishListening();
      return;
    }

    selectCenter();
  };

  const handleMenuPressStart = () => {
    menuHoldTriggered.current = false;
    clearMenuTimer();
    menuHoldTimer.current = setTimeout(() => {
      menuHoldTriggered.current = true;
      goHome();
    }, LONG_PRESS_MS);
  };

  const handleMenuPressEnd = () => {
    clearMenuTimer();

    if (menuHoldTriggered.current) {
      menuHoldTriggered.current = false;
      return;
    }

    goBack();
  };

  return (
    <div className="relative mx-auto aspect-square w-[92%] max-w-[292px]">
      <motion.div
        whileTap={{ scale: 0.997 }}
        className="relative h-full w-full rounded-full border border-[#c8c8c8] bg-[radial-gradient(circle_at_35%_30%,_#ffffff,_#eeeeee_52%,_#dadada_100%)] shadow-[inset_0_14px_18px_rgba(255,255,255,0.72),inset_0_-10px_18px_rgba(0,0,0,0.06),0_18px_34px_rgba(83,83,83,0.16)]"
        onPointerDown={handleRingPointerDown}
        onPointerMove={handleRingPointerMove}
        onPointerUp={handleRingPointerUp}
        onPointerLeave={handleRingPointerUp}
        onWheel={(event) => {
          event.preventDefault();
          navigateWheel(event.deltaY > 0 ? 1 : -1);
        }}
      >
        <div className="pointer-events-none absolute inset-[7.5%] rounded-full border border-white/75 shadow-[inset_0_10px_18px_rgba(255,255,255,0.58)]" />

        <WheelButton
          title="返回"
          label="菜单"
          className="left-1/2 top-[7%] h-[18%] w-[32%] -translate-x-1/2"
          onPointerDown={handleMenuPressStart}
          onPointerUp={handleMenuPressEnd}
          onPointerLeave={handleMenuPressEnd}
        />

        <WheelButton
          title="上一个方案"
          icon={SkipBack}
          className="left-[7%] top-1/2 h-[22%] w-[20%] -translate-y-1/2"
          onClick={() => shiftResult(-1)}
        />

        <WheelButton
          title="下一个方案"
          icon={SkipForward}
          className="right-[7%] top-1/2 h-[22%] w-[20%] -translate-y-1/2"
          onClick={() => shiftResult(1)}
        />

        <WheelButton
          title="保存或预览"
          className="bottom-[7%] left-1/2 h-[18%] w-[24%] -translate-x-1/2"
          onClick={triggerBottomAction}
          content={
            <div className="flex items-center gap-1 text-[#9a9a9a]">
              <Play className="h-4 w-4 fill-current" />
              <Pause className="h-4 w-4" />
            </div>
          }
        />

        <CenterButton
          onPressStart={handleCenterPressStart}
          onPressEnd={handleCenterPressEnd}
        />
      </motion.div>
    </div>
  );
}
