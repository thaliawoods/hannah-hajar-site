// src/app/page.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Experience from "@/components/Experience/Experience";
import { AudioEngine } from "@/lib/audio/AudioEngine";

export default function Page() {
  const [entered, setEntered] = useState(false);
  const engineRef = useRef<AudioEngine | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    engineRef.current = new AudioEngine();
    return () => {
      engineRef.current = null;
    };
  }, []);

  const onEnter = async () => {
    if (!engineRef.current) return;
    setLoading(true);
    try {
      await engineRef.current.loadDrone("/audio/drone.mp3");
      engineRef.current.startDroneLoop();
      setEntered(true);
    } finally {
      setLoading(false);
    }
  };

  if (entered) {
    return (
      <>
        {/* Marker visible */}
        <div
          style={{
            position: "fixed",
            top: 10,
            left: 10,
            zIndex: 9999,
            background: "lime",
            color: "black",
            padding: "6px 8px",
            fontSize: 12,
            fontFamily: "system-ui",
          }}
        >
          ENTERED = TRUE
        </div>

        <Experience audio={engineRef.current} />
      </>
    );
  }

  return (
    <main
      className="min-h-screen flex items-center justify-center"
      style={{
        background: "radial-gradient(circle at 50% 40%, #120000, #000000 55%)",
        color: "#f2f2f2",
      }}
    >
      {/* Marker visible */}
      <div
        style={{
          position: "fixed",
          top: 10,
          left: 10,
          zIndex: 9999,
          background: "cyan",
          color: "black",
          padding: "6px 8px",
          fontSize: 12,
          fontFamily: "system-ui",
        }}
      >
        ENTERED = FALSE
      </div>

      <div style={{ textAlign: "center", padding: 24 }}>
        <div
          style={{
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            opacity: 0.85,
            fontSize: 14,
            marginBottom: 18,
          }}
        >
          Hannah Hajar
        </div>

        <button
          onClick={onEnter}
          disabled={loading}
          style={{
            background: "transparent",
            border: "1px solid rgba(242,242,242,0.35)",
            padding: "14px 18px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            fontSize: 12,
            opacity: loading ? 0.6 : 0.95,
            cursor: loading ? "default" : "pointer",
          }}
        >
          {loading ? "entering…" : "enter / listen"}
        </button>

        <div style={{ marginTop: 14, opacity: 0.35, fontSize: 12 }}>
          sound begins on entry
        </div>
      </div>
    </main>
  );
}
