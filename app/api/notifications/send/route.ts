import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import webpush from "web-push";

// Configure web-push with VAPID keys
const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
const vapidPrivateKey = process.env.VAPID_PRIVATE_KEY;
const vapidSubject = process.env.VAPID_SUBJECT || "mailto:meditation-tracker@example.com";

if (vapidPublicKey && vapidPrivateKey) {
  webpush.setVapidDetails(vapidSubject, vapidPublicKey, vapidPrivateKey);
}

// POST /api/notifications/send - Send a test notification (for testing purposes)
export async function POST(req: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!vapidPublicKey || !vapidPrivateKey) {
      return NextResponse.json(
        { error: "Push notifications not configured" },
        { status: 500 }
      );
    }

    const { message, title } = await req.json();

    // Get all subscriptions for this user
    const subscriptions = await prisma.notificationSubscription.findMany({
      where: {
        userId: session.user.id,
      },
    });

    if (subscriptions.length === 0) {
      return NextResponse.json(
        { error: "No subscriptions found" },
        { status: 404 }
      );
    }

    const payload = JSON.stringify({
      title: title || "Meditation Reminder",
      body: message || "Time to meditate! 🧘",
      icon: "/icon-192x192.png",
      badge: "/badge-72x72.png",
      data: {
        url: "/dashboard",
      },
    });

    // Send notification to all subscriptions
    const sendPromises = subscriptions.map(async (subscription) => {
      try {
        await webpush.sendNotification(
          {
            endpoint: subscription.endpoint,
            keys: {
              p256dh: subscription.p256dh,
              auth: subscription.auth,
            },
          },
          payload
        );
        return { success: true, endpoint: subscription.endpoint };
      } catch (error: any) {
        console.error("Error sending to subscription:", error);

        // If subscription is invalid, delete it
        if (error.statusCode === 410 || error.statusCode === 404) {
          await prisma.notificationSubscription.delete({
            where: { id: subscription.id },
          });
        }

        return { success: false, endpoint: subscription.endpoint, error: error.message };
      }
    });

    const results = await Promise.all(sendPromises);
    const successCount = results.filter((r) => r.success).length;

    return NextResponse.json({
      message: `Sent ${successCount} of ${results.length} notifications`,
      results,
    });
  } catch (error) {
    console.error("Error sending notifications:", error);
    return NextResponse.json(
      { error: "Failed to send notifications" },
      { status: 500 }
    );
  }
}
