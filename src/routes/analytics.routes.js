const express = require("express");

const {
  analyticsLimiter,
} = require("../middlewares/rateLimit.middleware");

const {
  analyticsController,
} = require("../container");

const router = express.Router();

/**
 * @swagger
 * /api/v1/analytics/{urlId}:
 *   get:
 *     summary: Get URL Analytics
 *     tags:
 *       - Analytics
 *     parameters:
 *       - in: path
 *         name: urlId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
*       200:
*         description: Analytics fetched successfully.
*         content:
*           application/json:
*             schema:
*               $ref: '#/components/schemas/SuccessResponse'
*             example:
*               success: true
*               message: Analytics fetched successfully.
*               data:
*                 totalClicks: 11
*                 todayClicks: 11
*                 weeklyClicks: 11
*                 monthlyClicks: 11
*                 uniqueVisitors: 1
*                 browser:
*                   - browser: Chrome
*                     count: 10
*                   - browser: Edge
*                     count: 1
*                 device:
*                   - device: Desktop
*                     count: 11
*                 country:
*                   - country: Unknown
*                     count: 11
*                 dailyClicks:
*                   - date: "2026-07-30"
*                     clicks: 11
*                 recentVisitors:
*                   - _id: "6a6b85fc514a7e87442598cf"
*                     clickedAt: "2026-07-30T17:12:28.928Z"
*                     browser: "Chrome"
*                     os: "Windows"
*                     device: "Desktop"
*                     referer: "Direct"
*                     country: "Unknown"
*                   - _id: "6a6b853930d5aefaef1af4d5"
*                     clickedAt: "2026-07-30T17:09:13.030Z"
*                     browser: "Chrome"
*                     os: "Windows"
*                     device: "Desktop"
*                     referer: "Direct"
*                     country: "Unknown"
*               timestamp: "2026-07-30T18:18:18.698Z"
*       400:
*         description: Invalid URL ID.
*
*       404:
*         description: URL not found.
*
*       429:
*         description: Too many requests.
*
*       500:
*         description: Internal server error.
 */
router.get(
  "/:urlId",
  analyticsLimiter,
  analyticsController.getAnalytics
);

module.exports = router;