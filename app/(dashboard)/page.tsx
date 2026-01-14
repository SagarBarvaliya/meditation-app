"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { SessionForm } from "@/components/forms/session-form";
import { StreakDisplay } from "@/components/dashboard/streak-display";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

interface MeditationSession {
  id: string;
  startTime: string;
  duration: number;
  notes?: string;
  mood?: string;
  type?: string;
}

export default function DashboardPage() {
  const [showForm, setShowForm] = useState(false);
  const queryClient = useQueryClient();

  const { data: sessionsData, isLoading } = useQuery({
    queryKey: ["sessions"],
    queryFn: async () => {
      const response = await fetch("/api/sessions?limit=5");
      if (!response.ok) throw new Error("Failed to fetch sessions");
      return response.json();
    },
  });

  const handleSessionCreated = () => {
    queryClient.invalidateQueries({ queryKey: ["sessions"] });
    queryClient.invalidateQueries({ queryKey: ["streak"] });
    setShowForm(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "Log Session"}
        </Button>
      </div>

      {showForm && (
        <SessionForm onSuccess={handleSessionCreated} />
      )}

      <div className="grid gap-6 md:grid-cols-3">
        <StreakDisplay />

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Sessions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {sessionsData?.pagination?.total || 0}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {sessionsData?.sessions?.reduce((acc: number, s: MeditationSession) => acc + s.duration, 0) || 0} min
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Sessions</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : sessionsData?.sessions?.length === 0 ? (
            <p className="text-muted-foreground">
              No sessions yet. Log your first meditation session to get started!
            </p>
          ) : (
            <div className="space-y-4">
              {sessionsData?.sessions?.map((session: MeditationSession) => (
                <div
                  key={session.id}
                  className="flex items-start justify-between border-b pb-4 last:border-0 last:pb-0"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">
                        {session.duration} minutes
                      </p>
                      {session.type && (
                        <Badge variant="secondary">{session.type}</Badge>
                      )}
                      {session.mood && (
                        <Badge variant="outline">{session.mood}</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {format(new Date(session.startTime), "PPp")}
                    </p>
                    {session.notes && (
                      <p className="text-sm text-muted-foreground mt-1">
                        {session.notes}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
