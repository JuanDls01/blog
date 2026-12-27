"use client";

import { useEffect } from "react";
import { bind, play, setEnabled, setVolume, unlock, type SoundName } from "cuelume";

/** Plays a subtle cue. Silent until the first interaction unlocks audio. */
export function cue(name: SoundName) {
  play(name, { emphasis: "subtle" });
}

const HOVER_GAP_MS = 240;
const INTERACTIVE = "a[href], button";

/**
 * Wires every data-cuelume-* element on the page, plus a soft tick when the
 * mouse enters a link or button and a navigate cue when a link is clicked.
 * Sound is always on; browsers only allow audio after the first click or key,
 * so that first gesture unlocks it.
 */
export function SoundBinder() {
  useEffect(() => {
    setVolume(0.12);
    setEnabled(true);
    const unbind = bind();

    const unlockOnce = () => void unlock();
    window.addEventListener("pointerdown", unlockOnce, { once: true });
    window.addEventListener("keydown", unlockOnce, { once: true });

    let lastHover = 0;
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = (e.target as Element | null)?.closest(INTERACTIVE);
      if (!target) return;
      // Ignore moves between children of the same control
      const from = (e.relatedTarget as Element | null)?.closest(INTERACTIVE);
      if (from === target) return;
      const now = performance.now();
      if (now - lastHover < HOVER_GAP_MS) return;
      lastHover = now;
      // Barely there: a keystroke tick at low volume, so sweeping the mouse never nags
      play("type", { emphasis: "subtle", volume: 0.5 });
    };

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest("a[href]");
      if (link && !link.closest("[data-cuelume-navigate]")) play("navigate", { emphasis: "subtle" });
    };

    document.addEventListener("pointerover", onOver);
    document.addEventListener("click", onClick);
    return () => {
      unbind();
      window.removeEventListener("pointerdown", unlockOnce);
      window.removeEventListener("keydown", unlockOnce);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("click", onClick);
    };
  }, []);
  return null;
}
