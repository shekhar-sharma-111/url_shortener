const IORedis = require("ioredis");
const env = require("./env");

const redisQueue = new IORedis({
  host: env.REDIS_HOST,
  port: env.REDIS_PORT,
  maxRetriesPerRequest: null,
  enableReadyCheck: false,
});

redisQueue.on("connect", () => {
  console.log("BullMQ Redis connected");
});

redisQueue.on("error", (err) => {
  console.error("BullMQ Redis Error:", err);
});

module.exports = redisQueue;