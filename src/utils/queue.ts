import { Queue, Worker } from 'bullmq';
import { logger } from './logging';

const connection = {
  host: 'localhost',
  port: 6379
};

class QueueService {
  private queue: Queue;

  constructor(name: string) {
    this.queue = new Queue(name, { connection });
  }

  async addJob(data: any): Promise<void> {
    await this.queue.add('job', data);
  }

  processJobs(concurrency: number, callback: (data: any) => Promise<void>): void {
    const worker = new Worker(this.queue.name, async job => {
      try {
        await callback(job.data);
      } catch (error) {
        logger.error('Job processing failed', error);
        throw error;
      }
    }, { connection, concurrency });
  }
}

export default QueueService;