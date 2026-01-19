"use client"

import { useState } from "react"
import EnterScreen from "@/components/EnterScreen"
import CentralZone from "@/zones/CentralZone"
import MusicZone from "@/zones/MusicZone"
import ImageZone from "@/zones/ImageZone"
import PerformanceZone from "@/zones/PerformanceZone"
import SilenceZone from "@/zones/SilenceZone"

export default function Home() {
  const [visible, setVisible] = useState(false)

  return (
    <main className="relative w-screen h-screen bg-black overflow-hidden">
      <EnterScreen />

      <div
        className={`transition-opacity duration-1500 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        onAnimationEnd={() => setVisible(true)}
      >
        <CentralZone />
        <MusicZone />
        <ImageZone />
        <PerformanceZone />
        <SilenceZone />
      </div>
    </main>
  )
}
