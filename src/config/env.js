const dotenv = require("dotenv");
const { cleanEnv, str, port, url } = require("envalid");

dotenv.config();

const env = cleanEnv(process.env, {
  NODE_ENV: str({
    choices: ["development", "production", "test"],
    default: "development",
  }),

  PORT: port({
    default: 3000,
  }),

  BASE_URL: str(),

  MONGODB_URI: str(),
  IP_HASH_SECRET: str(),
  REDIS_URL: url(),
  REDIS_HOST:str(),
  REDIS_PORT:str(),

  LOG_LEVEL: str({
    default: "info",
  }),
});

module.exports = env;