const { Worker, QueueEvents } = require("bullmq");

const redisQueue = require("../config/redisQueue");
const connectMongoDB = require("../config/database/mongo");

const { analyticsService } = require("../container");

const logger = require("../config/logger");

async function startWorker() {
  try {
    // Connect MongoDB first
    await connectMongoDB();

    logger.info("Analytics Worker connected to MongoDB.");

    // Create Worker
    const analyticsWorker = new Worker(
      "analytics",
      async (job) => {
        switch (job.name) {
          case "track-click":
            await analyticsService.recordClick(job.data);
            break;

          default:
            throw new Error(`Unknown job: ${job.name}`);
        }
      },
      {
        connection: redisQueue,
        concurrency: 10,
      }
    );

    // Queue Events
    const queueEvents = new QueueEvents("analytics", {
      connection: redisQueue,
    });

    analyticsWorker.on("completed", (job) => {
      logger.info(`Analytics Job Completed: ${job.id}`);
    });

    analyticsWorker.on("failed", (job, err) => {
      logger.error({
        jobId: job?.id,
        jobName: job?.name,
        payload: job?.data,
        error: err.message,
        stack: err.stack,
      });
    });

    queueEvents.on("waiting", ({ jobId }) => {
      logger.debug(`Job Waiting: ${jobId}`);
    });

    queueEvents.on("completed", ({ jobId }) => {
      logger.debug(`Job Completed: ${jobId}`);
    });

    queueEvents.on("failed", ({ jobId, failedReason }) => {
      logger.error(`Job Failed: ${jobId} | ${failedReason}`);
    });

    process.on("SIGINT", async () => {
      logger.info("Stopping Analytics Worker...");

      await analyticsWorker.close();
      await queueEvents.close();
      await redisQueue.quit();

      logger.info("Analytics Worker stopped.");

      process.exit(0);
    });

    logger.info("Analytics Worker started.");
  } catch (error) {
    logger.fatal(error, "Failed to start Analytics Worker");
    process.exit(1);
  }
}

startWorker();