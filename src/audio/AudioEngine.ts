import type { AudioLayer } from "./types"

export class AudioEngine {
  context: AudioContext
  masterGain: GainNode
  private layers: Record<string, AudioLayer> = {}

  constructor() {
    this.context = new AudioContext()
    this.masterGain = this.context.createGain()
    this.masterGain.gain.value = 0.6
    this.masterGain.connect(this.context.destination)
  }

  async resume() {
    if (this.context.state === "suspended") {
      await this.context.resume()
    }
  }

  setMasterVolume(value: number) {
    const v = Math.max(0, Math.min(1, value))
    this.masterGain.gain.value = v
  }

  async loadBuffer(url: string): Promise<AudioBuffer> {
    const res = await fetch(url)
    const arrayBuffer = await res.arrayBuffer()
    return await this.context.decodeAudioData(arrayBuffer)
  }

  createLoopLayer(buffer: AudioBuffer): AudioLayer {
    const source = this.context.createBufferSource()
    source.buffer = buffer
    source.loop = true

    const gain = this.context.createGain()
    gain.gain.value = 0

    source.connect(gain)
    gain.connect(this.masterGain)

    return {
      start: () => source.start(),
      setGain: (v: number) => {
        gain.gain.value = Math.max(0, Math.min(1, v))
      },
    }
  }

  setLayer(id: string, layer: AudioLayer) {
    this.layers[id] = layer
  }

  setLayerGain(id: string, gain: number) {
    const layer = this.layers[id]
    if (!layer) return
    layer.setGain(gain)
  }
}
