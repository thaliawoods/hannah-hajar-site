// src/components/Experience/Organic.tsx
"use client";

import { useEffect, useMemo, useState } from "react";

export default function Organic({
  x,
  y,
}: {
  x: number;
  y: number;
}) {
  const [t, setT] = useState(0);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      setT((v) => v + 0.01);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const d = useMemo(() => {
    const r1 = 150 + Math.sin(t) * 12;
    const r2 = 120 + Math.cos(t * 1.3) * 10;
    const r3 = 160 + Math.sin(t * 0.7) * 14;
    const r4 = 130 + Math.cos(t * 0.9) * 11;

    return `
      M 0 ${-r1}
      C ${r2} ${-r2}, ${r3} ${-r4}, ${r4} 0
      C ${r3} ${r4}, ${r2} ${r2}, 0 ${r1}
      C ${-r2} ${r2}, ${-r3} ${r4}, ${-r4} 0
      C ${-r3} ${-r4}, ${-r2} ${-r2}, 0 ${-r1}
      Z
    `;
  }, [t]);

  return (
    <svg
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
        width: 520,
        height: 520,
        pointerEvents: "none",
        opacity: 0.9,
      }}
      viewBox="-260 -260 520 520"
    >
      <g>
        <path
          d={d}
          fill="rgba(140, 0, 0, 0.65)"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={2}
        />
      </g>
    </svg>
  );
}
