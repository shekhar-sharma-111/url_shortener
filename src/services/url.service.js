const ApiError = require("../common/apiError");
const { StatusCodes } = require("http-status-codes");
const { setCache, deleteCache, getCache } = require("../cache/redis");
const logger = require("../config/logger");

class UrlService {
  constructor(urlRepository, shortCodeService) {
    this.urlRepository = urlRepository;
    this.shortCodeService = shortCodeService;
  }

  /**
   * Create Short URL
   */
  async createShortUrl(longUrl) {
    // 1. Check duplicate
    const existing = await this.urlRepository.findByLongUrl(longUrl);

    if (existing) {
      const cached = await getCache(`url:${existing.shortCode}`);

      if (!cached) {
        await setCache(
          `url:${existing.shortCode}`,
          JSON.stringify(existing),
          3600,
        );
      }
      return existing;
    }

    // 2. Generate unique shortcode
    let shortCode;

    do {
      shortCode = this.shortCodeService.generate();
    } while (await this.urlRepository.findByShortCode(shortCode));

    // 3. Save
    const url = await this.urlRepository.create({
      longUrl,
      shortCode,
    });

    // 4. Cache the URL
    await setCache(
      `url:${url.shortCode}`,
      JSON.stringify(url),
      3600, // 1 hour
    );

    return url;
  }

  /**
   * Get URL Details
   */
  async getByShortCode(shortCode) {
    const url = await this.urlRepository.findByShortCode(shortCode);

    if (!url) {
      throw new ApiError(StatusCodes.NOT_FOUND, "Short URL not found.");
    }

    return url;
  }

  /**
   * Delete URL
   */
  async delete(id) {
    const deleted = await this.urlRepository.deleteById(id);

    if (!deleted) {
      throw new ApiError(StatusCodes.NOT_FOUND, "URL not found.");
    }
    await deleteCache(`url:${url.shortCode}`);

    return deleted;
  }
  async getAnalytics(id) {
    const url = await this.urlRepository.findById(id);

    if (!url) {
      throw new ApiError(404, "URL not found.");
    }

    return {
      id: url._id,
      shortCode: url.shortCode,
      longUrl: url.longUrl,
      clicks: url.clicks,
      lastClickedAt: url.lastClickedAt,
      createdAt: url.createdAt,
    };
  }
}

module.exports = UrlService;
