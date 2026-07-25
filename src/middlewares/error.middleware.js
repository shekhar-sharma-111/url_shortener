const { StatusCodes } = require("http-status-codes");

const logger = require("../config/logger");
const ApiError = require("../common/apiError");
const env = require("../config/env");

function errorMiddleware(err, req, res, next) {
  const statusCode =
    err instanceof ApiError
      ? err.statusCode
      : StatusCodes.INTERNAL_SERVER_ERROR;

  const message =
    err instanceof ApiError
      ? err.message
      : "Internal Server Error";

  logger.error(
    {
      method: req.method,
      url: req.originalUrl,
      statusCode,
      error: err.message,
      stack: err.stack,
    },
    "Request failed"
  );

  return res.status(statusCode).json({
    success: false,
    message,
    errors: err.errors || [],
    ...(env.NODE_ENV === "development" && {
      stack: err.stack,
    }),
    timestamp: new Date().toISOString(),
  });
}

module.exports = errorMiddleware;