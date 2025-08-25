import { seedDatabase } from '../utils/seeding';

export const executeSeeding = async () => {
  try {
    await seedDatabase();
    console.log('Seeding completed successfully.');
  } catch (err) {
    console.error('Error during seeding:', err);
  }
};