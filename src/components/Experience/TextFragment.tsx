// src/components/Experience/TextFragment.tsx
"use client";

export default function TextFragment({
  title,
  lines,
  intensity,
  revealBoost = 0, // 0..1 (bonus si “pause”)
  x,
  y,
  w = 520,
}: {
  title?: string;
  lines: string[];
  intensity: number;
  revealBoost?: number;
  x: number;
  y: number;
  w?: number;
}) {
  const a = Math.max(0, Math.min(1, intensity));
  if (a <= 0.02) return null;

const readable = Math.max(0, Math.min(1, a * 0.8 + revealBoost * 0.8));
const blur = (1 - readable) * 4;

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
        width: w,
        pointerEvents: "none",
        userSelect: "none",
        opacity: 0.25 + readable * 0.75,
        filter: `blur(${blur}px)`,
        transition: "opacity 250ms linear, filter 250ms linear",
      }}
    >
      {title ? (
        <div
          style={{
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            fontSize: 12,
            opacity: 0.85,
            marginBottom: 10,
          }}
        >
          {title}
        </div>
      ) : null}

      <div style={{ fontSize: 13, lineHeight: 1.65, opacity: 0.9 }}>
        {lines.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
    </div>
  );
}
