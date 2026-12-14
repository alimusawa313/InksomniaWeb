// The visitor's own clock. ?t=HH:MM overrides it, for testing only.
export function now() {
  const q = new URLSearchParams(location.search).get("t");
  const m = q && /^(\d{1,2}):(\d{2})$/.exec(q);
  if (m && +m[1] < 24 && +m[2] < 60) return { h: +m[1], m: +m[2], faked: true };
  const d = new Date();
  return { h: d.getHours(), m: d.getMinutes(), faked: false };
}
/** after about 7pm and before 5am */
export const isNight = (h) => h >= 19 || h < 5;
/** the moth is only up between 1am and 5am */
export const mothTime = (h) => h >= 1 && h < 5;
export function words({ h, m }) {
  const hh = ((h + 11) % 12) + 1;
  return `${hh}:${String(m).padStart(2, "0")}${h < 12 ? "am" : "pm"}`;
}
