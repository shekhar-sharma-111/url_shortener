const express = require("express");
const router = express.Router();

/**
 * @swagger
 * /api/v1/health:
 *   get:
 *     summary: Health Check
 *     tags:
 *       - Health
 *     responses:
 *       200:
 *         description: API is healthy.
 */

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Service is healthy.",
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;