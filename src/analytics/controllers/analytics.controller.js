const { StatusCodes } = require("http-status-codes");
const ApiResponse = require("../../common/apiResponse");
const asyncHandler = require("../../common/asyncHandler");

class AnalyticsController {
  constructor(analyticsService) {
    this.analyticsService = analyticsService;
  }

  /**
   * GET /api/v1/analytics/:urlId
   */
  getAnalytics = asyncHandler(async (req, res) => {
    const { urlId } = req.params;

    const analytics = await this.analyticsService.getAnalytics(urlId);

    console.log("Analytics:", analytics);

    return ApiResponse.success(
      res,
      analytics,
      "Analytics fetched successfully.",
      StatusCodes.OK,
    );
  });
}

module.exports = AnalyticsController;
