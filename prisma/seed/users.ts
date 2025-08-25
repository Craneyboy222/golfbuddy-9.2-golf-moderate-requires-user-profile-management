/* User seed data */

import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function seedUsers() {
  await prisma.user.createMany({
    data: [
      { name: 'Alice', email: 'alice@example.com', password: 'securepass1', skill_level: 5, location: 'New York', profile_visibility: true },
      { name: 'Bob', email: 'bob@example.com', password: 'securepass2', skill_level: 7, location: 'Los Angeles', profile_visibility: true }
    ]
  });
}