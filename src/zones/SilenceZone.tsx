"use client"

import { useEffect } from "react"
import { usePosition } from "@/hooks/usePosition"
import { AudioEngine } from "@/audio/AudioEngine"

const engine = new AudioEngine()

export default function SilenceZone() {
  const pos = usePosition()

  useEffect(() => {
    if (pos.y > 0.8) {
      engine.masterGain.gain.value = 0.05
    }
  }, [pos])

  return null
}
