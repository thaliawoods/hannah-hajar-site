// src/audio/engineSingleton.ts
import { AudioEngine } from "./AudioEngine"

let engine: AudioEngine | null = null

export function getAudioEngine() {
  if (!engine) engine = new AudioEngine()
  return engine
}
