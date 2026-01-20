// src/components/Experience/Zones.ts
export const ZONES = [
  // proches du centre (comme avant)
  { id: "music", x: -220, y: -120, radius: 260 },
  { id: "images", x: 220, y: -120, radius: 260 },
  { id: "performance", x: 220, y: 220, radius: 260 },
  { id: "silence", x: -220, y: 220, radius: 260 },

  // MVP3 : aussi proches, mais légèrement au-dessus / en dessous
  { id: "info", x: 0, y: -220, radius: 240 },
  { id: "archives", x: 0, y: 220, radius: 240 },
] as const;

export type ZoneId = (typeof ZONES)[number]["id"];
