import { format, startOfDay, differenceInDays, parseISO } from "date-fns";

/**
 * Get the start of day in a specific timezone
 */
export function getStartOfDayInTimezone(date: Date, timezone: string): Date {
  // For simplicity, we'll use startOfDay without timezone conversion
  // In a production app, you'd want to use date-fns-tz for proper timezone handling
  return startOfDay(date);
}

/**
 * Group dates by day, returning unique date strings (YYYY-MM-DD)
 */
export function groupByDay(dates: Date[]): string[] {
  const uniqueDays = new Set<string>();

  dates.forEach((date) => {
    const dayString = format(startOfDay(date), "yyyy-MM-dd");
    uniqueDays.add(dayString);
  });

  return Array.from(uniqueDays).sort();
}

/**
 * Check if two dates are consecutive days
 */
export function areConsecutiveDays(date1String: string, date2String: string): boolean {
  const date1 = parseISO(date1String);
  const date2 = parseISO(date2String);
  return Math.abs(differenceInDays(date1, date2)) === 1;
}

/**
 * Get date string in YYYY-MM-DD format
 */
export function getDateString(date: Date): string {
  return format(startOfDay(date), "yyyy-MM-dd");
}
