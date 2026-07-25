const ApiError = require("../common/apiError");
const { StatusCodes } = require("http-status-codes");

class RedirectService {
  constructor(urlRepository) {
    this.urlRepository = urlRepository;
  }

  async redirect(shortCode) {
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

    // Fire-and-forget click increment
    this.urlRepository
      .incrementClicksById(url._id)
      .catch(console.error);

    return url.longUrl;
  }
}

module.exports = RedirectService;