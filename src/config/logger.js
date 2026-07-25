const pino = require("pino");
const env = require("./env");

const transport =
  env.NODE_ENV === "development"
    ? {
        target: "pino-pretty",
        options: {
          colorize: true,
          translateTime: "SYS:standard",
          ignore: "pid,hostname",
        },
      }
    : undefined;

const logger = pino({
  level: env.LOG_LEVEL,
  transport,
  timestamp: pino.stdTimeFunctions.isoTime,
});

module.exports = logger;