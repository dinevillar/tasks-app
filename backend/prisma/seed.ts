import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import bcrypt from 'bcryptjs';

const adapter = new PrismaBetterSqlite3({ url: 'file:./dev.db' });
const prisma = new PrismaClient({ adapter });

async function main() {
  const hashedPassword = await bcrypt.hash('password123', 10);
  
  const user = await prisma.user.upsert({
    where: { email: 'admin@taskify.app' },
    update: {},
    create: {
      email: 'admin@taskify.app',
      password: hashedPassword,
      name: 'Admin User',
    },
  });

  console.log({ user });

  const project = await prisma.project.create({
    data: {
      name: 'Taskify Launch',
      description: 'Initial implementation of the Taskify project management system.',
      status: 'ACTIVE',
      tasks: {
        create: [
          { title: 'Setup Backend API', status: 'DONE' },
          { title: 'Design Frontend UI', status: 'IN_PROGRESS' },
          { title: 'Implement Kanban Board', status: 'TODO' },
        ]
      }
    }
  });

  console.log({ project });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
