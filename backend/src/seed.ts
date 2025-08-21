import bcrypt from 'bcryptjs';
import { prisma } from './prisma';

async function main() {
  const adminPasswordHash = await bcrypt.hash('Admin@123', 10);

  await prisma.user.upsert({
    where: { username: 'admin' },
    create: {
      tcNo: '00000000000',
      name: 'Admin',
      surname: 'User',
      birthDate: new Date('1990-01-01'),
      email: 'admin@projectzen.local',
      username: 'admin',
      passwordHash: adminPasswordHash,
      role: 'ADMIN',
    },
    update: {},
  });

  const now = new Date();
  const inTwoWeeks = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);

  const sampleProjects = [
    {
      type: 'Educational',
      title: 'Learn AI/ML',
      description: 'Technology skill development initiative in AI/ML.',
      startDate: now,
      endDate: inTwoWeeks,
      quota: 20,
      address: '123 Tech Ave, Innovation City',
      longitude: -122.4194,
      latitude: 37.7749,
    },
    {
      type: 'Skill Development',
      title: 'Cooking Workshop',
      description: 'Hands-on cooking workshop for beginners.',
      startDate: now,
      endDate: inTwoWeeks,
      quota: 12,
      address: '45 Culinary St, Foodtown',
      longitude: -73.935242,
      latitude: 40.73061,
    },
    {
      type: 'Academic',
      title: 'Mathify',
      description: 'Interactive math learning project.',
      startDate: now,
      endDate: inTwoWeeks,
      quota: 30,
      address: '10 Number Ln, Algebra City',
      longitude: -0.1278,
      latitude: 51.5074,
    },
  ];

  for (const p of sampleProjects) {
    const exists = await prisma.project.findFirst({ where: { title: p.title } });
    if (!exists) {
      await prisma.project.create({ data: p as any });
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((e) => {
    // eslint-disable-next-line no-console
    console.error(e);
    process.exit(1);
  });


