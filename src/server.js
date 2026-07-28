const http = require("http");
const mongoose = require("mongoose");

const app = require("./app");

const env = require("./config/env");
const logger = require("./config/logger");
const connectMongoDB = require("./config/database/mongo");
const { connectRedis, redisClient } = require("./cache/redis");

let server;

async function startServer() {
  try {
    // Connect Database
    await connectMongoDB();

    // connects redis
    // Redis is optional
    connectRedis()
      .then(() => {
        logger.info("Redis cache enabled.");
      })
      .catch((err) => {
        logger.warn({ err }, "Redis unavailable. Running without cache.");
      });

    // Create HTTP Server
    server = http.createServer(app);

    // Start Listening
    server.listen(env.PORT, () => {
      logger.info(`Server started successfully on ${env.BASE_URL}`);
    });

    registerGracefulShutdown();
  } catch (error) {
    logger.fatal(error, "Application failed to start.");
    process.exit(1);
  }
}

/**
 * Graceful Shutdown
 */
function registerGracefulShutdown() {
  const shutdown = async (signal) => {
    logger.info(`${signal} received. Shutting down application...`);

    // Force exit if shutdown takes too long
    const forceExitTimeout = setTimeout(() => {
      logger.fatal(
        "Graceful shutdown timed out. Forcing exit."
      );
      process.exit(1);
    }, 10000);

    // Don't keep the Node.js event loop alive because of this timer
    forceExitTimeout.unref();

    try {
      if (server) {
        await new Promise((resolve, reject) => {
          server.close((err) => {
            if (err) return reject(err);
            resolve();
          });
        });

        logger.info("HTTP server closed.");
      }

      try {
        if (redisClient.isReady) {
          await redisClient.quit();
          logger.info("Redis connection closed.");
        }
      } catch (err) {
        logger.warn(err, "Failed to close Redis.");
      }

      try {
        await mongoose.connection.close();
        logger.info("MongoDB connection closed.");
      } catch (err) {
        logger.warn(err, "Failed to close MongoDB.");
      }

      // Shutdown completed successfully
      clearTimeout(forceExitTimeout);

      logger.info("Application shutdown completed.");

      process.exit(0);
    } catch (err) {
      clearTimeout(forceExitTimeout);

      logger.fatal(err, "Graceful shutdown failed.");

      process.exit(1);
    }
  };

  process.once("SIGINT", () => shutdown("SIGINT"));
  process.once("SIGTERM", () => shutdown("SIGTERM"));
}

// startServer();
if (process.env.NODE_ENV !== "test") {
  startServer();
}

module.exports = startServer;
