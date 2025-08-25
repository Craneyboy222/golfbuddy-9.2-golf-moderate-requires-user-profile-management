import { exec } from 'child_process';

class BackupService {
  async backup(): Promise<void> {
    const backupCommand = `pg_dump ${process.env.DATABASE_URL} -F c -b -v -f backup.dump`;
    exec(backupCommand, (error, stdout, stderr) => {
      if (error) {
        console.error('Backup error:', error);
        throw new Error('Backup failed');
      }
      console.log('Backup stdout:', stdout);
      console.error('Backup stderr:', stderr);
    });
  }
}

export default new BackupService();