import { DAILY_VERSES } from "@/data/daily-verses";
import { EASTER_DAYS, FIXED_DAYS, LIFE_OF_JESUS, type LifeEvent } from "@/data/life-of-jesus";
import { QUOTES, type Quote } from "@/data/quotes";

const MONTH_LENGTHS = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const DAY_MS = 86_400_000;

/**
 * Position of a calendar date in a 366-day year (1 January = 0, 31 December = 365).
 * 29 February always has its own slot, so a date maps to the same position every year.
 */
export function dayIndex(date: Date): number {
  let index = date.getDate() - 1;
  for (let m = 0; m < date.getMonth(); m++) index += MONTH_LENGTHS[m] ?? 0;
  return index;
}

export function dailyVerseRef(date: Date): string {
  return DAILY_VERSES[dayIndex(date) % DAILY_VERSES.length] ?? "John 3:16";
}

export function dailyQuote(date: Date): Quote | undefined {
  return QUOTES[dayIndex(date) % QUOTES.length];
}

/** Easter Day in the Western (Gregorian) calendar, as kept by Lutheran churches. */
export function easterDate(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

function daysBetween(from: Date, to: Date): number {
  const a = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
  const b = Date.UTC(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.round((b - a) / DAY_MS);
}

const FIXED_DAY_NAMES: Record<string, string> = {
  "12-24": "Christmas Eve",
  "12-25": "Christmas Day",
  "12-26": "Second Day of Christmas",
  "12-28": "Holy Innocents",
  "1-1": "The Name of Jesus",
  "1-6": "Epiphany",
  "2-2": "The Presentation of Our Lord",
  "3-25": "The Annunciation",
  "8-6": "The Transfiguration",
};

export interface JesusToday extends LifeEvent {
  /** Name of the church-year day, or null on an ordinary day of the Gospel walk. */
  occasion: string | null;
  /** True when the story belongs to this date in the church year. */
  feast: boolean;
}

// The Gospel walk runs from 7 January to 20 December; Christmas stories take the days around it.
const WALK_START = 6;
const WALK_END = 354;

/**
 * The story of Jesus shown for a date: a church-year day tied to Easter first,
 * then a fixed church-year date, otherwise the next step in the Gospel walk.
 */
export function jesusOnThisDay(date: Date): JesusToday {
  const easter = EASTER_DAYS[daysBetween(easterDate(date.getFullYear()), date)];
  if (easter) {
    return { title: easter.title, ref: easter.ref, occasion: easter.day, feast: true };
  }

  const key = `${date.getMonth() + 1}-${date.getDate()}`;
  const fixed = FIXED_DAYS[key];
  if (fixed) {
    return { ...fixed, occasion: FIXED_DAY_NAMES[key] ?? null, feast: true };
  }

  const index = dayIndex(date);
  const first = LIFE_OF_JESUS[0];
  const second = LIFE_OF_JESUS[1];
  let event: LifeEvent | undefined;
  if (index > WALK_END) event = first;
  else if (index < WALK_START) event = second;
  else {
    const steps = LIFE_OF_JESUS.length - 2;
    const span = WALK_END - WALK_START + 1;
    event = LIFE_OF_JESUS[2 + Math.floor(((index - WALK_START) * steps) / span)];
  }
  const chosen = event ?? first ?? { title: "Jesus is born in Bethlehem", ref: "Luke 2:6-14" };
  return { ...chosen, occasion: null, feast: false };
}

export function toIsoDate(date: Date): string {
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${mm}-${dd}`;
}

export function fromIsoDate(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  const date = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return toIsoDate(date) === value ? date : null;
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}
