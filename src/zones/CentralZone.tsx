"use client"

export default function CentralZone() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="w-40 h-40 rounded-full bg-white/10 blur-2xl animate-pulse" />
    </div>
  )
}
