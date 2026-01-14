"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

interface SessionFormProps {
  onSuccess?: () => void;
  initialData?: {
    startTime?: Date;
    duration?: number;
    notes?: string;
    mood?: string;
    type?: string;
  };
}

export function SessionForm({ onSuccess, initialData }: SessionFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const duration = parseInt(formData.get("duration") as string);
    const startTime = new Date(formData.get("startTime") as string);
    const endTime = new Date(startTime.getTime() + duration * 60000);

    try {
      const response = await fetch("/api/sessions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          startTime: startTime.toISOString(),
          endTime: endTime.toISOString(),
          duration,
          notes: formData.get("notes") || undefined,
          mood: formData.get("mood") || undefined,
          type: formData.get("type") || undefined,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to log session");
      }

      toast.success("Session logged successfully!", {
        description: `${duration} minute meditation session recorded.`,
      });

      onSuccess?.();
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setError(message);
      toast.error("Failed to log session", {
        description: message,
      });
    } finally {
      setLoading(false);
    }
  };

  const defaultDateTime = initialData?.startTime
    ? new Date(initialData.startTime).toISOString().slice(0, 16)
    : new Date().toISOString().slice(0, 16);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Log Meditation Session</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="startTime">Start Time</Label>
            <Input
              id="startTime"
              name="startTime"
              type="datetime-local"
              defaultValue={defaultDateTime}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="duration">Duration (minutes)</Label>
            <Input
              id="duration"
              name="duration"
              type="number"
              min="1"
              defaultValue={initialData?.duration || 10}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">Type</Label>
            <Select id="type" name="type" defaultValue={initialData?.type || ""}>
              <option value="">Select type (optional)</option>
              <option value="guided">Guided</option>
              <option value="unguided">Unguided</option>
              <option value="breathwork">Breathwork</option>
              <option value="body-scan">Body Scan</option>
              <option value="loving-kindness">Loving Kindness</option>
              <option value="visualization">Visualization</option>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="mood">Mood</Label>
            <Select id="mood" name="mood" defaultValue={initialData?.mood || ""}>
              <option value="">Select mood (optional)</option>
              <option value="calm">Calm</option>
              <option value="focused">Focused</option>
              <option value="relaxed">Relaxed</option>
              <option value="energized">Energized</option>
              <option value="peaceful">Peaceful</option>
              <option value="distracted">Distracted</option>
              <option value="restless">Restless</option>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Textarea
              id="notes"
              name="notes"
              placeholder="How did the session go? Any insights?"
              defaultValue={initialData?.notes}
              rows={3}
            />
          </div>

          {error && (
            <div className="text-sm text-destructive">{error}</div>
          )}

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Logging..." : "Log Session"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
