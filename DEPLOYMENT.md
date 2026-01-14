# Deployment Guide - Meditation Tracker

This guide covers deploying your Meditation Tracker app to production using Vercel and Supabase.

## 🚀 Production Deployment

### Prerequisites

- GitHub account
- Vercel account (free tier works)
- Supabase account (free tier works)
- Git installed locally

---

## Step 1: Set Up Database (Supabase)

### 1.1 Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project"
3. Create a new organization (if needed)
4. Click "New Project"
5. Fill in:
   - Name: `meditation-tracker`
   - Database Password: (generate a strong password - save it!)
   - Region: Choose closest to your users
6. Click "Create new project" (takes ~2 minutes)

### 1.2 Get Database URL

1. In your Supabase project dashboard
2. Go to Settings (gear icon) → Database
3. Scroll to "Connection string" → "URI"
4. Copy the connection string
5. Replace `[YOUR-PASSWORD]` with your actual database password
6. This is your `DATABASE_URL`

Example:
```
postgresql://postgres:[YOUR-PASSWORD]@db.xxxxxx.supabase.co:5432/postgres
```

### 1.3 Update Prisma Schema

In `/prisma/schema.prisma`, change datasource from sqlite to postgresql:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

---

## Step 2: Push Code to GitHub

### 2.1 Initialize Git (if not already done)

```bash
cd /mnt/d/Projects/meditation-app
git init
git add .
git commit -m "Initial commit - Meditation Tracker app"
```

### 2.2 Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Click "New repository"
3. Name: `meditation-tracker`
4. Visibility: Public or Private
5. Do NOT initialize with README (you already have one)
6. Click "Create repository"

### 2.3 Push to GitHub

```bash
git remote add origin https://github.com/YOUR-USERNAME/meditation-tracker.git
git branch -M main
git push -u origin main
```

---

## Step 3: Deploy to Vercel

### 3.1 Import Project

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New..." → "Project"
3. Import your `meditation-tracker` repository from GitHub
4. Click "Import"

### 3.2 Configure Environment Variables

In the Vercel project setup, add these environment variables:

#### Required Variables

```bash
# Database (from Supabase)
DATABASE_URL="postgresql://postgres:PASSWORD@db.xxx.supabase.co:5432/postgres"

# NextAuth
NEXTAUTH_SECRET="[generate-random-32-char-string]"
NEXTAUTH_URL="https://your-app.vercel.app"

# Web Push Notifications
NEXT_PUBLIC_VAPID_PUBLIC_KEY="[your-vapid-public-key]"
VAPID_PRIVATE_KEY="[your-vapid-private-key]"
VAPID_SUBJECT="mailto:your-email@example.com"
```

#### Generate NEXTAUTH_SECRET

```bash
openssl rand -base64 32
```

Or use: https://generate-secret.vercel.app/32

#### Generate VAPID Keys

```bash
npx web-push generate-vapid-keys --json
```

Use the output keys in your environment variables.

### 3.3 Deploy

1. Click "Deploy"
2. Wait for build to complete (~2-3 minutes)
3. You'll get a URL like: `https://meditation-tracker-xxx.vercel.app`

---

## Step 4: Run Database Migration

After first deployment, you need to run Prisma migrations:

### Option A: Using Vercel CLI (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Link to your project
vercel link

# Pull environment variables
vercel env pull .env.production

# Run migration
DATABASE_URL="your-production-db-url" npx prisma migrate deploy
```

### Option B: Using Prisma Studio

```bash
# Set production database URL temporarily
DATABASE_URL="your-production-db-url" npx prisma db push
```

### Option C: Add to package.json (for automatic migrations)

Add this script:

```json
{
  "scripts": {
    "vercel-build": "prisma generate && prisma migrate deploy && next build"
  }
}
```

---

## Step 5: Verify Deployment

### 5.1 Test the App

1. Visit your Vercel URL
2. Register a new account
3. Login
4. Log a meditation session
5. Check streak counter
6. View statistics
7. Enable notifications
8. Create a reminder

### 5.2 Check for Errors

1. Open browser DevTools (F12)
2. Check Console for errors
3. Check Network tab for failed requests
4. Check Vercel Dashboard → Logs for server errors

---

## Step 6: Configure Custom Domain (Optional)

### 6.1 Add Domain in Vercel

1. Go to your Vercel project
2. Settings → Domains
3. Add your domain (e.g., `meditation.yourdomain.com`)
4. Follow DNS configuration instructions

### 6.2 Update Environment Variables

Update `NEXTAUTH_URL` to your custom domain:

```bash
NEXTAUTH_URL="https://meditation.yourdomain.com"
```

Redeploy after changing environment variables.

---

## 🔐 Security Checklist

### Before Going Live

- [ ] Changed `NEXTAUTH_SECRET` to a strong random value
- [ ] Updated `NEXTAUTH_URL` to production URL
- [ ] Database password is strong and secure
- [ ] Environment variables are set in Vercel (not in code)
- [ ] `.env` is in `.gitignore` (don't commit secrets!)
- [ ] VAPID keys are production-specific
- [ ] Tested authentication flow
- [ ] Tested all major features
- [ ] Checked for console errors
- [ ] Reviewed Vercel logs for issues

---

## 📊 Monitoring & Analytics

### Vercel Analytics (Recommended)

1. Go to your Vercel project
2. Click "Analytics" tab
3. Enable Web Analytics (free)
4. Tracks page views, performance, and more

### Error Tracking (Optional)

Consider integrating:
- **Sentry**: Error tracking and performance monitoring
- **LogRocket**: Session replay for debugging
- **PostHog**: Product analytics

---

## 🔄 Continuous Deployment

Vercel automatically deploys when you push to GitHub:

1. Make changes locally
2. Commit: `git commit -am "Update feature"`
3. Push: `git push origin main`
4. Vercel builds and deploys automatically
5. Check deployment status in Vercel dashboard

### Preview Deployments

- Every pull request gets a preview URL
- Test changes before merging to main
- Separate environment variables for preview

---

## 🐛 Troubleshooting

### Build Fails

**Error**: `Prisma Client not found`
```bash
# Solution: Add to package.json
"scripts": {
  "postinstall": "prisma generate"
}
```

**Error**: Database connection timeout
```bash
# Solution: Check DATABASE_URL is correct
# Ensure Supabase project is active
# Check if IP allowlist is configured (should be disabled for Vercel)
```

### Runtime Errors

**Error**: 401 Unauthorized on /api/* routes
```bash
# Solution: Check NEXTAUTH_SECRET is set
# Verify NEXTAUTH_URL matches your domain
# Clear cookies and re-login
```

**Error**: Notifications not working
```bash
# Solution: VAPID keys must match in both browser and server
# Service worker must be registered (check DevTools → Application)
# HTTPS is required (HTTP only works on localhost)
```

### Database Issues

**Error**: Prisma schema out of sync
```bash
# Solution: Run migration
npx prisma migrate deploy
```

**Error**: Connection pool exhausted
```bash
# Solution: Add connection pooling to DATABASE_URL
# Supabase provides connection pooling URL in Settings
```

---

## 🎯 Production Checklist

### Before Launch

- [ ] Database migrated successfully
- [ ] All environment variables configured
- [ ] HTTPS enabled (automatic with Vercel)
- [ ] Custom domain configured (optional)
- [ ] Analytics enabled
- [ ] Error tracking set up (optional)
- [ ] Tested on multiple devices
- [ ] Tested on different browsers
- [ ] Load tested with multiple users
- [ ] Backup strategy in place

### Post-Launch

- [ ] Monitor error logs daily
- [ ] Check analytics for usage patterns
- [ ] Set up uptime monitoring (e.g., UptimeRobot)
- [ ] Create backup of database
- [ ] Document any issues found
- [ ] Plan for feature iterations

---

## 🔮 Future Enhancements

### Automatic Reminder Notifications

Currently, reminders are stored but don't automatically fire. To implement:

**Option 1: Vercel Cron Jobs**

1. Create `/app/api/cron/send-reminders/route.ts`
2. Add cron configuration in `vercel.json`:

```json
{
  "crons": [{
    "path": "/api/cron/send-reminders",
    "schedule": "0 * * * *"
  }]
}
```

3. Implement logic to check reminders and send notifications

**Option 2: External Cron Service**

- Use services like Easycron, Cron-job.org
- Call your API endpoint hourly
- Secure with API key

### Database Backups

**Supabase Auto-Backups** (Paid tiers):
- Daily automated backups
- Point-in-time recovery

**Manual Backups**:
```bash
pg_dump DATABASE_URL > backup.sql
```

---

## 📱 Progressive Web App (PWA)

Your app is already PWA-ready! Users can "Install" it:

### Desktop (Chrome/Edge)
1. Visit your app
2. Look for install icon in address bar
3. Click "Install"
4. App opens in standalone window

### Mobile (Android)
1. Visit your app
2. Menu → "Install App" or "Add to Home Screen"
3. Icon appears on home screen
4. Opens like native app

### Mobile (iOS)
1. Visit in Safari
2. Share button → "Add to Home Screen"
3. Name the app
4. Icon appears on home screen

---

## 💰 Cost Estimate

### Free Tier (Sufficient for Personal Use)

- **Vercel**: Free (100GB bandwidth, unlimited sites)
- **Supabase**: Free (500MB database, 50,000 monthly active users)
- **Total**: $0/month

### Hobby Tier (~1000 users)

- **Vercel**: Free (sufficient)
- **Supabase**: $25/month (8GB database, 100K MAU, daily backups)
- **Total**: ~$25/month

### Production Tier (~10,000 users)

- **Vercel Pro**: $20/month (better performance, analytics)
- **Supabase Pro**: $25/month
- **Total**: ~$45/month

---

## 📞 Support Resources

- **Vercel Docs**: https://vercel.com/docs
- **Supabase Docs**: https://supabase.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Prisma Docs**: https://www.prisma.io/docs

---

## ✅ Deployment Complete!

Your Meditation Tracker app is now live and accessible worldwide! 🎉

Remember to:
- Monitor logs regularly
- Keep dependencies updated
- Backup your database
- Listen to user feedback
- Iterate and improve

Happy meditating! 🧘‍♀️
