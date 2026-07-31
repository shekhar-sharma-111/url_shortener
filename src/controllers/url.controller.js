const asyncHandler = require("../common/asyncHandler");
const ApiResponse = require("../common/apiResponse");

class UrlController {
  constructor(urlService, redirectService) {
    this.urlService = urlService;
    this.redirectService = redirectService;
  }

  /**
   * POST /api/v1/urls
   */
  createShortUrl = asyncHandler(async (req, res) => {
    const { longUrl, customCode, expiresAt } = req.body;

    const url = await this.urlService.createShortUrl(
      longUrl,
      customCode,
      expiresAt,
    );

    return ApiResponse.created(
      res,
      {
        id: url._id,
        longUrl: url.longUrl,
        shortCode: url.shortCode,
        shortUrl: `${req.protocol}://${req.get("host")}/${url.shortCode}`,
        clicks: url.clicks,
        createdAt: url.createdAt,
      },
      "Short URL created successfully.",
    );
  });

  /**
   * GET /api/v1/urls/:shortCode
   */
  getUrl = asyncHandler(async (req, res) => {
    const url = await this.urlService.getByShortCode(req.params.shortCode);

    return ApiResponse.success(res, url, "URL fetched successfully.");
  });

  /**
   * DELETE /api/v1/urls/:id
   */
  deleteUrl = asyncHandler(async (req, res) => {
    await this.urlService.delete(req.params.id);

    return ApiResponse.success(res, null, "URL deleted successfully.");
  });

  /**
   * GET /:shortCode
   */
  redirect = asyncHandler(async (req, res) => {
    const longUrl = await this.redirectService.redirect(req.params.shortCode, {
      ip: req.headers["x-forwarded-for"] || req.socket.remoteAddress,
      userAgent: req.get("User-Agent"),
      referer: req.get("Referer"),
    });

    return res.redirect(302, longUrl);
  });

  /**
   * get analysis of the url   /analytics/:id
   */
  getAnalytics = asyncHandler(async (req, res) => {
    const analytics = await this.urlService.getAnalytics(req.params.id);

    return ApiResponse.success(
      res,
      analytics,
      "Analytics fetched successfully.",
    );
  });

  /**
   * generate QR code
   */
  generateQRCode = asyncHandler(async (req, res) => {
    const result = await this.urlService.generateQRCode(req.params.shortCode);

    res.json(new ApiResponse(200, result, "QR Code generated successfully."));
  });
}

module.exports = UrlController;
