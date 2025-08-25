import Bull from 'bull';

const jobQueue = new Bull('jobQueue');

export const queueService = {
  addJob: async (data: any) => {
    try {
      await jobQueue.add(data);
    } catch (error) {
      console.error(`Queue add error: ${error.message}`);
    }
  },

  processJobs: () => {
    jobQueue.process(async (job) => {
      try {
        console.log(`Processing job ${job.id}`);
        // Add job processing logic here
      } catch (error) {
        console.error(`Job processing error: ${error.message}`);
      }
    });
  }
};