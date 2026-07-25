const mongoose = require("mongoose");

const env = require("../env");
const logger = require("../logger");

async function connectMongoDB() {
  try {
    await mongoose.connect(env.MONGODB_URI, {
      autoIndex: env.NODE_ENV !== "production",
    });

    logger.info("MongoDB connected successfully");
  } catch (error) {
    logger.fatal(error, "Failed to connect to MongoDB");

    process.exit(1);
  }
}

module.exports = connectMongoDB;