# Testing Guide - Meditation Tracker

## 🚀 Quick Start

The app is running at: **http://localhost:3000**

### Test Credentials
- **Email**: test@example.com
- **Password**: password123

This test account has 5 pre-loaded meditation sessions spanning the last 5 days.

---

## ✅ Phase 4: Statistics & Charts - NEW FEATURES

### Statistics Page
Navigate to **Statistics** in the navigation bar to see:

#### Overview Cards
- **Total Sessions**: All-time count
- **Total Time**: Total meditation minutes (with hour conversion)
- **Average Duration**: Average session length
- **This Week**: Current week's sessions and duration
- Week-over-week comparison percentages

#### Time Range Filters
Click the filter buttons to view:
- Last 7 days
- Last 30 days
- Last 90 days

#### Charts & Visualizations

1. **Daily Sessions Bar Chart**
   - Shows number of sessions per day
   - Hover to see detailed counts and duration
   - Visualizes practice consistency

2. **Duration Trend Line Chart**
   - Average meditation duration over time
   - Helps identify if sessions are getting longer/shorter
   - Shows meditation depth progression

3. **Meditation Times Bar Chart**
   - Groups sessions by time of day:
     - Early Morning (5-8am)
     - Morning (8-12pm)
     - Afternoon (12-5pm)
     - Evening (5-9pm)
     - Night (9pm-5am)
   - Discover your optimal meditation time

4. **Meditation Types Pie Chart**
   - Distribution of meditation styles (guided, breathwork, etc.)
   - Only shows if you've logged types
   - Color-coded for easy reading

5. **Mood Tracking Bar Chart**
   - Shows how you feel during meditation
   - Track emotional patterns
   - Only shows if you've logged moods

6. **Insights Card**
   - AI-like insights about your practice
   - Consistency feedback
   - Session length recommendations
   - Weekly trend analysis

---

## 📊 Test Scenarios for Statistics

### Scenario 1: View Default Statistics
1. Login with test credentials
2. Click "Statistics" in navigation
3. You should see:
   - 5 total sessions
   - 100 total minutes
   - 20 min average duration
   - Charts populated with test data

### Scenario 2: Change Time Range
1. Click "7 days" button
2. Charts update to show only last week
3. Click "90 days" button
4. Charts expand to 3-month view
5. Return to "30 days" (default)

### Scenario 3: Hover Over Charts
1. Hover over bars in Daily Sessions chart
   - Tooltip shows date, session count, and duration
2. Hover over Duration Trend line
   - Shows average duration for that day
3. Hover over Meditation Times bars
   - Shows time period and session count
4. Hover over Type pie chart
   - Shows type name and session count

### Scenario 4: Add New Session and Watch Updates
1. Go back to Dashboard
2. Log a new session (any duration/type)
3. Return to Statistics page
4. All metrics should update:
   - Total sessions increases
   - Total time increases
   - New data point appears on charts
   - "This Week" count increases

---

## 📝 Sessions List Page - NEW

Navigate to **Sessions** in the navigation bar.

### Features
- View all meditation sessions (paginated, 20 per page)
- See full details: date, time, duration, type, mood, notes
- Delete sessions with trash icon
- Pagination controls (Previous/Next)
- Shows total session count

### Test Scenarios

1. **View All Sessions**
   - Click "Sessions" in navigation
   - See list of 5 test sessions
   - Each card shows complete details

2. **Delete a Session**
   - Click trash icon on any session
   - Confirm deletion
   - Session disappears
   - Go to Dashboard - stats update
   - Go to Statistics - charts update

3. **Test Pagination**
   - (Only works with 20+ sessions)
   - Create more sessions to test
   - Click "Next" to see page 2
   - Click "Previous" to go back

---

## ⚙️ Settings Page - NEW

Navigate to **Settings** in the navigation bar.

### Current Features
- View profile information (name, email)
- See upcoming features with "Coming Soon" badges:
  - Timezone preferences
  - Week start day
  - Reminders
  - Data export
  - Account deletion

---

## 🎯 Complete Testing Checklist

### Authentication
- [ ] Can register new account
- [ ] Can login with existing account
- [ ] Can logout
- [ ] Protected routes redirect to login
- [ ] Session persists on refresh

### Dashboard
- [ ] Streak counter shows correct value
- [ ] Total sessions accurate
- [ ] Total time accurate
- [ ] Recent sessions display correctly
- [ ] "Log Session" button works
- [ ] New sessions appear immediately
- [ ] Streak updates after logging session

### Session Management
- [ ] Can create session with all fields
- [ ] Can create session with minimal fields
- [ ] Form validation works
- [ ] Sessions list shows all sessions
- [ ] Can delete sessions
- [ ] Deletion updates all stats

### Statistics
- [ ] All overview cards show correct data
- [ ] Time range filters work (7/30/90 days)
- [ ] Daily sessions chart renders
- [ ] Duration trend chart renders
- [ ] Time of day chart renders
- [ ] Type distribution chart renders
- [ ] Mood distribution chart renders
- [ ] Insights card shows relevant tips
- [ ] Charts respond to hover
- [ ] Data updates after new sessions

### Navigation
- [ ] All nav links work
- [ ] Active link highlighted
- [ ] Mobile responsive (if applicable)
- [ ] Sign out button works

### Responsive Design
- [ ] Desktop view (>1024px) looks good
- [ ] Tablet view (768-1024px) works
- [ ] Mobile view (<768px) works
- [ ] Charts are readable on all sizes

---

## 🐛 Known Limitations

### Not Yet Implemented
- Edit session functionality (can only delete)
- Export data feature
- Timezone settings
- Browser notifications (Phase 5)
- Mobile optimizations for charts

### Minor Issues
- Charts may look sparse with limited data
- Type/mood charts only show if you've logged those fields
- No loading skeletons for charts

---

## 💡 Tips for Testing

1. **Add Varied Data**: Log sessions with different:
   - Times of day
   - Durations
   - Types
   - Moods

2. **Test Edge Cases**:
   - Create session with 1 minute duration
   - Create session with 120+ minutes
   - Delete all sessions
   - Create 25+ sessions to test pagination

3. **Check Calculations**:
   - Verify total time = sum of all durations
   - Verify average = total / count
   - Verify streak logic with consecutive days

4. **Test Responsive**:
   - Resize browser window
   - Check on different devices
   - Verify charts remain readable

---

## 📈 What's Next?

### Phase 5: Reminders & Notifications (Pending)
- Browser notification permissions
- Set reminder times
- Daily reminders to meditate
- Service worker for background notifications

### Phase 6: Polish & Deploy (Pending)
- Loading states and skeletons
- Error boundaries
- Performance optimization
- Production deployment to Vercel
- PostgreSQL setup for production

---

## 🎉 Completed Features Summary

✅ User authentication (register, login, logout)
✅ Session tracking (create, read, delete)
✅ Streak calculation (current & longest)
✅ Dashboard with overview
✅ Full statistics page with 5+ charts
✅ Sessions list with pagination
✅ Settings page structure
✅ Responsive design
✅ Real-time data updates
✅ Form validation
✅ Beautiful UI with shadcn/ui
