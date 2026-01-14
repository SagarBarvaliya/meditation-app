"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "sonner";

interface ReminderFormProps {
  onSuccess?: () => void;
}

const DAYS = [
  { value: "0", label: "Sun" },
  { value: "1", label: "Mon" },
  { value: "2", label: "Tue" },
  { value: "3", label: "Wed" },
  { value: "4", label: "Thu" },
  { value: "5", label: "Fri" },
  { value: "6", label: "Sat" },
];

export function ReminderForm({ onSuccess }: ReminderFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedDays, setSelectedDays] = useState<string[]>(["0", "1", "2", "3", "4", "5", "6"]);

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch("/api/reminders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          time: formData.get("time"),
          enabled: true,
          daysOfWeek: selectedDays.sort().join(","),
          message: formData.get("message") || "Time to meditate! 🧘",
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to create reminder");
      }

      toast.success("Reminder created!", {
        description: `You'll be reminded at ${formData.get("time")} on selected days.`,
      });

      onSuccess?.();
      (e.target as HTMLFormElement).reset();
      setSelectedDays(["0", "1", "2", "3", "4", "5", "6"]);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setError(message);
      toast.error("Failed to create reminder", {
        description: message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Reminder</CardTitle>
        <CardDescription>Set up a daily meditation reminder</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="time">Reminder Time</Label>
            <Input
              id="time"
              name="time"
              type="time"
              defaultValue="08:00"
              required
            />
            <p className="text-xs text-muted-foreground">
              Choose what time you want to receive your meditation reminder
            </p>
          </div>

          <div className="space-y-2">
            <Label>Days of the Week</Label>
            <div className="flex gap-2 flex-wrap">
              {DAYS.map((day) => (
                <Button
                  key={day.value}
                  type="button"
                  variant={selectedDays.includes(day.value) ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleDay(day.value)}
                  className="w-12"
                >
                  {day.label}
                </Button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Select the days you want to be reminded
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Custom Message (optional)</Label>
            <Input
              id="message"
              name="message"
              type="text"
              placeholder="Time to meditate! 🧘"
              maxLength={100}
            />
            <p className="text-xs text-muted-foreground">
              Customize your reminder message
            </p>
          </div>

          {error && (
            <div className="text-sm text-destructive">{error}</div>
          )}

          <Button type="submit" disabled={loading || selectedDays.length === 0} className="w-full">
            {loading ? "Creating..." : "Create Reminder"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
