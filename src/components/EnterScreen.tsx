"use client"

import { useState } from "react"
import { useAudioContext } from "@/hooks/useAudioContext"

type State = "idle" | "leaving" | "done"

export default function EnterScreen() {
  const engine = useAudioContext()
  const [state, setState] = useState<State>("idle")

  const handleEnter = async () => {
    await engine.resume()

    const buffer = await engine.loadBuffer("/audio/drone.mp3")
    const drone = engine.createLoopLayer(buffer)

    drone.setGain(0.4)
    drone.start()
    engine.setLayer("drone", drone)

    // déclenche la transition
    setState("leaving")

    // après l’animation, on enlève l’écran
    setTimeout(() => {
      setState("done")
    }, 1200)
  }

  if (state === "done") return null

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black transition-opacity duration-1000 ${
        state === "leaving" ? "opacity-0" : "opacity-100"
      }`}
    >
      <button
        onClick={handleEnter}
        disabled={state !== "idle"}
        className="text-white text-xl tracking-widest uppercase opacity-70 hover:opacity-100 transition"
      >
        enter / listen
      </button>
    </div>
  )
}
