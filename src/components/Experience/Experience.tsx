"use client";

import { useMemo } from "react";
import Organic from "./Organic";
import ImageFragment from "./ImageFragment";
import { useDragPan } from "../../lib/hooks/useDragPan";
import { ZONES } from "./Zones";
import { zoneIntensity } from "../../lib/math/distance";

type AudioLike = {
  setMaster?: (target01: number, fadeMs?: number) => void;
  setLayer?: (id: string, intensity01: number, fadeMs?: number) => void;
};

export default function Experience({ audio }: { audio?: AudioLike | null }) {
  const { pos, onPointerDown, onPointerMove, onPointerUp } = useDragPan();

  // Intensités (0..1) par zone
  const intensities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const z of ZONES) {
      // caméra inversée
      map[z.id] = zoneIntensity(-pos.x, -pos.y, z);
    }
    return map;
  }, [pos.x, pos.y]);

  const bg =
    "radial-gradient(circle at 50% 40%, rgba(18,0,0,0.85), rgba(0,0,0,1) 55%)";

  const perf = intensities.performance ?? 0;
  const sil = intensities.silence ?? 0;

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      style={{
        minHeight: "100vh",
        background: bg,
        color: "white",
        fontFamily: "system-ui",
        overflow: "hidden",
        touchAction: "none",
        cursor: "grab",
      }}
    >
      {/* voile rouge léger quand performance */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: `rgba(120,0,0,${0.04 + perf * 0.18})`,
          pointerEvents: "none",
          mixBlendMode: "screen",
        }}
      />

      {/* CAMÉRA */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${pos.x}px, ${pos.y}px)`,
        }}
      >
        <Organic x={0} y={0} />

        {/* REPÈRES ZONES (DEBUG) : gros pour être sûrs de les voir */}
        {ZONES.map((z) => (
          <div
            key={z.id}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(${z.x}px, ${z.y}px) translate(-50%, -50%)`,
              width: 22,
              height: 22,
              borderRadius: 999,
              background: "rgba(255,255,255,0.22)",
              border: "1px solid rgba(255,255,255,0.18)",
              boxShadow: "0 0 60px rgba(140,0,0,0.18)",
              pointerEvents: "none",
            }}
          />
        ))}

        {/* IMAGES ZONE (cadres même si images absentes) */}
        <ImageFragment
          src="/images/hannah-01.jpg"
          intensity={intensities.images ?? 0}
          x={520}
          y={-420}
          w={280}
          h={200}
        />
        <ImageFragment
          src="/images/hannah-02.jpg"
          intensity={Math.max(0, (intensities.images ?? 0) - 0.18)}
          x={340}
          y={-250}
          w={240}
          h={180}
        />

        {/* PERFORMANCE ZONE */}
        <ImageFragment
          src="/images/clip-01.jpg"
          intensity={intensities.performance ?? 0}
          x={700}
          y={520}
          w={300}
          h={200}
        />

        {/* SILENCE TRACE */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-520px, 520px) translate(-50%, -50%)",
            opacity: 0.05 + sil * 0.15,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            userSelect: "none",
            pointerEvents: "none",
            fontSize: 12,
          }}
        >
          —
        </div>
      </div>

      {/* HUD DEBUG */}
      <div
        style={{
          position: "fixed",
          top: 20,
          left: 20,
          zIndex: 9999,
          background: "white",
          color: "black",
          padding: "8px 10px",
          fontSize: 14,
          opacity: 0.95,
        }}
      >
        <div>
          x:{Math.round(pos.x)} y:{Math.round(pos.y)}
        </div>
        <div>
          music {Math.round((intensities.music ?? 0) * 100)}% · images{" "}
          {Math.round((intensities.images ?? 0) * 100)}% · perf{" "}
          {Math.round((intensities.performance ?? 0) * 100)}% · silence{" "}
          {Math.round((intensities.silence ?? 0) * 100)}%
        </div>
      </div>
    </div>
  );
}
