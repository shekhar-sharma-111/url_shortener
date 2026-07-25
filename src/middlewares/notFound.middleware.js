const { StatusCodes } = require("http-status-codes");

const ApiError = require("../common/apiError");

function notFoundMiddleware(req, res, next) {
  next(
    new ApiError(
      StatusCodes.NOT_FOUND,
      `Route '${req.originalUrl}' not found.`
    )
  );
}

module.exports = notFoundMiddleware;