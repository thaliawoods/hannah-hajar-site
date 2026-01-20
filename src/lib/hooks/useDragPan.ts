// src/lib/hooks/useDragPan.ts
"use client";

import { useCallback, useRef, useState } from "react";

type Point = { x: number; y: number };

export function useDragPan() {
  const [pos, setPos] = useState<Point>({ x: 0, y: 0 });
  const dragging = useRef(false);
  const start = useRef<Point>({ x: 0, y: 0 });
  const startPos = useRef<Point>({ x: 0, y: 0 });

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    dragging.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY };
    startPos.current = pos;
  }, [pos]);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragging.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;

    // drag = move camera (inverted feels more "grab")
    setPos({ x: startPos.current.x + dx, y: startPos.current.y + dy });
  }, []);

  const onPointerUp = useCallback((e: React.PointerEvent) => {
    dragging.current = false;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {}
  }, []);

  return { pos, setPos, onPointerDown, onPointerMove, onPointerUp };
}
