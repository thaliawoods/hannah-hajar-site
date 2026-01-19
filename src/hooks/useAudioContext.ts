"use client"

import { useMemo } from "react"
import { getAudioEngine } from "@/audio/EngineSingleton"

export function useAudioContext() {
  // useMemo garantit une référence stable côté composant
  return useMemo(() => getAudioEngine(), [])
}
