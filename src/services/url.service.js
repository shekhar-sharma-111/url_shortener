const ApiError = require("../common/apiError");
const { StatusCodes } = require("http-status-codes");
const { setCache, deleteCache, getCache } = require("../cache/redis");
const logger = require("../config/logger");
const reserved = require("../constants/reservedShortCodes");
class UrlService {
  constructor(urlRepository, shortCodeService) {
    this.urlRepository = urlRepository;
    this.shortCodeService = shortCodeService;
  }

  /**
   * Create Short URL
   */
  async createShortUrl(longUrl, customCode) {
    // Normalize custom code
    customCode = customCode?.trim() || undefined;

    // 1. Check duplicate long URL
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

    let shortCode;

    // 2. User supplied a custom code
    if (customCode) {
      if (reserved.includes(customCode.toLowerCase())) {
        throw new ApiError(StatusCodes.BAD_REQUEST, "Reserved short code.");
      }

      const exists = await this.urlRepository.findByShortCode(customCode);

      if (exists) {
        throw new ApiError(StatusCodes.CONFLICT, "Short code already exists.");
      }

      shortCode = customCode;
    } else {
      // 3. Generate random shortcode
      do {
        shortCode = this.shortCodeService.generate();
      } while (await this.urlRepository.findByShortCode(shortCode));
    }

    // 4. Save
    const url = await this.urlRepository.create({
      longUrl,
      shortCode,
    });

    // 5. Cache
    await setCache(`url:${url.shortCode}`, JSON.stringify(url), 3600);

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
