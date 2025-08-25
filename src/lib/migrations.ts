import MigrationService from '../services/MigrationService';

export const runMigrations = async (): Promise<void> => {
  try {
    await MigrationService.migrate();
    console.log('Migrations completed successfully');
  } catch (error) {
    console.error('Migration process failed:', error);
  }
};