"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { bind, play, setEnabled, setVolume, unlock, type SoundName } from "cuelume";
import { Tooltip } from "@/components/ui/tooltip";

const STORAGE_KEY = "sound";

/** Plays a cue if the visitor turned sound on; a no-op otherwise. */
export function cue(name: SoundName) {
  play(name, { emphasis: "subtle" });
}

const HOVER_GAP_MS = 240;
const INTERACTIVE = "a[href], button";

/**
 * Wires every data-cuelume-* element on the page, plus a soft tick when the
 * mouse enters a link or button and a navigate cue when a link is clicked.
 * Sound starts off and only plays once the visitor turns it on in the footer.
 */
export function SoundBinder() {
  useEffect(() => {
    setVolume(0.12);
    setEnabled(localStorage.getItem(STORAGE_KEY) === "on");
    const unbind = bind();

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
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("click", onClick);
    };
  }, []);
  return null;
}

export function SoundToggle({ onLabel, offLabel }: { onLabel: string; offLabel: string }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOn(localStorage.getItem(STORAGE_KEY) === "on");
  }, []);

  const toggle = async () => {
    const next = !on;
    setOn(next);
    localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
    setEnabled(next);
    if (next) {
      await unlock();
      play("toggle", { emphasis: "subtle" });
    }
  };

  const Icon = on ? Volume2 : VolumeX;

  return (
    <Tooltip content={on ? offLabel : onLabel}>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={on}
        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 transition-[color,border-color,scale] duration-150 active:scale-[0.96] ${
          on ? "border-peach/50 text-peach" : "border-line text-muted hover:text-fg"
        }`}
      >
        <Icon size={13} strokeWidth={1.75} aria-hidden />
        {on ? onLabel : offLabel}
      </button>
    </Tooltip>
  );
}
