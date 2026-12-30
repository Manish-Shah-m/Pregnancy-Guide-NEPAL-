// Pregnancy date maths. All dates are date-only strings (YYYY-MM-DD) handled in UTC
// so that daylight-saving / timezone offsets can never shift a day.
const DAY = 86_400_000;

export const isKey = (k?: string | null): k is string => {
  if (!k || !/^\d{4}-\d{2}-\d{2}$/.test(k)) return false;
  const ms = parseKey(k);
  return !Number.isNaN(ms) && toKey(ms) === k;
};
export const parseKey = (k: string) => {
  const [y, m, d] = k.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
};
export const toKey = (ms: number) => new Date(ms).toISOString().slice(0, 10);
export const addDays = (k: string, n: number) => toKey(parseKey(k) + n * DAY);
export const diffDays = (a: string, b: string) => Math.round((parseKey(a) - parseKey(b)) / DAY);
/** Today's date in Nepal (UTC+05:45). */
export const todayKey = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu" }).format(new Date());

export type PregnancyCalc = {
  lmp: string; edd: string; totalDays: number; weeks: number; days: number;
  trimester: 1 | 2 | 3; progress: number; daysLeft: number; contentWeek: number; overdue: boolean;
};

/** Naegele's rule: EDD = LMP + 280 days. If only an EDD is known, LMP = EDD − 280 days. */
export function computePregnancy(input: { lmp?: string | null; edd?: string | null }, today = todayKey()): PregnancyCalc | null {
  let lmp = input.lmp && isKey(input.lmp) ? input.lmp : null;
  let edd = input.edd && isKey(input.edd) ? input.edd : null;
  if (!lmp && !edd) return null;
  if (!lmp && edd) lmp = addDays(edd, -280);
  if (lmp && !edd) edd = addDays(lmp, 280);
  const totalDays = diffDays(today, lmp!);
  const weeks = Math.floor(totalDays / 7);
  const days = ((totalDays % 7) + 7) % 7;
  return {
    lmp: lmp!, edd: edd!, totalDays, weeks, days,
    trimester: weeks < 14 ? 1 : weeks < 28 ? 2 : 3,
    progress: Math.min(1, Math.max(0, totalDays / 280)),
    daysLeft: diffDays(edd!, today),
    contentWeek: Math.min(40, Math.max(1, weeks)),
    overdue: totalDays > 280,
  };
}

export function validatePregnancyInput(lmp?: string, edd?: string, today = todayKey()): string | null {
  if (!lmp && !edd) return "Enter either your last menstrual period (LMP) or your estimated due date.";
  if (lmp) {
    if (!isKey(lmp)) return "That LMP date is not a valid date.";
    if (diffDays(lmp, today) > 0) return "Your LMP cannot be in the future.";
    if (diffDays(today, lmp) > 301) return "That LMP is more than 43 weeks ago. Please check the date.";
  }
  if (edd) {
    if (!isKey(edd)) return "That due date is not a valid date.";
    if (diffDays(edd, today) < -21) return "That due date is more than three weeks in the past.";
    if (diffDays(edd, today) > 285) return "That due date is too far in the future.";
  }
  return null;
}

export function babyAge(birthDate: string, today = todayKey()) {
  const d = Math.max(0, diffDays(today, birthDate));
  return { days: d, weeks: Math.floor(d / 7), months: Math.floor(d / 30.4375) };
}
