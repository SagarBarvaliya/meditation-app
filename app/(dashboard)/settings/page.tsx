"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ReminderForm } from "@/components/forms/reminder-form";
import { useNotifications } from "@/hooks/use-notifications";
import { Bell, BellOff, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface Reminder {
  id: string;
  time: string;
  enabled: boolean;
  daysOfWeek: string;
  message: string;
}

export default function SettingsPage() {
  const { data: session } = useSession();
  const queryClient = useQueryClient();
  const [showReminderForm, setShowReminderForm] = useState(false);
  const {
    isSupported,
    permission,
    isSubscribed,
    subscribe,
    unsubscribe,
    sendTestNotification,
  } = useNotifications();

  const { data: reminders, isLoading: loadingReminders } = useQuery<Reminder[]>({
    queryKey: ["reminders"],
    queryFn: async () => {
      const response = await fetch("/api/reminders");
      if (!response.ok) throw new Error("Failed to fetch reminders");
      return response.json();
    },
  });

  const deleteReminderMutation = useMutation({
    mutationFn: async (reminderId: string) => {
      const response = await fetch(`/api/reminders/${reminderId}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete reminder");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reminders"] });
    },
  });

  const handleSubscribe = async () => {
    try {
      await subscribe();
      toast.success("Notifications enabled!", {
        description: "You'll now receive meditation reminders.",
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to enable notifications", {
        description: "Please check your browser permissions and try again.",
      });
    }
  };

  const handleUnsubscribe = async () => {
    try {
      await unsubscribe();
      toast.success("Notifications disabled", {
        description: "You won't receive reminders anymore.",
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to unsubscribe", {
        description: "Please try again.",
      });
    }
  };

  const handleTestNotification = async () => {
    try {
      await sendTestNotification();
      toast.success("Test notification sent!", {
        description: "Check your notification center.",
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to send notification", {
        description: "Make sure notifications are enabled.",
      });
    }
  };

  const handleDeleteReminder = async (reminderId: string) => {
    toast.promise(
      deleteReminderMutation.mutateAsync(reminderId),
      {
        loading: "Deleting reminder...",
        success: "Reminder deleted successfully",
        error: "Failed to delete reminder",
      }
    );
  };

  const getDayLabels = (daysOfWeek: string) => {
    const dayMap: { [key: string]: string } = {
      "0": "Sun",
      "1": "Mon",
      "2": "Tue",
      "3": "Wed",
      "4": "Thu",
      "5": "Fri",
      "6": "Sat",
    };
    return daysOfWeek.split(",").map((d) => dayMap[d]).join(", ");
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Settings</h1>

      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Your account information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">Name</label>
            <p className="text-sm text-muted-foreground mt-1">
              {session?.user?.name || "Not set"}
            </p>
          </div>
          <div>
            <label className="text-sm font-medium">Email</label>
            <p className="text-sm text-muted-foreground mt-1">
              {session?.user?.email}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Browser Notifications</CardTitle>
          <CardDescription>
            Enable push notifications to receive meditation reminders
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!isSupported ? (
            <div className="text-sm text-muted-foreground">
              Push notifications are not supported in your browser.
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Notification Status</p>
                  <p className="text-sm text-muted-foreground">
                    {permission === "granted"
                      ? isSubscribed
                        ? "Subscribed and active"
                        : "Permission granted"
                      : permission === "denied"
                      ? "Permission denied"
                      : "Not enabled"}
                  </p>
                </div>
                {permission === "granted" ? (
                  isSubscribed ? (
                    <Button variant="outline" size="sm" onClick={handleUnsubscribe}>
                      <BellOff className="h-4 w-4 mr-2" />
                      Unsubscribe
                    </Button>
                  ) : (
                    <Button size="sm" onClick={handleSubscribe}>
                      <Bell className="h-4 w-4 mr-2" />
                      Subscribe
                    </Button>
                  )
                ) : (
                  <Button size="sm" onClick={handleSubscribe}>
                    <Bell className="h-4 w-4 mr-2" />
                    Enable Notifications
                  </Button>
                )}
              </div>

              {isSubscribed && (
                <Button variant="secondary" size="sm" onClick={handleTestNotification}>
                  Send Test Notification
                </Button>
              )}

              {permission === "denied" && (
                <div className="text-sm text-amber-600 dark:text-amber-500">
                  Notifications are blocked. Please enable them in your browser settings.
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Meditation Reminders</CardTitle>
              <CardDescription>
                Schedule daily reminders to maintain your practice
              </CardDescription>
            </div>
            <Button
              size="sm"
              onClick={() => setShowReminderForm(!showReminderForm)}
              disabled={!isSubscribed}
            >
              {showReminderForm ? "Cancel" : "Add Reminder"}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {!isSubscribed && (
            <div className="text-sm text-muted-foreground">
              Enable notifications above to create reminders.
            </div>
          )}

          {showReminderForm && isSubscribed && (
            <ReminderForm
              onSuccess={() => {
                queryClient.invalidateQueries({ queryKey: ["reminders"] });
                setShowReminderForm(false);
              }}
            />
          )}

          {loadingReminders ? (
            <div className="text-sm text-muted-foreground">Loading reminders...</div>
          ) : reminders && reminders.length > 0 ? (
            <div className="space-y-3">
              {reminders.map((reminder) => (
                <div
                  key={reminder.id}
                  className="flex items-start justify-between p-4 border rounded-lg"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-lg">{reminder.time}</span>
                      <Badge variant={reminder.enabled ? "default" : "secondary"}>
                        {reminder.enabled ? "Enabled" : "Disabled"}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {getDayLabels(reminder.daysOfWeek)}
                    </p>
                    <p className="text-sm">{reminder.message}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteReminder(reminder.id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))}
            </div>
          ) : isSubscribed ? (
            <div className="text-sm text-muted-foreground">
              No reminders yet. Click "Add Reminder" to create one.
            </div>
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
          <CardDescription>Customize your meditation tracker</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">Timezone</label>
            <p className="text-sm text-muted-foreground mt-1">
              UTC (Default)
            </p>
            <Badge variant="secondary" className="mt-2">Coming Soon</Badge>
          </div>
          <div>
            <label className="text-sm font-medium">Week Start Day</label>
            <p className="text-sm text-muted-foreground mt-1">
              Sunday (Default)
            </p>
            <Badge variant="secondary" className="mt-2">Coming Soon</Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Data & Privacy</CardTitle>
          <CardDescription>Manage your data</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">Export Data</label>
            <p className="text-sm text-muted-foreground mt-1">
              Download all your meditation data as JSON or CSV
            </p>
            <Badge variant="secondary" className="mt-2">Coming Soon</Badge>
          </div>
          <div>
            <label className="text-sm font-medium text-destructive">Delete Account</label>
            <p className="text-sm text-muted-foreground mt-1">
              Permanently delete your account and all associated data
            </p>
            <Badge variant="secondary" className="mt-2">Coming Soon</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
