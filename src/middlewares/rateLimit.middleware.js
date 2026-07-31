const rateLimit = require("express-rate-limit");
const { StatusCodes } = require("http-status-codes");

const createLimiter = ({
  windowMs,
  max,
  message,
}) =>
  rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,

    handler: (req, res) => {
      return res.status(StatusCodes.TOO_MANY_REQUESTS).json({
        success: false,
        statusCode: StatusCodes.TOO_MANY_REQUESTS,
        message,
        retryAfter: Math.ceil(windowMs / 1000),
        timestamp: new Date().toISOString(),
      });
    },
  });

const createUrlLimiter = createLimiter({
  windowMs: 60 * 1000,
  max: 30,
  message:
    "Too many URL creation requests. Please try again after one minute.",
});

const redirectLimiter = createLimiter({
  windowMs: 60 * 1000,
  max: 100,
  message:
    "Too many redirect requests. Please try again after one minute.",
});

const analyticsLimiter = createLimiter({
  windowMs: 60 * 1000,
  max: 30,
  message:
    "Too many analytics requests. Please try again after one minute.",
});

const qrLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute

  limit: 20,

  standardHeaders: true,

  legacyHeaders: false,

  message: {
    success: false,
    message:
      "Too many QR code requests. Please try again after one minute.",
  },
});

module.exports = {
  createUrlLimiter,
  redirectLimiter,
  analyticsLimiter,
  qrLimiter
};