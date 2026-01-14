import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { startOfDay, subDays, format, getHours } from "date-fns";

// GET /api/statistics - Get aggregated statistics
export async function GET(req: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const days = parseInt(searchParams.get("days") || "30");

    // Fetch all user's meditation sessions
    const allSessions = await prisma.meditationSession.findMany({
      where: {
        userId: session.user.id,
      },
      orderBy: {
        startTime: "desc",
      },
    });

    // Calculate overview metrics
    const totalSessions = allSessions.length;
    const totalDuration = allSessions.reduce((sum, s) => sum + s.duration, 0);
    const averageDuration =
      totalSessions > 0 ? Math.round(totalDuration / totalSessions) : 0;

    // Get sessions from last N days
    const cutoffDate = subDays(startOfDay(new Date()), days - 1);
    const recentSessions = allSessions.filter(
      (s) => new Date(s.startTime) >= cutoffDate
    );

    // Sessions by day (last N days)
    const sessionsByDay: { [key: string]: number } = {};
    const durationByDay: { [key: string]: number } = {};

    // Initialize all days in range
    for (let i = 0; i < days; i++) {
      const date = format(subDays(new Date(), i), "yyyy-MM-dd");
      sessionsByDay[date] = 0;
      durationByDay[date] = 0;
    }

    // Fill in actual data
    recentSessions.forEach((session) => {
      const dateKey = format(startOfDay(new Date(session.startTime)), "yyyy-MM-dd");
      if (sessionsByDay[dateKey] !== undefined) {
        sessionsByDay[dateKey]++;
        durationByDay[dateKey] += session.duration;
      }
    });

    // Convert to array and sort by date
    const sessionsByDayArray = Object.entries(sessionsByDay)
      .map(([date, count]) => ({
        date,
        count,
        duration: durationByDay[date],
      }))
      .sort((a, b) => a.date.localeCompare(b.date));

    // Sessions by hour of day
    const sessionsByHour: { [key: number]: number } = {};
    for (let i = 0; i < 24; i++) {
      sessionsByHour[i] = 0;
    }

    allSessions.forEach((session) => {
      const hour = getHours(new Date(session.startTime));
      sessionsByHour[hour]++;
    });

    const sessionsByHourArray = Object.entries(sessionsByHour).map(
      ([hour, count]) => ({
        hour: parseInt(hour),
        hourLabel: `${hour.padStart(2, "0")}:00`,
        count,
      })
    );

    // Sessions by type
    const sessionsByType: { [key: string]: number } = {};
    allSessions.forEach((session) => {
      if (session.type) {
        sessionsByType[session.type] = (sessionsByType[session.type] || 0) + 1;
      }
    });

    const sessionsByTypeArray = Object.entries(sessionsByType)
      .map(([type, count]) => ({
        type: type.charAt(0).toUpperCase() + type.slice(1),
        count,
      }))
      .sort((a, b) => b.count - a.count);

    // Sessions by mood
    const sessionsByMood: { [key: string]: number } = {};
    allSessions.forEach((session) => {
      if (session.mood) {
        sessionsByMood[session.mood] = (sessionsByMood[session.mood] || 0) + 1;
      }
    });

    const sessionsByMoodArray = Object.entries(sessionsByMood)
      .map(([mood, count]) => ({
        mood: mood.charAt(0).toUpperCase() + mood.slice(1),
        count,
      }))
      .sort((a, b) => b.count - a.count);

    // This week vs last week
    const now = new Date();
    const weekAgo = subDays(now, 7);
    const twoWeeksAgo = subDays(now, 14);

    const thisWeekSessions = allSessions.filter(
      (s) => new Date(s.startTime) >= weekAgo
    );
    const lastWeekSessions = allSessions.filter(
      (s) => new Date(s.startTime) >= twoWeeksAgo && new Date(s.startTime) < weekAgo
    );

    const thisWeekCount = thisWeekSessions.length;
    const lastWeekCount = lastWeekSessions.length;
    const thisWeekDuration = thisWeekSessions.reduce((sum, s) => sum + s.duration, 0);
    const lastWeekDuration = lastWeekSessions.reduce((sum, s) => sum + s.duration, 0);

    return NextResponse.json({
      overview: {
        totalSessions,
        totalDuration,
        averageDuration,
        thisWeek: {
          sessions: thisWeekCount,
          duration: thisWeekDuration,
        },
        lastWeek: {
          sessions: lastWeekCount,
          duration: lastWeekDuration,
        },
      },
      charts: {
        sessionsByDay: sessionsByDayArray,
        sessionsByHour: sessionsByHourArray.filter((h) => h.count > 0),
        sessionsByType: sessionsByTypeArray,
        sessionsByMood: sessionsByMoodArray,
      },
    });
  } catch (error) {
    console.error("Error fetching statistics:", error);
    return NextResponse.json(
      { error: "Failed to fetch statistics" },
      { status: 500 }
    );
  }
}
