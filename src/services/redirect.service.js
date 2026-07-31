const ApiError = require("../common/apiError");
const { StatusCodes } = require("http-status-codes");
const { getCache, setCache } = require("../cache/redis");
const logger = require("../config/logger");
const analyticsQueue = require("../queues/analytics.queue");

class RedirectService {
  constructor(urlRepository) {
    this.urlRepository = urlRepository;
  }
  async trackRedirect(url, visitor) {
    try {
      await Promise.all([
        this.repository.createVisit(url._id, visitor),
        this.recordClick({
          urlId: url._id,
          ip: visitor.ip,
          userAgent: visitor.userAgent,
          referer: visitor.referer,
        }),
      ]);
    } catch (err) {
      throw err;
    }
  }

  async redirect(shortCode, visitor) {
    // 1. Try Redis
    const cached = await getCache(`url:${shortCode}`);

    if (cached) {
      logger.info(`Redis Cache HIT: ${shortCode}`);

      const url = JSON.parse(cached);

      // this.analyticsService
      //   .trackRedirect(url, visitor)
      //   .catch((err) => logger.error(err));
      analyticsQueue
        .add("track-click", {
          urlId: url._id,
          visitor,
        })
        .catch((err) => logger.error(err));

      return url.longUrl;
    }

    logger.info(`Redis Cache MISS: ${shortCode}`);

    // 2. Fetch from MongoDB
    const url = await this.urlRepository.findByShortCode(shortCode);

    if (!url) {
      throw new ApiError(StatusCodes.NOT_FOUND, "Short URL not found.");
    }

    if (!url.isActive) {
      throw new ApiError(StatusCodes.GONE, "Short URL has been disabled.");
    }

    if (url.expiresAt && url.expiresAt <= new Date()) {
      throw new ApiError(StatusCodes.GONE, "Short URL has expired.");
    }

    // 3. Cache URL
    await setCache(`url:${shortCode}`, JSON.stringify(url), 3600);

    // 4. Record analytics asynchronously
    // this.analyticsService
    //   .trackRedirect(url, visitor)
    //   .catch((err) => logger.error(err));
    analyticsQueue
      .add("track-click", {
        urlId: url._id,
        visitor,
      })
      .catch((err) => logger.error(err));

    return url.longUrl;
  }
}

module.exports = RedirectService;
