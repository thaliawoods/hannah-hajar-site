// src/components/Experience/Zones.ts
export type ZoneId = "music" | "images" | "performance" | "silence";

export type Zone = {
  id: ZoneId;
  x: number;
  y: number;
  radius: number;
};

export const ZONES = [
  { id: "music", x: -220, y: -120, radius: 260 },
  { id: "images", x: 220, y: -120, radius: 260 },
  { id: "performance", x: 220, y: 220, radius: 260 },
  { id: "silence", x: -220, y: 220, radius: 260 },
] as const;
