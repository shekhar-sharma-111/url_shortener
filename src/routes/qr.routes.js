const express = require("express");

const { qrController } = require("../container");

const validate = require("../middlewares/validation.middleware");

const { generateQrSchema } = require("../validators/qr.validator");

const {
  qrLimiter,
} = require("../middlewares/rateLimit.middleware");

const router = express.Router();

/**
 * @swagger
 * /api/v1/qr/{id}:
 *   get:
 *     summary: Generate QR Code
 *     description: Generates a Base64 encoded PNG QR code for a shortened URL.
 *     tags:
 *       - QR Code
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB URL ID
 *         schema:
 *           type: string
 *           example: 6881215280cc30eb1d69fabc
 *     responses:
 *       200:
 *         description: QR Code generated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/QrResponse'
 *       400:
 *         description: Invalid URL id.
 *       404:
 *         description: URL not found.
 *       410:
 *         description: URL has expired or is inactive.
 *       429:
 *         description: Too many requests.
 *       500:
 *         description: Internal server error.
 */
router.get(
  "/:id",
  qrLimiter,
  validate(generateQrSchema),
  qrController.generate
);

module.exports = router;