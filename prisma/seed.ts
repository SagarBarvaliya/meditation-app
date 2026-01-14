import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create a test user
  const hashedPassword = await bcrypt.hash('password123', 10);

  const user = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com',
      name: 'Test User',
      hashedPassword,
      timezone: 'UTC',
    },
  });

  console.log(`✅ Created user: ${user.email}`);

  // Create sample meditation sessions
  const now = new Date();
  const sessions = [];

  // Today's session
  sessions.push({
    userId: user.id,
    startTime: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 8, 0),
    endTime: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 8, 15),
    duration: 15,
    type: 'guided',
    mood: 'calm',
    notes: 'Great morning meditation session',
  });

  // Yesterday's session
  sessions.push({
    userId: user.id,
    startTime: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 7, 30),
    endTime: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 7, 50),
    duration: 20,
    type: 'breathwork',
    mood: 'focused',
    notes: 'Deep breathing exercises',
  });

  // 2 days ago
  sessions.push({
    userId: user.id,
    startTime: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 2, 19, 0),
    endTime: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 2, 19, 10),
    duration: 10,
    type: 'unguided',
    mood: 'relaxed',
  });

  // 3 days ago
  sessions.push({
    userId: user.id,
    startTime: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 3, 6, 0),
    endTime: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 3, 6, 25),
    duration: 25,
    type: 'body-scan',
    mood: 'peaceful',
    notes: 'Morning body scan meditation',
  });

  // 5 days ago (breaks the streak)
  sessions.push({
    userId: user.id,
    startTime: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 5, 20, 0),
    endTime: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 5, 20, 30),
    duration: 30,
    type: 'loving-kindness',
    mood: 'peaceful',
    notes: 'Evening loving-kindness meditation',
  });

  for (const session of sessions) {
    await prisma.meditationSession.create({
      data: session,
    });
  }

  console.log(`✅ Created ${sessions.length} meditation sessions`);
  console.log('\n📊 Expected streak: 4 days (today, yesterday, 2 days ago, 3 days ago)');
  console.log('📊 Longest streak: 4 days');
  console.log('\n🔐 Test credentials:');
  console.log('   Email: test@example.com');
  console.log('   Password: password123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
