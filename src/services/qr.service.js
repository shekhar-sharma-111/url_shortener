const QRCode = require("qrcode");

const ApiError = require("../common/apiError");
const { StatusCodes } = require("http-status-codes");

const env = require("../config/env");

class QrService {
  constructor(urlRepository) {
    this.urlRepository = urlRepository;
  }

  /**
   * Generate Base64 QR Code
   *
   * @param {string} id
   * @returns {Promise<string>}
   */
  async generate(id) {
    const url = await this.urlRepository.findById(id);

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

    const shortUrl = `${env.BASE_URL}/${url.shortCode}`;

    const qrCode = await QRCode.toDataURL(shortUrl, {
      errorCorrectionLevel: "M",
      margin: 2,
      width: 300,
      type: "image/png",
    });

    return {
      id: url._id,
      shortCode: url.shortCode,
      shortUrl,
      qrCode,
    };
  }
}

module.exports = QrService;