"use client";

import { useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { TEXT_INPUT_PLACEHOLDER } from "@/lib/constants";
import { usePodStore } from "@/store/usePodStore";

export function TextInputOverlay() {
  const isOpen = usePodStore((state) => state.isTextInputOpen);
  const textInputContext = usePodStore((state) => state.textInputContext);
  const closeTextInput = usePodStore((state) => state.closeTextInput);
  const submitTextPrompt = usePodStore((state) => state.submitTextPrompt);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleSubmit = () => {
    const prompt = inputRef.current?.value.trim() ?? "";

    if (!prompt) {
      return;
    }

    void submitTextPrompt(prompt);
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-40 flex items-end justify-center bg-black/18 px-4 pb-4 pt-20 backdrop-blur-[2px] sm:items-center"
          onMouseDown={() => closeTextInput()}
        >
          <motion.div
            initial={{ y: 18, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 14, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-full max-w-md rounded-[1.6rem] border border-white/50 bg-[linear-gradient(180deg,_rgba(255,255,255,0.94),_rgba(246,245,239,0.92))] p-5 shadow-[0_24px_48px_rgba(59,59,53,0.18)]"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <p className="screen-copy text-[0.68rem] uppercase tracking-[0.2em] text-[#586d62]">
              {textInputContext === "mix" ? "Custom Mix Prompt" : "Talk to PodAgent"}
            </p>
            <h2 className="mt-2 text-xl font-semibold text-[#24342c]">
              Describe your mood in one line.
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#4a5d54]">
              Keep it short. The small screen will handle the rest.
            </p>

            <div className="mt-4 rounded-[1.1rem] border border-black/6 bg-white/75 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
              <input
                key={`${textInputContext ?? "talk"}-${String(isOpen)}`}
                ref={inputRef}
                autoFocus
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    handleSubmit();
                  }

                  if (event.key === "Escape") {
                    event.preventDefault();
                    closeTextInput();
                  }
                }}
                placeholder={TEXT_INPUT_PLACEHOLDER}
                className="w-full bg-transparent text-base text-[#24342c] outline-none placeholder:text-[#7d8f86]"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 text-sm">
              <button
                type="button"
                onClick={() => closeTextInput()}
                className="rounded-full border border-black/8 px-4 py-2 text-[#51655b] transition-colors hover:bg-black/4"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="rounded-full bg-[#30463c] px-4 py-2 font-medium text-white transition-transform hover:scale-[1.02]"
              >
                Send to Agent
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
