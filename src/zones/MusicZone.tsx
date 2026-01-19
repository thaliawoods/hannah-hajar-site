"use client"

import { useEffect } from "react"
import { usePosition } from "@/hooks/usePosition"
import { useAudioContext } from "@/hooks/useAudioContext"

export default function MusicZone() {
  const pos = usePosition()
  const engine = useAudioContext()

  useEffect(() => {
    // volume évolutif mais jamais silencieux
    engine.setLayerGain("drone", 0.3 + pos.x * 0.6)
  }, [pos.x, engine])

  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute left-1/2 top-1/2 w-48 h-48 rounded-full bg-red-900/30 blur-2xl" />
    </div>
  )
}
