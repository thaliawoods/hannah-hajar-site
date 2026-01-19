export class AudioEngine {
  context: AudioContext
  masterGain: GainNode

  constructor() {
    this.context = new AudioContext()
    this.masterGain = this.context.createGain()
    this.masterGain.gain.value = 0.6
    this.masterGain.connect(this.context.destination)
  }

  resume() {
    if (this.context.state === "suspended") {
      this.context.resume()
    }
  }

  setMasterVolume(value: number) {
    // clamp simple
    const v = Math.max(0, Math.min(1, value))
    this.masterGain.gain.value = v
  }
}

