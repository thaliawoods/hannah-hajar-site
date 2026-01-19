export class AudioLayer {
  source: AudioBufferSourceNode
  gain: GainNode

  constructor(
    context: AudioContext,
    buffer: AudioBuffer,
    destination: AudioNode
  ) {
    this.source = context.createBufferSource()
    this.source.buffer = buffer

    this.gain = context.createGain()
    this.gain.gain.value = 0

    this.source.connect(this.gain)
    this.gain.connect(destination)
  }

  play() {
    this.source.start()
  }

  setVolume(value: number) {
    this.gain.gain.value = value
  }
}
