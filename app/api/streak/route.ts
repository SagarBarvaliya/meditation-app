import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { calculateStreak } from "@/lib/streak-calculator";

// GET /api/streak - Get user's current and longest streak
export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Fetch user to get timezone
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { timezone: true },
    });

    // Fetch all user's meditation sessions
    const sessions = await prisma.meditationSession.findMany({
      where: {
        userId: session.user.id,
      },
      select: {
        startTime: true,
      },
      orderBy: {
        startTime: "desc",
      },
    });

    const streakData = calculateStreak(sessions, user?.timezone || "UTC");

    return NextResponse.json(streakData);
  } catch (error) {
    console.error("Error calculating streak:", error);
    return NextResponse.json(
      { error: "Failed to calculate streak" },
      { status: 500 }
    );
  }
}
