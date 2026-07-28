const ApiError = require("../common/apiError");
const { StatusCodes } = require("http-status-codes");
const {
  getCache,
  setCache,
} = require("../cache/redis");
const logger = require("../config/logger");


class RedirectService {
  constructor(urlRepository) {
    this.urlRepository = urlRepository;
  }

  async redirect(shortCode) {
  // 1. Check Redis

  const cached = await getCache(`url:${shortCode}`);

  if (cached) {
    logger.info(`Redis Cache HIT: ${shortCode}`);

    const url = JSON.parse(cached);

    this.urlRepository.incrementClicksById(url._id).catch(console.error);

    return url.longUrl;
  }

  logger.info(`Redis Cache MISS: ${shortCode}`);

  // 2. Cache miss → MongoDB
  const url = await this.urlRepository.findByShortCode(shortCode);

  if (!url) {
    throw new ApiError(
      StatusCodes.NOT_FOUND,
      "Short URL not found."
    );
  }

  if (!url.isActive) {
    throw new ApiError(
      StatusCodes.GONE,
      "Short URL has been disabled."
    );
  }

  if (url.expiresAt && url.expiresAt < new Date()) {
    throw new ApiError(
      StatusCodes.GONE,
      "Short URL has expired."
    );
  }

  // 3. Store in Redis (1 hour)
  await setCache(
    `url:${shortCode}`,
    JSON.stringify(url),
    3600
  );

  // 4. Increment clicks
  this.urlRepository
    .incrementClicksById(url._id)
    .catch(console.error);

  return url.longUrl;
}
}

module.exports = RedirectService;