const express = require("express");

const urlRoutes = require("./url.routes");
const healthRoutes = require("./health.routes");
const {redirectLimiter,} = require("../middlewares/rateLimit.middleware");
const qrRoutes = require("./qr.routes");
const analyticsRoutes = require("./analytics.routes");
const { urlController } = require("../container");

const router = express.Router();

router.use("/health", healthRoutes);

router.use("/urls", urlRoutes);



/**
 * Redirect Route
 * Example:
 * GET /abc123
 */
router.get(
  "/:shortCode",
  redirectLimiter,
  urlController.redirect
);

/**
 * routes for qr code generations 
 */
router.use("/qr", qrRoutes);

/**
 * analysis
 */
router.use("/analytics", analyticsRoutes);

module.exports = router;