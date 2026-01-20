// src/lib/math/distance.ts
import type { Zone } from "@/components/Experience/Zones";

export function zoneIntensity(
  camX: number,
  camY: number,
  zone: Zone
) {
  const dx = camX - zone.x;
  const dy = camY - zone.y;
  const d = Math.sqrt(dx * dx + dy * dy);
  const t = 1 - d / zone.radius;
  return Math.max(0, Math.min(1, t));
}
