import { calculateStreak } from './lib/streak-calculator';

// Test the streak calculation logic
console.log('🧪 Testing Streak Calculation\n');

// Test Case 1: Consecutive days including today
const today = new Date();
const yesterday = new Date(today);
yesterday.setDate(yesterday.getDate() - 1);
const twoDaysAgo = new Date(today);
twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
const threeDaysAgo = new Date(today);
threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);

const sessions1 = [
  { startTime: today },
  { startTime: yesterday },
  { startTime: twoDaysAgo },
  { startTime: threeDaysAgo },
];

console.log('Test Case 1: 4 consecutive days including today');
console.log('Sessions:', sessions1.map(s => s.startTime.toISOString().split('T')[0]));
const result1 = calculateStreak(sessions1);
console.log('Result:', result1);
console.log('✅ Expected: currentStreak=4, longestStreak=4, todayCompleted=true\n');

// Test Case 2: No session today, but yesterday
const sessions2 = [
  { startTime: yesterday },
  { startTime: twoDaysAgo },
  { startTime: threeDaysAgo },
];

console.log('Test Case 2: 3 consecutive days, but not today');
console.log('Sessions:', sessions2.map(s => s.startTime.toISOString().split('T')[0]));
const result2 = calculateStreak(sessions2);
console.log('Result:', result2);
console.log('✅ Expected: currentStreak=3, longestStreak=3, todayCompleted=false\n');

// Test Case 3: Empty sessions
console.log('Test Case 3: No sessions');
const result3 = calculateStreak([]);
console.log('Result:', result3);
console.log('✅ Expected: currentStreak=0, longestStreak=0, todayCompleted=false\n');

// Test Case 4: Only today
console.log('Test Case 4: Only today');
const sessions4 = [{ startTime: today }];
const result4 = calculateStreak(sessions4);
console.log('Result:', result4);
console.log('✅ Expected: currentStreak=1, longestStreak=1, todayCompleted=true\n');

// Test Case 5: Gap in sessions
const fiveDaysAgo = new Date(today);
fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);
const sixDaysAgo = new Date(today);
sixDaysAgo.setDate(sixDaysAgo.getDate() - 6);

const sessions5 = [
  { startTime: today },
  { startTime: yesterday },
  // Gap here
  { startTime: fiveDaysAgo },
  { startTime: sixDaysAgo },
];

console.log('Test Case 5: Gap in sessions');
console.log('Sessions:', sessions5.map(s => s.startTime.toISOString().split('T')[0]));
const result5 = calculateStreak(sessions5);
console.log('Result:', result5);
console.log('✅ Expected: currentStreak=2, longestStreak=2, todayCompleted=true\n');

console.log('✅ All tests completed!');
