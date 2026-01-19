"use client"

import { useEffect } from "react"
import { usePosition } from "@/hooks/usePosition"
import { useAudioContext } from "@/hooks/useAudioContext"

export default function SilenceZone() {
  const pos = usePosition()
  const engine = useAudioContext()

  useEffect(() => {
    if (pos.y > 0.8) {
      engine.setLayerGain("drone", 0.05)
    }
  }, [pos.y, engine])

  return null
}
