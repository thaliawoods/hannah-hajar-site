// src/lib/data/concerts.ts
export type Concert = {
  date: string; // "2026-02-14" ou "14 Feb 2026"
  city?: string;
  venue?: string;
  url?: string;
};

export const CONCERTS: Concert[] = [
  // Remplace par tes vraies dates
  { date: "2026-02-14", city: "Paris", venue: "—", url: "" },
  { date: "2026-03-01", city: "Lyon", venue: "—", url: "" },
  { date: "2026-04-12", city: "Bruxelles", venue: "—", url: "" },
];
