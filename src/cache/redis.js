const { createClient } = require("redis");

const logger = require("../config/logger");

// const redisClient = createClient({
//   url: process.env.REDIS_URL,
// });
const redisClient = createClient({
  url: process.env.REDIS_URL,
  socket: {
    reconnectStrategy(retries) {
      if (retries > 1) {
        return false; // stop reconnecting
      }

      return Math.min(retries * 500, 3000);
    },
  },
});

redisClient.on("connect", () => {
  logger.info("Redis connected successfully");
});

redisClient.on("ready", () => {
  logger.info("Redis is ready");
});

redisClient.on("error", (err) => {
  logger.error(err, "Redis Error");
});

redisClient.on("reconnecting", () => {
  logger.warn("Redis reconnecting...");
});

redisClient.on("end", () => {
  logger.warn("Redis connection closed");
});

async function connectRedis() {
  if (!redisClient.isOpen||!redisClient.isReady) {
    await redisClient.connect();
  }
}
async function getCache(key) {
  try {
    if (!redisClient.isReady) {
      return null;
    }

    return await redisClient.get(key);
  } catch (err) {
    logger.warn(err, "Redis unavailable while reading cache");
    return null;
  }
}

async function setCache(key, value, ttl = 3600) {
  try {
    if (!redisClient.isReady) {
      return;
    }

    await redisClient.set(key, value, {
      EX: ttl,
    });
  } catch (err) {
    logger.warn(err, "Redis unavailable while writing cache");
  }
}

async function deleteCache(key) {
  try {
    if (!redisClient.isReady) {
      return;
    }

    await redisClient.del(key);
  } catch (err) {
    logger.warn(err, "Redis unavailable while deleting cache");
  }
}

module.exports = {
  redisClient,
  connectRedis,
  getCache,
  setCache,
  deleteCache,
};