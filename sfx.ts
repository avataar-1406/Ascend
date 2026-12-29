"use client";

let ctx: AudioContext | null = null;

/** Subtle UI tones. Only audible when the user has enabled sound in Settings. */
export function playSfx(kind: "nav" | "click" | "complete" | "start" = "click"): void {
  if (typeof window === "undefined") return;
  if (document.documentElement.dataset.sound !== "1") return;
  try {
    const Ctor =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    ctx = ctx ?? new Ctor();
    if (ctx.state === "suspended") void ctx.resume();
    const frequencies: Record<string, number> = { nav: 523.25, click: 659.25, complete: 880, start: 440 };
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = frequencies[kind] ?? 600;
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.03, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  } catch {
    /* audio unavailable — silently ignore */
  }
}
