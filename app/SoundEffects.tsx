"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type SoundEngine = {
  ctx: AudioContext;
  master: GainNode;
  clickBus: GainNode;
};

export default function SoundEffects() {
  const engine = useRef<SoundEngine | null>(null);
  const enabledRef = useRef(false);
  const [enabled, setEnabled] = useState(false);

  const getEngine = useCallback((): SoundEngine | null => {
    if (typeof window === "undefined") return null;
    if (engine.current) return engine.current;

    const Ctx = window.AudioContext;
    if (!Ctx) return null;

    const ctx = new Ctx();
    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);

    // Low, slowly shifting house resonance.
    const droneBus = ctx.createGain();
    droneBus.gain.value = 0.72;
    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = "lowpass";
    droneFilter.frequency.value = 310;
    droneFilter.Q.value = 0.7;
    droneBus.connect(droneFilter);
    droneFilter.connect(master);

    [46.25, 55, 73.42, 110].forEach((hz, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = index === 2 ? "triangle" : "sine";
      osc.frequency.value = hz;
      osc.detune.value = [0, -7, 5, -11][index];
      gain.gain.value = [0.15, 0.075, 0.045, 0.018][index];
      osc.connect(gain);
      gain.connect(droneBus);
      osc.start();
    });

    // Slow breathing movement in the drone, so it feels alive rather than static.
    const swell = ctx.createOscillator();
    const swellGain = ctx.createGain();
    swell.type = "sine";
    swell.frequency.value = 0.075;
    swellGain.gain.value = 0.035;
    swell.connect(swellGain);
    swellGain.connect(droneBus.gain);
    swell.start();

    // Filtered noise creates a soft corridor-wind texture.
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 5, ctx.sampleRate);
    const noiseData = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseData.length; i++) {
      noiseData[i] = (Math.random() * 2 - 1) * 0.32;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;
    const windFilter = ctx.createBiquadFilter();
    windFilter.type = "bandpass";
    windFilter.frequency.value = 420;
    windFilter.Q.value = 0.42;
    const windGain = ctx.createGain();
    windGain.gain.value = 0.13;
    noise.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(master);
    noise.start();

    // A faint, distant metallic overtone.
    const bell = ctx.createOscillator();
    const bellGain = ctx.createGain();
    const bellFilter = ctx.createBiquadFilter();
    bell.type = "sine";
    bell.frequency.value = 196;
    bell.detune.value = 9;
    bellGain.gain.value = 0.018;
    bellFilter.type = "lowpass";
    bellFilter.frequency.value = 950;
    bell.connect(bellFilter);
    bellFilter.connect(bellGain);
    bellGain.connect(master);
    bell.start();

    const bellPulse = ctx.createOscillator();
    const bellPulseGain = ctx.createGain();
    bellPulse.type = "sine";
    bellPulse.frequency.value = 0.11;
    bellPulseGain.gain.value = 0.012;
    bellPulse.connect(bellPulseGain);
    bellPulseGain.connect(bellGain.gain);
    bellPulse.start();

    const clickBus = ctx.createGain();
    clickBus.gain.value = 0.9;
    clickBus.connect(ctx.destination);

    engine.current = { ctx, master, clickBus };
    return engine.current;
  }, []);

  const setAmbience = useCallback(async (on: boolean) => {
    const e = getEngine();
    if (!e) return;
    try {
      if (e.ctx.state !== "running") await e.ctx.resume();
      enabledRef.current = on;
      setEnabled(on);
      try { localStorage.setItem("last-house-sound", on ? "on" : "off"); } catch {}
      e.master.gain.cancelScheduledValues(e.ctx.currentTime);
      e.master.gain.setTargetAtTime(on ? 0.82 : 0.0001, e.ctx.currentTime, on ? 1.1 : 0.25);
    } catch {
      // The browser may still be withholding audio permission; the visible toggle remains available.
    }
  }, [getEngine]);

  useEffect(() => {
    let stored = "auto";
    try { stored = localStorage.getItem("last-house-sound") || "auto"; } catch {}
    if (stored === "off") {
      enabledRef.current = false;
      setEnabled(false);
    }

    const playClick = (e: SoundEngine, control: Element) => {
      const now = e.ctx.currentTime;
      const osc = e.ctx.createOscillator();
      const gain = e.ctx.createGain();
      const filter = e.ctx.createBiquadFilter();
      const isLink = control.tagName === "A";
      osc.type = "sine";
      osc.frequency.setValueAtTime(isLink ? 720 : 560, now);
      osc.frequency.exponentialRampToValueAtTime(isLink ? 410 : 330, now + 0.07);
      filter.type = "lowpass";
      filter.frequency.value = 1600;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.035, now + 0.009);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(e.clickBus);
      osc.start(now);
      osc.stop(now + 0.13);
    };

    const onPointerDown = async (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const soundControl = target.closest(".global-sound-toggle");
      if (soundControl) return; // Its own click handler controls mute/unmute.

      let preference = "auto";
      try { preference = localStorage.getItem("last-house-sound") || "auto"; } catch {}

      // Any first tap/click unlocks and starts ambience, not only button clicks.
      if (preference !== "off" && !enabledRef.current) {
        await setAmbience(true);
      }

      const control = target.closest("button, a, select, summary, [role='button']");
      if (!control || control.hasAttribute("disabled") || control.getAttribute("aria-disabled") === "true") return;
      if (control.hasAttribute("data-silent-click")) return;

      const e = getEngine();
      if (!e) return;
      if (e.ctx.state !== "running") await e.ctx.resume();
      playClick(e, control);
    };

    const onKeyDown = async (event: KeyboardEvent) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const target = event.target;
      if (!(target instanceof Element) || target.closest(".global-sound-toggle")) return;
      let preference = "auto";
      try { preference = localStorage.getItem("last-house-sound") || "auto"; } catch {}
      if (preference !== "off" && !enabledRef.current) await setAmbience(true);
      const control = target.closest("button, a, [role='button']");
      if (!control) return;
      const e = getEngine();
      if (e && e.ctx.state !== "running") await e.ctx.resume();
      if (e) playClick(e, control);
    };

    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown, true);
    };
  }, [getEngine, setAmbience]);

  return (
    <button
      type="button"
      className="global-sound-toggle"
      aria-label={enabled ? "Turn haunted ambience off" : "Turn haunted ambience on"}
      aria-pressed={enabled}
      title={enabled ? "Haunted ambience on" : "Enable haunted ambience"}
      onClick={() => { void setAmbience(!enabledRef.current); }}
    >
      <span aria-hidden="true">{enabled ? "♫" : "♪"}</span>
      <small>{enabled ? "SOUND ON" : "SOUND OFF"}</small>
    </button>
  );
}
