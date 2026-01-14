"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface TimeOfDayProps {
  data: Array<{
    hour: number;
    hourLabel: string;
    count: number;
  }>;
}

export function TimeOfDay({ data }: TimeOfDayProps) {
  // Group into time periods for better visualization
  const periods = [
    { name: "Early Morning (5-8am)", start: 5, end: 8 },
    { name: "Morning (8-12pm)", start: 8, end: 12 },
    { name: "Afternoon (12-5pm)", start: 12, end: 17 },
    { name: "Evening (5-9pm)", start: 17, end: 21 },
    { name: "Night (9pm-5am)", start: 21, end: 5 },
  ];

  const periodData = periods.map((period) => {
    let count = 0;
    data.forEach((item) => {
      if (period.start < period.end) {
        if (item.hour >= period.start && item.hour < period.end) {
          count += item.count;
        }
      } else {
        // Handle night period that wraps around midnight
        if (item.hour >= period.start || item.hour < period.end) {
          count += item.count;
        }
      }
    });
    return {
      period: period.name,
      count,
    };
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Meditation Times</CardTitle>
        <CardDescription>
          When do you meditate most?
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={periodData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis type="number" className="text-xs" tick={{ fontSize: 12 }} />
            <YAxis
              type="category"
              dataKey="period"
              className="text-xs"
              tick={{ fontSize: 12 }}
              width={150}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "hsl(var(--foreground))" }}
              formatter={(value: number) => [value, "Sessions"]}
            />
            <Bar dataKey="count" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
