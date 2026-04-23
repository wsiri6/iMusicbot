"use client";

import type { PointerEvent as ReactPointerEvent } from "react";
import { useEffect, useRef } from "react";
import { Bookmark, SkipBack, SkipForward } from "lucide-react";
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
    <div className="relative mx-auto aspect-square w-[92%] max-w-[290px]">
      <motion.div
        whileTap={{ scale: 0.995 }}
        className="relative h-full w-full rounded-full border border-black/6 bg-[linear-gradient(180deg,_rgba(252,252,248,0.98),_rgba(235,236,231,0.96))] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_22px_38px_rgba(105,104,94,0.14)]"
        onPointerDown={handleRingPointerDown}
        onPointerMove={handleRingPointerMove}
        onPointerUp={handleRingPointerUp}
        onPointerLeave={handleRingPointerUp}
        onWheel={(event) => {
          event.preventDefault();
          navigateWheel(event.deltaY > 0 ? 1 : -1);
        }}
      >
        <div className="pointer-events-none absolute inset-[8%] rounded-full border border-white/80 shadow-[inset_0_8px_12px_rgba(255,255,255,0.5)]" />

        <WheelButton
          title="Back"
          label="Menu"
          className="left-1/2 top-[5%] h-[22%] w-[38%] -translate-x-1/2"
          onPointerDown={handleMenuPressStart}
          onPointerUp={handleMenuPressEnd}
          onPointerLeave={handleMenuPressEnd}
        />

        <WheelButton
          title="Previous result"
          icon={SkipBack}
          className="left-[4%] top-1/2 h-[28%] w-[24%] -translate-y-1/2"
          onClick={() => shiftResult(-1)}
        />

        <WheelButton
          title="Next result"
          icon={SkipForward}
          className="right-[4%] top-1/2 h-[28%] w-[24%] -translate-y-1/2"
          onClick={() => shiftResult(1)}
        />

        <WheelButton
          title="Save result"
          icon={Bookmark}
          className="bottom-[4%] left-1/2 h-[24%] w-[26%] -translate-x-1/2"
          onClick={triggerBottomAction}
        />

        <CenterButton
          onPressStart={handleCenterPressStart}
          onPressEnd={handleCenterPressEnd}
        />
      </motion.div>
    </div>
  );
}
