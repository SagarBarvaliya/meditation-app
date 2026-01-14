# Browser Notifications Guide - Phase 5

## 🔔 What's Been Built

Phase 5 adds complete browser notification support for meditation reminders:

### Features
1. **Push Notification Subscription** - Subscribe/unsubscribe to browser notifications
2. **Reminder Management** - Create, view, and delete meditation reminders
3. **Service Worker** - Background notification handling
4. **Test Notifications** - Send test notifications to verify setup
5. **Permission Management** - Request and handle notification permissions

---

## 🚀 How to Test Notifications

### Step 1: Navigate to Settings
1. Login at http://localhost:3000/login (test@example.com / password123)
2. Click "Settings" in the navigation bar

### Step 2: Enable Browser Notifications

You'll see a "Browser Notifications" card with three possible states:

#### State 1: Not Enabled (Default)
- Shows "Not enabled" status
- Button: "Enable Notifications"
- Action: Click to request permission

#### State 2: Permission Granted, Not Subscribed
- Shows "Permission granted" status
- Button: "Subscribe"
- Action: Click to subscribe to push notifications

#### State 3: Subscribed and Active ✅
- Shows "Subscribed and active" status
- Button: "Unsubscribe"
- Additional button: "Send Test Notification"

### Step 3: Grant Permission

When you click "Enable Notifications":
1. Browser will show a permission dialog
2. Click "Allow" to grant permission
3. Status updates to "Subscribed and active"
4. Service worker registers in the background

**Important Browser Notes:**
- **Chrome/Edge**: Works perfectly for testing
- **Firefox**: Works perfectly for testing
- **Safari**: Limited support (macOS Ventura+ only)
- **Brave**: May block by default, check Brave Shields

### Step 4: Send Test Notification

Once subscribed:
1. Click "Send Test Notification" button
2. You should see a notification appear:
   - Title: "Test Notification"
   - Body: "This is a test notification from Meditation Tracker"
   - Icon: Placeholder icon
3. Click the notification to open the app

**Troubleshooting Test Notifications:**
- Check browser console for errors
- Ensure you're not in "Do Not Disturb" mode
- Check browser notification settings
- Look in system notifications (Windows/Mac notification center)

---

## 📅 Creating Meditation Reminders

### Step 1: Enable Notifications First
You must be subscribed to notifications before creating reminders.

### Step 2: Create a Reminder

In the "Meditation Reminders" card:
1. Click "Add Reminder" button
2. Fill in the form:
   - **Time**: Choose when you want to be reminded (e.g., 08:00)
   - **Days**: Select which days (default: all days)
   - **Message**: Custom message (optional, default: "Time to meditate! 🧘")
3. Click "Create Reminder"

### Step 3: View Your Reminders

Created reminders appear as cards showing:
- ⏰ Time (e.g., "08:00")
- 📅 Days (e.g., "Sun, Mon, Tue, Wed, Thu, Fri, Sat")
- 💬 Message
- ✅ Status badge ("Enabled")
- 🗑️ Delete button

### Step 4: Delete Reminders

Click the trash icon on any reminder to delete it.

---

## 🧪 Complete Testing Workflow

### Test Scenario 1: First-Time Setup
```
1. Go to Settings
2. Status shows "Not enabled"
3. Click "Enable Notifications"
4. Browser asks for permission → Click "Allow"
5. Status changes to "Subscribed and active" ✅
6. "Send Test Notification" button appears
7. Click it → Notification appears!
```

### Test Scenario 2: Create Daily Reminder
```
1. In "Meditation Reminders" section
2. Click "Add Reminder"
3. Set time: 09:00
4. Leave all days selected
5. Message: "Morning meditation time! 🌅"
6. Click "Create Reminder"
7. Reminder card appears showing all details
```

### Test Scenario 3: Create Selective Days Reminder
```
1. Click "Add Reminder"
2. Set time: 18:00
3. Click to select only Mon, Wed, Fri
4. Message: "Evening wind-down session 🌙"
5. Create reminder
6. See "Mon, Wed, Fri" in the reminder card
```

### Test Scenario 4: Multiple Reminders
```
1. Create morning reminder (08:00, all days)
2. Create evening reminder (20:00, weekdays only)
3. Both reminders appear in the list
4. Each has independent delete button
```

### Test Scenario 5: Unsubscribe
```
1. Click "Unsubscribe" button
2. Confirm in alert
3. Status changes to "Permission granted"
4. "Subscribe" button reappears
5. Reminders section shows "Enable notifications above to create reminders"
6. Existing reminders remain but won't send notifications
```

### Test Scenario 6: Re-subscribe
```
1. After unsubscribing, click "Subscribe"
2. No permission dialog (already granted)
3. Immediately subscribed again
4. Can create new reminders
5. Existing reminders become active again
```

---

## 🔧 Technical Implementation

### Service Worker (`/public/sw.js`)
- Handles push events from the server
- Shows notifications with custom content
- Handles notification clicks
- Opens app when notification is clicked

### VAPID Keys
Generated web push VAPID keys stored in `.env`:
- `NEXT_PUBLIC_VAPID_PUBLIC_KEY` - Public key (sent to browser)
- `VAPID_PRIVATE_KEY` - Private key (server-side only)
- `VAPID_SUBJECT` - Contact email

### API Endpoints

#### Reminders
- `GET /api/reminders` - Get user's reminders
- `POST /api/reminders` - Create new reminder
- `PATCH /api/reminders/[id]` - Update reminder
- `DELETE /api/reminders/[id]` - Delete reminder

#### Notifications
- `POST /api/notifications/subscribe` - Subscribe to push
- `DELETE /api/notifications/subscribe` - Unsubscribe
- `POST /api/notifications/send` - Send test notification

### Custom Hook
`useNotifications()` hook provides:
- `isSupported` - Check if browser supports notifications
- `permission` - Current permission state
- `isSubscribed` - Subscription status
- `subscribe()` - Subscribe to notifications
- `unsubscribe()` - Unsubscribe
- `sendTestNotification()` - Send test

### Database Schema
```prisma
model Reminder {
  id          String
  userId      String
  time        String   // HH:mm format
  enabled     Boolean
  daysOfWeek  String   // "0,1,2,3,4,5,6"
  message     String
}

model NotificationSubscription {
  id       String
  userId   String
  endpoint String @unique
  p256dh   String
  auth     String
}
```

---

## 📱 Browser Compatibility

### ✅ Fully Supported
- Chrome 50+ (Desktop & Android)
- Edge 17+
- Firefox 44+
- Opera 37+

### ⚠️ Limited Support
- Safari 16+ (macOS Ventura+ only, iOS not supported)

### ❌ Not Supported
- Safari on iOS (Apple doesn't support Web Push API on iOS)
- Internet Explorer

---

## 🐛 Troubleshooting

### "Push notifications are not supported in your browser"
- Update to a modern browser (Chrome, Firefox, Edge)
- Check if you're using iOS Safari (not supported)

### "Notifications are blocked"
- Browser permission was denied
- Go to browser settings → Site permissions → Notifications
- Allow notifications for localhost:3000
- Refresh the page

### Test notification doesn't appear
- Check Do Not Disturb mode (Windows/Mac)
- Open browser dev console for errors
- Check notification center (might be silently delivered)
- Verify service worker is registered (Dev Tools → Application → Service Workers)

### Notifications work but reminders don't fire
- Reminder scheduling requires a cron job (not implemented in dev)
- Test notifications work immediately
- Production would need: Vercel Cron, AWS Lambda, or similar

---

## 🚀 What's Next (Production)

For production deployment, you'd need:

1. **Cron Job** - Run hourly to check reminders and send notifications
2. **HTTPS** - Service workers require HTTPS (except localhost)
3. **Real Icons** - Replace placeholder icons with actual app icons
4. **Rate Limiting** - Prevent notification spam
5. **Timezone Support** - Send reminders in user's local time
6. **Retry Logic** - Handle failed notification deliveries
7. **Analytics** - Track notification engagement

### Example Cron Implementation (Vercel)

```typescript
// app/api/cron/send-reminders/route.ts
export async function GET() {
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const currentDay = now.getDay();

  // Find reminders that should fire now
  const reminders = await prisma.reminder.findMany({
    where: {
      enabled: true,
      time: `${currentHour.toString().padStart(2, '0')}:${currentMinute.toString().padStart(2, '0')}`,
      // Check if today is in daysOfWeek
    },
    include: {
      user: {
        include: {
          notificationSubs: true
        }
      }
    }
  });

  // Send notifications to each user
  for (const reminder of reminders) {
    for (const sub of reminder.user.notificationSubs) {
      await sendPushNotification(sub, reminder.message);
    }
  }

  return Response.json({ sent: reminders.length });
}
```

---

## ✅ Phase 5 Complete!

You've successfully implemented:
- ✅ Browser notification permissions
- ✅ Push notification subscriptions
- ✅ Service worker for background notifications
- ✅ Reminder CRUD operations
- ✅ Test notification functionality
- ✅ Full notification UI in settings

**Next**: Phase 6 will polish the app and prepare for deployment!
