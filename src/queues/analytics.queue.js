const { Queue } = require("bullmq");

const redisQueue = require("../config/redisQueue");

const analyticsQueue = new Queue("analytics", {
  connection: redisQueue,

  defaultJobOptions: {
    attempts: 5,

    backoff: {
      type: "exponential",
      delay: 3000,
    },

    removeOnComplete: 1000,

    removeOnFail: 500,
  },
});

module.exports = analyticsQueue;