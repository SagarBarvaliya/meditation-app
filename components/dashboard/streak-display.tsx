"use client";

import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface StreakData {
  currentStreak: number;
  longestStreak: number;
  todayCompleted: boolean;
}

export function StreakDisplay() {
  const { data: streakData, isLoading } = useQuery<StreakData>({
    queryKey: ["streak"],
    queryFn: async () => {
      const response = await fetch("/api/streak");
      if (!response.ok) throw new Error("Failed to fetch streak");
      return response.json();
    },
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Current Streak
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">Loading...</div>
        </CardContent>
      </Card>
    );
  }

  const currentStreak = streakData?.currentStreak || 0;
  const longestStreak = streakData?.longestStreak || 0;
  const todayCompleted = streakData?.todayCompleted || false;

  return (
    <Card className="relative overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Current Streak
          </CardTitle>
          {todayCompleted && (
            <Badge variant="secondary" className="text-xs">
              ✓ Today
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-baseline gap-2">
          <div className="text-5xl font-bold">{currentStreak}</div>
          <div className="text-2xl text-muted-foreground">
            {currentStreak === 1 ? "day" : "days"}
          </div>
          {currentStreak > 0 && <div className="text-3xl">🔥</div>}
        </div>

        {longestStreak > 0 && (
          <div className="flex items-center justify-between pt-2 border-t">
            <span className="text-sm text-muted-foreground">
              Longest Streak
            </span>
            <span className="text-sm font-semibold">
              {longestStreak} {longestStreak === 1 ? "day" : "days"}
            </span>
          </div>
        )}

        {currentStreak === 0 && !todayCompleted && (
          <p className="text-sm text-muted-foreground">
            Start your streak by logging a meditation session today!
          </p>
        )}

        {currentStreak > 0 && !todayCompleted && (
          <p className="text-sm text-amber-600 dark:text-amber-500">
            Log a session today to keep your streak going!
          </p>
        )}
      </CardContent>
    </Card>
  );
}
