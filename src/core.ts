// ARA 2017 Hospital Logistics Robot Board core: transparent weighted scoring.
export const AGENT = "ara2017";
export const PORT = 20170;
export const VERSION = "1.0.0";
export const DATE = "2026-12-18";
export const FIELDS = [{"key": "distance_m", "max": 600, "weight": 25, "sign": -1}, {"key": "elevator_wait_min", "max": 15, "weight": 20, "sign": -1}, {"key": "urgency_pct", "max": 100, "weight": 30, "sign": 1}, {"key": "sterile_priority_pct", "max": 100, "weight": 25, "sign": 1}] as const;
export const DCOEF = [2, 0.022, 1, 0, 0, 0]; // base, a, b, c, d, a*b
export const DEMO_ITEMS: any[] = [{"name": "Pharmacy to ward 4B", "distance_m": 320, "elevator_wait_min": 4, "urgency_pct": 85, "sterile_priority_pct": 60}, {"name": "Lab samples to analysis", "distance_m": 210, "elevator_wait_min": 2, "urgency_pct": 95, "sterile_priority_pct": 80}, {"name": "Sterile kits to operating theatre", "distance_m": 450, "elevator_wait_min": 7, "urgency_pct": 90, "sterile_priority_pct": 100}, {"name": "Linen round, night shift", "distance_m": 520, "elevator_wait_min": 3, "urgency_pct": 30, "sterile_priority_pct": 40}, {"name": "Meal trays to recovery", "distance_m": 180, "elevator_wait_min": 5, "urgency_pct": 55, "sterile_priority_pct": 35}];
const round1 = (v: number): number => Math.round(v * 10) / 10;
const level = (s: number): string => (s >= 75 ? "strong" : s >= 55 ? "steady" : "review");
export function analyze(items: any): any {
  if (!Array.isArray(items) || items.length === 0) throw new Error("items must be a non-empty list");
  const rows = items.map((it: any) => {
    if (!it || typeof it.name !== "string" || !it.name.trim()) throw new Error("item name is required");
    const vals: number[] = []; let score = 0; const flags: string[] = [];
    for (const f of FIELDS) {
      const v = it[f.key];
      if (typeof v !== "number" || !Number.isFinite(v) || v < 0) throw new Error("field " + f.key + " must be a finite number >= 0");
      vals.push(v);
      const r = Math.min(v / f.max, 1);
      score += f.weight * (f.sign > 0 ? r : 1 - r);
      if (f.sign < 0 && v > 0.75 * f.max) flags.push("watch:" + f.key);
    }
    score = round1(score);
    if (score < 45) flags.push("review");
    if (score >= 80) flags.push("strong");
    const derived = round1(DCOEF[0] + DCOEF[1]*vals[0] + DCOEF[2]*vals[1] + DCOEF[3]*vals[2] + DCOEF[4]*vals[3] + DCOEF[5]*vals[0]*vals[1]);
    return { name: it.name, score, level: level(score), derived, flags };
  });
  const best = rows.reduce((a: any, b: any) => (b.score > a.score ? b : a), rows[0]);
  return { agent: AGENT, date: DATE, items: rows, summary: {
    count: rows.length,
    average: round1(rows.reduce((s: number, r: any) => s + r.score, 0) / rows.length),
    best: best.name,
    caution: rows.filter((r: any) => r.score < 55 || r.flags.length).length,
    total_derived: round1(rows.reduce((s: number, r: any) => s + r.derived, 0)),
  } };
}
export const demo = (): any => analyze(DEMO_ITEMS);
