import { useEffect, useRef, useState } from "react";

export const SOUND_DEFAULT_ON = false;

const storageKey = "portfolio-interaction-sound";
const motionQuery = "(prefers-reduced-motion: reduce)";
const masterVolume = 0.5;
const minimumInterval = 80;
type Sound = "click" | "whoosh" | "close";
type AudioEngine = {
  context: AudioContext;
  master: GainNode;
  lastStart: number;
  noise?: AudioBuffer;
};

function readChoice() {
  try {
    const value = window.localStorage.getItem(storageKey);
    if (value === "on" || value === "off") return value === "on";
  } catch {
    // The toggle still works in memory when storage is blocked.
  }
  return null;
}

function interactionSound(event: MouseEvent): Sound | undefined {
  if (!event.isTrusted || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || !(event.target instanceof Element)) return;
  const control = event.target.closest("[data-interaction-sound]");
  if (!control || control.matches(":disabled, [role='tab'][aria-selected='true']")) return;
  if (control instanceof HTMLDialogElement && event.target !== control) return;
  const sound = control.getAttribute("data-interaction-sound");
  if (sound === "click" || sound === "whoosh" || sound === "close") return sound;
}

function play(engine: AudioEngine, sound: Sound) {
  const started = performance.now();
  if (started - engine.lastStart < minimumInterval) return;
  const { context, master } = engine;
  const time = context.currentTime;
  const gain = context.createGain();
  gain.gain.setValueAtTime(0, time);
  gain.connect(master);

  if (sound === "click") {
    const tone = context.createOscillator();
    tone.type = "sine";
    tone.frequency.setValueAtTime(1400, time);
    tone.frequency.exponentialRampToValueAtTime(700, time + 0.045);
    gain.gain.linearRampToValueAtTime(0.12, time + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.06);
    tone.connect(gain);
    tone.onended = () => { tone.disconnect(); gain.disconnect(); };
    tone.start(time);
    tone.stop(time + 0.06);
  } else {
    const closing = sound === "close";
    const duration = closing ? 0.2 : 0.32;
    if (!engine.noise) {
      engine.noise = context.createBuffer(1, Math.ceil(context.sampleRate * 0.32), context.sampleRate);
      const samples = engine.noise.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    }
    const noise = context.createBufferSource();
    noise.buffer = engine.noise;
    const band = context.createBiquadFilter();
    band.type = "bandpass";
    band.Q.value = 0.8;
    band.frequency.setValueAtTime(closing ? 1800 : 400, time);
    band.frequency.linearRampToValueAtTime(closing ? 400 : 1800, time + (closing ? 0.2 : 0.3));
    const low = context.createBiquadFilter();
    low.type = "lowpass";
    low.frequency.value = 4000;
    gain.gain.linearRampToValueAtTime(closing ? 0.06 : 0.10, time + (closing ? 0.075 : 0.12));
    gain.gain.linearRampToValueAtTime(0, time + duration);
    noise.connect(band).connect(low).connect(gain);
    noise.onended = () => { noise.disconnect(); band.disconnect(); low.disconnect(); gain.disconnect(); };
    noise.start(time);
    noise.stop(time + duration);
  }
  engine.lastStart = started;
}

export function useInteractionSound() {
  const [choice, setChoice] = useState(readChoice);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia(motionQuery).matches);
  const enabled = choice ?? (SOUND_DEFAULT_ON && !reducedMotion);
  const audio = useRef<AudioEngine | null>(null);

  useEffect(() => {
    const preference = window.matchMedia(motionQuery);
    const update = () => setReducedMotion(preference.matches);
    preference.addEventListener("change", update);
    return () => {
      preference.removeEventListener("change", update);
      void audio.current?.context.close().catch(() => {});
      audio.current = null;
    };
  }, []);

  useEffect(() => {
    if (audio.current) audio.current.master.gain.value = enabled ? masterVolume : 0;
    if (!enabled) return;
    let active = true;
    let resuming = false;
    const onClick = (event: MouseEvent) => {
      const sound = interactionSound(event);
      if (!sound || resuming) return;
      try {
        if (!audio.current) {
          if (typeof window.AudioContext !== "function") return;
          const context = new AudioContext();
          const master = context.createGain();
          master.gain.value = masterVolume;
          master.connect(context.destination);
          audio.current = { context, master, lastStart: -Infinity };
        }
        const engine = audio.current;
        if (performance.now() - engine.lastStart < minimumInterval) return;
        if (engine.context.state === "running") {
          play(engine, sound);
        } else {
          resuming = true;
          void engine.context.resume().then(() => {
            if (active && engine.context.state === "running") play(engine, sound);
          }).catch(() => {}).finally(() => { resuming = false; });
        }
      } catch {
        // Audio is optional; unsupported or blocked audio must not interrupt clicks.
      }
    };
    document.addEventListener("click", onClick, { capture: true, passive: true });
    return () => {
      active = false;
      document.removeEventListener("click", onClick, true);
    };
  }, [enabled]);

  function toggle() {
    const next = !enabled;
    setChoice(next);
    try {
      window.localStorage.setItem(storageKey, next ? "on" : "off");
    } catch {
      // React state retains the choice for the current visit.
    }
  }

  return { enabled, toggle };
}
