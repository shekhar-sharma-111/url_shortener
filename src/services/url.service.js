const ApiError = require("../common/apiError");
const { StatusCodes } = require("http-status-codes");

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
      return existing;
    }

    // 2. Generate unique shortcode
    let shortCode;

    do {
      shortCode = this.shortCodeService.generate();
    } while (await this.urlRepository.findByShortCode(shortCode));

    // 3. Save
    return this.urlRepository.create({
      longUrl,
      shortCode,
    });
  }

  /**
   * Get URL Details
   */
  async getByShortCode(shortCode) {
    const url = await this.urlRepository.findByShortCode(shortCode);

    if (!url) {
      throw new ApiError(
        StatusCodes.NOT_FOUND,
        "Short URL not found."
      );
    }

    return url;
  }

  /**
   * Delete URL
   */
  async delete(id) {
    const deleted = await this.urlRepository.deleteById(id);

    if (!deleted) {
      throw new ApiError(
        StatusCodes.NOT_FOUND,
        "URL not found."
      );
    }

    return deleted;
  }
}

module.exports = UrlService;