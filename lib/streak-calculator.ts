import { startOfDay, differenceInDays, parseISO } from "date-fns";
import { getDateString, groupByDay, areConsecutiveDays } from "./date-utils";

export interface StreakResult {
  currentStreak: number;
  longestStreak: number;
  todayCompleted: boolean;
}

export interface MeditationSessionData {
  startTime: Date | string;
}

/**
 * Calculate meditation streaks from a list of sessions
 *
 * Algorithm:
 * 1. Extract and group sessions by unique days
 * 2. Sort days in descending order (most recent first)
 * 3. Calculate current streak by counting consecutive days from today
 * 4. Calculate longest streak by finding maximum consecutive days in history
 *
 * @param sessions Array of meditation sessions
 * @param userTimezone User's timezone (for future timezone support)
 * @returns Object containing current streak, longest streak, and whether today is completed
 */
export function calculateStreak(
  sessions: MeditationSessionData[],
  userTimezone: string = "UTC"
): StreakResult {
  if (sessions.length === 0) {
    return {
      currentStreak: 0,
      longestStreak: 0,
      todayCompleted: false,
    };
  }

  // Convert all session start times to Date objects and group by day
  const sessionDates = sessions.map((session) =>
    typeof session.startTime === "string"
      ? parseISO(session.startTime)
      : session.startTime
  );

  const uniqueDays = groupByDay(sessionDates);

  if (uniqueDays.length === 0) {
    return {
      currentStreak: 0,
      longestStreak: 0,
      todayCompleted: false,
    };
  }

  // Sort in descending order (most recent first)
  uniqueDays.sort((a, b) => b.localeCompare(a));

  const today = getDateString(new Date());
  const todayCompleted = uniqueDays[0] === today;

  // Calculate current streak
  let currentStreak = 0;
  const startDate = todayCompleted ? today : uniqueDays[0];

  // If the most recent session is from today, start counting from today
  // If not, check if the most recent session is from yesterday
  if (todayCompleted) {
    currentStreak = 1;
    for (let i = 1; i < uniqueDays.length; i++) {
      if (areConsecutiveDays(uniqueDays[i - 1], uniqueDays[i])) {
        currentStreak++;
      } else {
        break;
      }
    }
  } else {
    // Check if the most recent session was yesterday
    const yesterday = getDateString(
      new Date(new Date().setDate(new Date().getDate() - 1))
    );
    if (uniqueDays[0] === yesterday) {
      currentStreak = 1;
      for (let i = 1; i < uniqueDays.length; i++) {
        if (areConsecutiveDays(uniqueDays[i - 1], uniqueDays[i])) {
          currentStreak++;
        } else {
          break;
        }
      }
    } else {
      // Streak is broken
      currentStreak = 0;
    }
  }

  // Calculate longest streak
  let longestStreak = 0;
  let tempStreak = 1;

  for (let i = 1; i < uniqueDays.length; i++) {
    if (areConsecutiveDays(uniqueDays[i - 1], uniqueDays[i])) {
      tempStreak++;
    } else {
      longestStreak = Math.max(longestStreak, tempStreak);
      tempStreak = 1;
    }
  }
  longestStreak = Math.max(longestStreak, tempStreak);

  // Current streak might be the longest
  longestStreak = Math.max(longestStreak, currentStreak);

  return {
    currentStreak,
    longestStreak,
    todayCompleted,
  };
}
