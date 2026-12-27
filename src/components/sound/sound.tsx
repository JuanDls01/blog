"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { bind, play, setEnabled, unlock, type SoundName } from "cuelume";

const STORAGE_KEY = "sound";

/** Plays a cue if the visitor turned sound on; a no-op otherwise. */
export function cue(name: SoundName) {
  play(name);
}

/**
 * Wires every data-cuelume-* element on the page. Sound starts off and only
 * plays once the visitor turns it on from the footer toggle.
 */
export function SoundBinder() {
  useEffect(() => {
    setEnabled(localStorage.getItem(STORAGE_KEY) === "on");
    return bind();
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
      play("toggle");
    }
  };

  const Icon = on ? Volume2 : VolumeX;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 transition-[color,border-color,scale] duration-150 active:scale-[0.96] ${
        on ? "border-peach/50 text-peach" : "border-line text-faint hover:text-fg"
      }`}
    >
      <Icon size={13} strokeWidth={1.75} aria-hidden />
      {on ? onLabel : offLabel}
    </button>
  );
}
