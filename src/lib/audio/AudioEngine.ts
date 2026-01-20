// src/lib/audio/AudioEngine.ts
type WebkitWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

export class AudioEngine {
  private ctx: AudioContext;
  private master: GainNode;
  private droneGain: GainNode;
  private droneSource?: AudioBufferSourceNode;
  private droneBuffer?: AudioBuffer;

  constructor() {
    const W = window as WebkitWindow;
    const AudioCtx = window.AudioContext ?? W.webkitAudioContext;

    if (!AudioCtx) {
      throw new Error("Web Audio API not supported in this browser");
    }

    this.ctx = new AudioCtx();

    this.master = this.ctx.createGain();
    this.master.gain.value = 0.9;
    this.master.connect(this.ctx.destination);

    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.value = 0.0; // start silent, fade in on start
    this.droneGain.connect(this.master);
  }

  get context() {
    return this.ctx;
  }

  async loadDrone(url: string) {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to load drone audio: ${res.status} ${res.statusText}`);
    }

    const arr = await res.arrayBuffer();
    this.droneBuffer = await this.ctx.decodeAudioData(arr);
  }

  startDroneLoop(options?: { fadeMs?: number; targetGain?: number }) {
    if (!this.droneBuffer) throw new Error("Drone buffer not loaded");

    const fadeMs = options?.fadeMs ?? 900;
    const targetGain = options?.targetGain ?? 0.35;

    // Stop previous if any
    try {
      this.droneSource?.stop();
    } catch {}

    const src = this.ctx.createBufferSource();
    src.buffer = this.droneBuffer;
    src.loop = true;
    src.connect(this.droneGain);
    src.start();
    this.droneSource = src;

    // fade in
    const now = this.ctx.currentTime;
    const p = this.droneGain.gain;
    p.cancelScheduledValues(now);
    p.setValueAtTime(p.value, now);
    p.linearRampToValueAtTime(targetGain, now + fadeMs / 1000);
  }

  setMaster(target01: number, fadeMs = 500) {
    const target = Math.max(0, Math.min(1, target01));
    const now = this.ctx.currentTime;
    const p = this.master.gain;
    p.cancelScheduledValues(now);
    p.setValueAtTime(p.value, now);
    p.linearRampToValueAtTime(target, now + fadeMs / 1000);
  }

  stop(fadeMs = 500) {
    // gentle fade out
    this.setMaster(0, fadeMs);

    // optional hard stop after fade
    setTimeout(() => {
      try {
        this.droneSource?.stop();
      } catch {}
    }, fadeMs + 50);
  }
  private layers: Record<string, GainNode> = {};

createLayer(id: string, baseGain = 0.6) {
  const g = this.ctx.createGain();
  g.gain.value = 0;
  g.connect(this.master);
  this.layers[id] = g;
  return g;
}

setLayer(id: string, intensity01: number, fadeMs = 400) {
  const g = this.layers[id];
  if (!g) return;

  const now = this.ctx.currentTime;
  g.gain.cancelScheduledValues(now);
  g.gain.setValueAtTime(g.gain.value, now);
  g.gain.linearRampToValueAtTime(intensity01, now + fadeMs / 1000);
}

}
