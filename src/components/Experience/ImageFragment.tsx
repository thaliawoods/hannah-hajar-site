// src/components/Experience/ImageFragment.tsx
"use client";

export default function ImageFragment({
  src,
  intensity,
  x,
  y,
  w = 260,
  h = 180,
}: {
  src: string;
  intensity: number;
  x: number;
  y: number;
  w?: number;
  h?: number;
}) {
  const a = Math.max(0, Math.min(1, intensity));
  if (a <= 0.02) return null;

  const blur = (1 - a) * 10;

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
        width: w,
        height: h,
        opacity: a,
        filter: `blur(${blur}px)`,
        transition: "opacity 250ms linear, filter 250ms linear",
        pointerEvents: "none",
        borderRadius: 6,
        overflow: "hidden",
        boxShadow: "0 0 40px rgba(120,0,0,0.12)",
        background: "rgba(255,255,255,0.03)", // fallback visible
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          opacity: 0.9,
        }}
        onError={(e) => {
          // si 404, on masque l'image mais on garde le cadre (fallback)
          const el = e.currentTarget;
          el.style.display = "none";
        }}
      />
    </div>
  );
}

