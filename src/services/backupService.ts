import { schedule } from 'node-cron';
import { exec } from 'child_process';

export const backupService = {
  scheduleBackup: () => {
    schedule('0 2 * * *', () => {  // Daily at 2 AM
      exec('pg_dump mydatabase > backup.sql', (error, stdout, stderr) => {
        if (error) {
          console.error(`Backup error: ${error.message}`);
          return;
        }
        if (stderr) {
          console.error(`Backup stderr: ${stderr}`);
          return;
        }
        console.log(`Backup stdout: ${stdout}`);
      });
    });
  }
};