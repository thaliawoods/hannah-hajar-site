"use client"

import CentralZone from "@/zones/CentralZone"
import MusicZone from "@/zones/MusicZone"
import ImageZone from "@/zones/ImageZone"
import PerformanceZone from "@/zones/PerformanceZone"
import SilenceZone from "@/zones/SilenceZone"

export default function Home() {
  return (
    <main className="relative w-screen h-screen bg-black overflow-hidden">
      <CentralZone />
      <MusicZone />
      <ImageZone />
      <PerformanceZone />
      <SilenceZone />
    </main>
  )
}
