"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SessionsByDay } from "@/components/charts/sessions-by-day";
import { DurationTrend } from "@/components/charts/duration-trend";
import { TimeOfDay } from "@/components/charts/time-of-day";
import { TypeDistribution } from "@/components/charts/type-distribution";
import { MoodDistribution } from "@/components/charts/mood-distribution";

interface StatisticsData {
  overview: {
    totalSessions: number;
    totalDuration: number;
    averageDuration: number;
    thisWeek: {
      sessions: number;
      duration: number;
    };
    lastWeek: {
      sessions: number;
      duration: number;
    };
  };
  charts: {
    sessionsByDay: Array<{ date: string; count: number; duration: number }>;
    sessionsByHour: Array<{ hour: number; hourLabel: string; count: number }>;
    sessionsByType: Array<{ type: string; count: number }>;
    sessionsByMood: Array<{ mood: string; count: number }>;
  };
}

export default function StatisticsPage() {
  const [timeRange, setTimeRange] = useState(30);

  const { data, isLoading } = useQuery<StatisticsData>({
    queryKey: ["statistics", timeRange],
    queryFn: async () => {
      const response = await fetch(`/api/statistics?days=${timeRange}`);
      if (!response.ok) throw new Error("Failed to fetch statistics");
      return response.json();
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-8">
        <h1 className="text-3xl font-bold">Statistics</h1>
        <p className="text-muted-foreground">Loading statistics...</p>
      </div>
    );
  }

  const overview = data?.overview;
  const charts = data?.charts;

  const weekComparison =
    overview && overview.lastWeek.sessions > 0
      ? {
          sessionsChange: Math.round(
            ((overview.thisWeek.sessions - overview.lastWeek.sessions) /
              overview.lastWeek.sessions) *
              100
          ),
          durationChange: Math.round(
            ((overview.thisWeek.duration - overview.lastWeek.duration) /
              overview.lastWeek.duration) *
              100
          ),
        }
      : null;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Statistics</h1>
        <div className="flex gap-2">
          <Button
            variant={timeRange === 7 ? "default" : "outline"}
            size="sm"
            onClick={() => setTimeRange(7)}
          >
            7 days
          </Button>
          <Button
            variant={timeRange === 30 ? "default" : "outline"}
            size="sm"
            onClick={() => setTimeRange(30)}
          >
            30 days
          </Button>
          <Button
            variant={timeRange === 90 ? "default" : "outline"}
            size="sm"
            onClick={() => setTimeRange(90)}
          >
            90 days
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Sessions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{overview?.totalSessions || 0}</div>
            {weekComparison && (
              <p className="text-xs text-muted-foreground mt-2">
                {weekComparison.sessionsChange > 0 ? "+" : ""}
                {weekComparison.sessionsChange}% from last week
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {overview?.totalDuration || 0}
              <span className="text-lg text-muted-foreground ml-1">min</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {Math.floor((overview?.totalDuration || 0) / 60)}h{" "}
              {(overview?.totalDuration || 0) % 60}m total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Average Duration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {overview?.averageDuration || 0}
              <span className="text-lg text-muted-foreground ml-1">min</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">per session</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              This Week
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {overview?.thisWeek.sessions || 0}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {overview?.thisWeek.duration || 0} minutes
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 md:grid-cols-2">
        {charts && <SessionsByDay data={charts.sessionsByDay} />}
        {charts && <DurationTrend data={charts.sessionsByDay} />}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {charts && <TimeOfDay data={charts.sessionsByHour} />}
        {charts && <TypeDistribution data={charts.sessionsByType} />}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {charts && <MoodDistribution data={charts.sessionsByMood} />}
        <Card>
          <CardHeader>
            <CardTitle>Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Consistency</h4>
              <p className="text-sm text-muted-foreground">
                {overview && overview.totalSessions > 0 ? (
                  <>
                    You've completed {overview.totalSessions} meditation sessions.
                    Keep building your practice!
                  </>
                ) : (
                  "Start logging sessions to see your progress."
                )}
              </p>
            </div>
            {overview && overview.averageDuration > 0 && (
              <div>
                <h4 className="font-semibold mb-2">Session Length</h4>
                <p className="text-sm text-muted-foreground">
                  Your average session is {overview.averageDuration} minutes.
                  {overview.averageDuration < 10
                    ? " Consider gradually increasing your duration."
                    : overview.averageDuration > 30
                    ? " Great job with longer sessions!"
                    : " That's a solid meditation length!"}
                </p>
              </div>
            )}
            {weekComparison && (
              <div>
                <h4 className="font-semibold mb-2">Weekly Trend</h4>
                <p className="text-sm text-muted-foreground">
                  {weekComparison.sessionsChange > 0 ? (
                    <>
                      You're practicing {Math.abs(weekComparison.sessionsChange)}% more
                      this week. Excellent progress! 🎉
                    </>
                  ) : weekComparison.sessionsChange < 0 ? (
                    <>
                      Your practice is down {Math.abs(weekComparison.sessionsChange)}%
                      this week. Let's get back on track!
                    </>
                  ) : (
                    "You're maintaining a steady practice."
                  )}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
