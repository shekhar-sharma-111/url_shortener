const http = require("http");
const mongoose = require("mongoose");

const app = require("./app");

const env = require("./config/env");
const logger = require("./config/logger");
const connectMongoDB = require("./config/database/mongo");

let server;

async function startServer() {
  try {
    // Connect Database
    await connectMongoDB();

    // Create HTTP Server
    server = http.createServer(app);

    // Start Listening
    server.listen(env.PORT, () => {
      logger.info(
        `Server started successfully on ${env.BASE_URL}`
      );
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

      await mongoose.connection.close();

      logger.info("MongoDB connection closed.");

      process.exit(0);
    } catch (error) {
      logger.error(error, "Error during graceful shutdown.");
      process.exit(1);
    }
  };

  process.on("SIGINT", () => shutdown("SIGINT"));

  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

startServer();