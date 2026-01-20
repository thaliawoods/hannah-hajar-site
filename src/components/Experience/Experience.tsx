"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Organic from "./Organic";
import ImageFragment from "./ImageFragment";
import TextFragment from "./TextFragment";
import { useDragPan } from "../../lib/hooks/useDragPan";
import { ZONES } from "./Zones";
import { zoneIntensity } from "../../lib/math/distance";
import { CONCERTS } from "../../lib/data/concerts";

type AudioLike = {
  setMaster?: (target01: number, fadeMs?: number) => void;
  setLayer?: (id: string, intensity01: number, fadeMs?: number) => void;
};

export default function Experience({ audio }: { audio?: AudioLike | null }) {
  const { pos, onPointerDown, onPointerMove, onPointerUp } = useDragPan();

  // intensités par zone
  const intensities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const z of ZONES) map[z.id] = zoneIntensity(-pos.x, -pos.y, z);
    return map;
  }, [pos.x, pos.y]);

  // ---- MVP3: “pause = révélation”
  const lastPos = useRef({ x: pos.x, y: pos.y });
  const [stillMs, setStillMs] = useState(0);

  useEffect(() => {
    const dx = Math.abs(pos.x - lastPos.current.x);
    const dy = Math.abs(pos.y - lastPos.current.y);
    lastPos.current = { x: pos.x, y: pos.y };

    // si mouvement faible => on compte
    if (dx + dy < 1.2) {
      const t = setTimeout(() => setStillMs((v) => Math.min(3000, v + 120)), 120);
      return () => clearTimeout(t);
    } else {
      setStillMs(0);
    }
  }, [pos.x, pos.y]);

  // revealBoost activé si tu es dans archives/info et immobile > 2s
  const inArchives = (intensities.archives ?? 0) > 0.25;
  const inInfo = (intensities.info ?? 0) > 0.25;
  const revealBoost =
    (inArchives || inInfo) && stillMs > 2000 ? Math.min(1, (stillMs - 2000) / 900) : 0;

  // Audio mapping (optionnel)
  useEffect(() => {
    if (!audio) return;
    const silence = intensities.silence ?? 0;
    audio.setMaster?.(silence > 0.15 ? 0.25 : 0.9, 600);

    audio.setLayer?.("music", intensities.music ?? 0, 400);
    audio.setLayer?.("images", intensities.images ?? 0, 400);
    audio.setLayer?.("performance", intensities.performance ?? 0, 400);
  }, [audio, intensities]);

  const bg =
    "radial-gradient(circle at 50% 40%, rgba(18,0,0,0.85), rgba(0,0,0,1) 55%)";
  const perf = intensities.performance ?? 0;
  const sil = intensities.silence ?? 0;

  // Texte archives (dates de concert)
  const concertLines = useMemo(() => {
    const lines: string[] = [];
    for (const c of CONCERTS) {
      const place = [c.city, c.venue].filter(Boolean).join(" — ");
      lines.push(place ? `${c.date} · ${place}` : `${c.date}`);
    }
    if (!lines.length) lines.push("no dates yet");
    return lines;
  }, []);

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
      {/* voile rouge performance */}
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

        {/* DEBUG repères zones (tu pourras supprimer ensuite) */}
        {ZONES.map((z) => (
          <div
            key={z.id}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(${z.x}px, ${z.y}px) translate(-50%, -50%)`,
              width: 16,
              height: 16,
              borderRadius: 999,
              background: "rgba(255,255,255,0.14)",
              pointerEvents: "none",
              opacity: 0.35,
            }}
          />
        ))}

        {/* IMAGES */}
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

        {/* PERFORMANCE */}
        <ImageFragment
          src="/images/clip-01.jpg"
          intensity={intensities.performance ?? 0}
          x={700}
          y={520}
          w={300}
          h={200}
        />

        {/* ARCHIVES (dates) */}
        <TextFragment
          title="archives"
          lines={concertLines}
          intensity={intensities.archives ?? 0}
          revealBoost={inArchives ? revealBoost : 0}
          x={0}
          y={380}
          w={560}
        />

        {/* INFO (texte minimal) */}
        <TextFragment
          title="info"
          lines={[
            "Hannah Hajar — performance / ritual / noise",
            "contact: —",
            "links: —",
          ]}
          intensity={intensities.info ?? 0}
          revealBoost={inInfo ? revealBoost : 0}
          x={0}
          y={-400}
          w={560}
        />

        {/* SILENCE trace */}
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
          x:{Math.round(pos.x)} y:{Math.round(pos.y)} · still:{stillMs}ms
        </div>
        <div>
          music {Math.round((intensities.music ?? 0) * 100)}% · images{" "}
          {Math.round((intensities.images ?? 0) * 100)}% · perf{" "}
          {Math.round((intensities.performance ?? 0) * 100)}% · silence{" "}
          {Math.round((intensities.silence ?? 0) * 100)}% · archives{" "}
          {Math.round((intensities.archives ?? 0) * 100)}% · info{" "}
          {Math.round((intensities.info ?? 0) * 100)}%
        </div>
        <div style={{ opacity: 0.7 }}>
          pause in archives/info to reveal
        </div>
      </div>
    </div>
  );
}
