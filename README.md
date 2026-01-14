# 🧘 Meditation Tracker

A modern, full-featured web application for tracking meditation practice, building consistent habits, and visualizing your mindfulness journey.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Prisma](https://img.shields.io/badge/Prisma-6.0-2D3748)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### Core Features
- 📊 **Session Tracking**: Log meditation sessions with duration, type, mood, and notes
- 🔥 **Streak Counter**: Track consecutive days of practice with intelligent timezone handling
- 📈 **Statistics & Charts**: 5+ interactive visualizations showing your meditation patterns
- 🔔 **Browser Notifications**: Daily reminders with full push notification support
- 🔐 **Secure Authentication**: Email/password authentication with NextAuth.js

### Detailed Capabilities
- **Smart Streak Tracking**: Automatically calculates current and longest streaks
- **Rich Session Data**: Track meditation type (guided, breathwork, etc.), mood, and personal notes
- **Interactive Analytics**:
  - Daily sessions bar chart
  - Duration trend line chart
  - Time-of-day distribution
  - Meditation type breakdown
  - Mood tracking
- **Customizable Reminders**: Set specific times and days for meditation reminders
- **Progressive Web App**: Install on any device for native-like experience
- **Fully Responsive**: Beautiful UI on desktop, tablet, and mobile

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database (or use SQLite for development)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/meditation-app.git
cd meditation-app

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Run database migrations
npx prisma migrate dev

# Seed database with test data (optional)
npm run seed

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

**Test Account**: test@example.com / password123

## 🎯 Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router, React Server Components)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **State Management**: TanStack Query (React Query)
- **Charts**: Recharts
- **Notifications**: Sonner (toast notifications)

### Backend
- **API**: Next.js API Routes
- **Database**: PostgreSQL / SQLite
- **ORM**: Prisma
- **Authentication**: NextAuth.js v5
- **Validation**: Zod
- **Push Notifications**: Web Push API + Service Workers

### Infrastructure
- **Hosting**: Vercel (recommended)
- **Database Hosting**: Supabase (recommended)
- **Deployment**: GitHub integration with auto-deploy

## 📁 Project Structure

```
meditation-app/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth pages (login, register)
│   ├── (dashboard)/              # Protected dashboard routes
│   │   ├── page.tsx              # Main dashboard
│   │   ├── sessions/page.tsx    # Sessions list
│   │   ├── statistics/page.tsx  # Charts & analytics
│   │   └── settings/page.tsx    # User settings
│   ├── api/                      # API endpoints
│   │   ├── auth/                # NextAuth endpoints
│   │   ├── sessions/            # Session CRUD
│   │   ├── statistics/          # Analytics data
│   │   ├── streak/              # Streak calculation
│   │   ├── reminders/           # Reminder management
│   │   └── notifications/       # Push notifications
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Landing page
├── components/
│   ├── ui/                      # shadcn/ui components
│   ├── charts/                  # Recharts visualizations
│   ├── forms/                   # Session & reminder forms
│   ├── dashboard/               # Dashboard components
│   └── navigation/              # Nav components
├── lib/
│   ├── db.ts                    # Prisma client
│   ├── auth.ts                  # NextAuth config
│   ├── validations.ts           # Zod schemas
│   ├── streak-calculator.ts    # Streak logic
│   └── date-utils.ts            # Date utilities
├── hooks/
│   ├── use-notifications.ts    # Notification hook
│   └── use-sessions.ts          # Session queries
├── prisma/
│   ├── schema.prisma            # Database schema
│   └── migrations/              # Migration files
└── public/
    ├── sw.js                    # Service worker
    └── manifest.json            # PWA manifest
```

## 🗄️ Database Schema

```prisma
model User {
  id                String
  email             String @unique
  name              String?
  hashedPassword    String?
  timezone          String @default("UTC")

  sessions          MeditationSession[]
  reminders         Reminder[]
  notificationSubs  NotificationSubscription[]
}

model MeditationSession {
  id          String
  userId      String
  startTime   DateTime
  endTime     DateTime
  duration    Int        # minutes
  notes       String?
  mood        String?    # calm, focused, relaxed, etc.
  type        String?    # guided, breathwork, etc.
}

model Reminder {
  id          String
  userId      String
  time        String     # HH:mm format
  enabled     Boolean
  daysOfWeek  String     # "0,1,2,3,4,5,6"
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

## 📊 Available Scripts

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint

# Database
npx prisma studio    # Open database GUI
npx prisma migrate dev    # Run migrations
npx prisma generate  # Generate Prisma client
npm run seed         # Seed test data

# Testing
npx tsx test-streak.ts    # Test streak calculation
```

## 🚢 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for comprehensive deployment guide.

### Quick Deploy to Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy!

### Required Environment Variables

```bash
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="https://your-domain.com"
NEXT_PUBLIC_VAPID_PUBLIC_KEY="your-vapid-public-key"
VAPID_PRIVATE_KEY="your-vapid-private-key"
VAPID_SUBJECT="mailto:your-email@example.com"
```

## 📖 Documentation

- [TESTING.md](./TESTING.md) - Testing guide with scenarios
- [NOTIFICATIONS.md](./NOTIFICATIONS.md) - Browser notifications setup
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Production deployment guide

## 🎨 Screenshots

### Dashboard
- Current streak with fire emoji
- Total sessions and meditation time
- Recent sessions with type and mood badges

### Statistics
- Interactive charts showing meditation patterns
- Week-over-week comparisons
- Time-of-day analysis
- Type and mood distributions

### Settings
- Browser notification management
- Reminder scheduling
- Profile settings

## ✅ Feature Status

### Completed (v1.0)
- ✅ User authentication (register, login, logout)
- ✅ Session tracking (CRUD operations)
- ✅ Streak calculation (current & longest)
- ✅ Dashboard with overview
- ✅ Statistics page with 5+ charts
- ✅ Sessions list with pagination
- ✅ Browser push notifications
- ✅ Reminder management
- ✅ Settings page
- ✅ Toast notifications
- ✅ Loading states
- ✅ Error handling
- ✅ PWA support
- ✅ Mobile responsive
- ✅ Dark mode support

### Future Enhancements
- ⏳ Live meditation timer with audio
- ⏳ Meditation programs (30-day challenge, etc.)
- ⏳ Social features (share progress, compete with friends)
- ⏳ Export data (JSON/CSV)
- ⏳ Native mobile apps (React Native)
- ⏳ Integrations (Apple Health, Google Fit)
- ⏳ AI-powered insights
- ⏳ Guided meditation library
- ⏳ Multiple user profiles

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Charts powered by [Recharts](https://recharts.org/)
- Icons from [Lucide](https://lucide.dev/)

## 📞 Support

- 📧 Email: support@meditationtracker.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/meditation-app/issues)
- 📖 Docs: [Documentation](./docs)

## 🌟 Star History

If you find this project helpful, please consider giving it a star on GitHub!

---

Built with ❤️ and mindfulness 🧘‍♀️
