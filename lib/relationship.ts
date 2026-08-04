// Relationship start date — set NEXT_PUBLIC_ANNIVERSARY (ISO 8601, e.g. "2023-02-14T12:00:00Z")
// or edit the fallback below. This drives the live count-up on the landing page.
export const ANNIVERSARY = (() => {
  const fromEnv = process.env.NEXT_PUBLIC_ANNIVERSARY;
  if (fromEnv) {
    const t = new Date(fromEnv).getTime();
    if (!Number.isNaN(t)) return t;
  }
  return new Date("2025-10-04T15:30:00Z").getTime();
})();

export type Elapsed = {
  years: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

export function elapsedSince(start: number, now: number): Elapsed {
  let ms = Math.max(0, now - start);
  const seconds = Math.floor(ms / 1000);
  ms -= seconds * 1000;
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const years = Math.floor(days / 365.2425);
  return { years, days, hours, minutes, seconds };
}