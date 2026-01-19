"use client"

export default function ImageZone() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-1/4 left-1/3 w-32 h-48 bg-white/10 backdrop-blur-sm" />
      <div className="absolute top-2/3 right-1/4 w-40 h-56 bg-white/5" />
    </div>
  )
}
