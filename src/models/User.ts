import prisma from '../lib/database';

export async function getUserById(id: number) {
  return prisma.user.findUnique({
    where: { id },
  });
}

export async function createUser(name: string, email: string, password: string, skillLevel: number, location: string) {
  return prisma.user.create({
    data: {
      name,
      email,
      password,
      skillLevel,
      location,
    },
  });
}
