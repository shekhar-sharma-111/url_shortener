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
 *     summary: Create Short URL
 *     tags:
 *       - URLs
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateUrlRequest'
 *     responses:
 *       201:
 *         description: Short URL created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       400:
 *         description: Validation failed.
 *       429:
 *         description: Too many requests.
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