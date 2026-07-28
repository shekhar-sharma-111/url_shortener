const express = require("express");
const {createUrlLimiter,analyticsLimiter,} = require("../middlewares/rateLimit.middleware");
const { urlController } = require("../container");
const validate = require("../middlewares/validation.middleware");
const {
  createShortUrlSchema,
} = require("../validators/url.validator");

const router = express.Router();
/**
 * @swagger
 * /api/v1/urls:
 *   post:
 *     summary: Create Random or Custom Short URL
 *     description: Creates a shortened URL. If customCode is omitted, a random shortcode is generated automatically.
 *     tags:
 *       - URLs
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateUrlRequest'
 *           examples:
 *             random:
 *               summary: Random Short URL
 *               value:
 *                 longUrl: https://www.google.com
 *
 *             custom:
 *               summary: Custom Short URL
 *               value:
 *                 longUrl: https://www.google.com
 *                 customCode: google
 *
 *     responses:
 *       201:
 *         description: Short URL created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *             example:
 *               success: true
 *               message: Short URL created successfully.
 *               data:
 *                 id: 6881215280cc30eb1d69fabc
 *                 longUrl: https://www.google.com
 *                 shortCode: google
 *                 shortUrl: http://localhost:3000/google
 *
 *       400:
 *         description: Validation failed or reserved short code.
 *
 *       409:
 *         description: Short code already exists.
 *
 *       429:
 *         description: Too many requests.
 *
 *       500:
 *         description: Internal server error.
 */
router.post(
  "/",
  validate(createShortUrlSchema),
  createUrlLimiter,
  urlController.createShortUrl
);

/**
 * @swagger
 * /api/v1/urls/{shortCode}:
 *   get:
 *     summary: Get URL Details
 *     tags:
 *       - URLs
 *     parameters:
 *       - in: path
 *         name: shortCode
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: URL fetched successfully.
 *       404:
 *         description: URL not found.
 */
router.get(
  "/:shortCode",
  urlController.getUrl
);

/**
 * @swagger
 * /api/v1/urls/{id}:
 *   delete:
 *     summary: Delete URL
 *     tags:
 *       - URLs
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: URL deleted successfully.
 *       404:
 *         description: URL not found.
 */
router.delete(
  "/:id",
  urlController.deleteUrl
);

/**
 * @swagger
 * /api/v1/urls/analytics/{id}:
 *   get:
 *     summary: URL Analytics
 *     tags:
 *       - Analytics
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Analytics fetched successfully.
 *       404:
 *         description: URL not found.
 */
router.get(
    "/analytics/:id",
    analyticsLimiter,
    urlController.getAnalytics
);

module.exports = router;