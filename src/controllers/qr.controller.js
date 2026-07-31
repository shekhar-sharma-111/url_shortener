const { StatusCodes } = require("http-status-codes");

const ApiResponse = require("../common/apiResponse");
const asyncHandler = require("../common/asyncHandler");

class QrController {
  constructor(qrService) {
    this.qrService = qrService;
  }

  /**
   * Generate QR Code
   * GET /api/v1/qr/:id
   */
  generate = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const qr = await this.qrService.generate(id);
    return ApiResponse.success(res, qr, "QR Code generated successfully.");
  });
}

module.exports = QrController;
