import { z } from "zod";

// Auth schemas
export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// Session schemas
export const meditationSessionSchema = z.object({
  startTime: z.coerce.date(),
  endTime: z.coerce.date(),
  duration: z.number().min(1, "Duration must be at least 1 minute"),
  notes: z.string().optional(),
  mood: z.string().optional(),
  type: z.string().optional(),
});

export const updateMeditationSessionSchema = meditationSessionSchema.partial();

// Reminder schemas
export const reminderSchema = z.object({
  time: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format (HH:mm)"),
  enabled: z.boolean().default(true),
  daysOfWeek: z.string().default("0,1,2,3,4,5,6"),
  message: z.string().default("Time to meditate! 🧘"),
});

// Notification schemas
export const notificationSubscriptionSchema = z.object({
  endpoint: z.string().url(),
  p256dh: z.string(),
  auth: z.string(),
});

// Types
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type MeditationSessionInput = z.infer<typeof meditationSessionSchema>;
export type UpdateMeditationSessionInput = z.infer<typeof updateMeditationSessionSchema>;
export type ReminderInput = z.infer<typeof reminderSchema>;
export type NotificationSubscriptionInput = z.infer<typeof notificationSubscriptionSchema>;
