"use client";

import { useState } from "react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";

interface MeditationSession {
  id: string;
  startTime: string;
  duration: number;
  notes?: string;
  mood?: string;
  type?: string;
}

export default function SessionsPage() {
  const [page, setPage] = useState(0);
  const limit = 20;
  const queryClient = useQueryClient();

  const { data: sessionsData, isLoading } = useQuery({
    queryKey: ["sessions", page],
    queryFn: async () => {
      const response = await fetch(`/api/sessions?limit=${limit}&offset=${page * limit}`);
      if (!response.ok) throw new Error("Failed to fetch sessions");
      return response.json();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (sessionId: string) => {
      const response = await fetch(`/api/sessions/${sessionId}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete session");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sessions"] });
      queryClient.invalidateQueries({ queryKey: ["streak"] });
    },
  });

  const handleDelete = async (sessionId: string) => {
    toast.promise(
      deleteMutation.mutateAsync(sessionId),
      {
        loading: "Deleting session...",
        success: "Session deleted successfully",
        error: "Failed to delete session",
      }
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">All Sessions</h1>
        <div className="text-sm text-muted-foreground">
          {sessionsData?.pagination?.total || 0} total sessions
        </div>
      </div>

      {isLoading ? (
        <p className="text-muted-foreground">Loading sessions...</p>
      ) : sessionsData?.sessions?.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground mb-4">
              No meditation sessions yet.
            </p>
            <Button asChild>
              <a href="/dashboard">Log your first session</a>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-4">
            {sessionsData?.sessions?.map((session: MeditationSession) => (
              <Card key={session.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-lg">
                          {session.duration} minutes
                        </h3>
                        {session.type && (
                          <Badge variant="secondary">{session.type}</Badge>
                        )}
                        {session.mood && (
                          <Badge variant="outline">{session.mood}</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {format(new Date(session.startTime), "EEEE, MMMM d, yyyy 'at' h:mm a")}
                      </p>
                      {session.notes && (
                        <p className="text-sm mt-2">{session.notes}</p>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(session.id)}
                      disabled={deleteMutation.isPending}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          {sessionsData?.pagination && (
            <div className="flex items-center justify-center gap-4">
              <Button
                variant="outline"
                onClick={() => setPage(Math.max(0, page - 1))}
                disabled={page === 0}
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {page + 1}
              </span>
              <Button
                variant="outline"
                onClick={() => setPage(page + 1)}
                disabled={!sessionsData?.pagination?.hasMore}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
