const express = require("express");

const urlRoutes = require("./url.routes");
const healthRoutes = require("./health.routes");

const { urlController } = require("../container");

const router = express.Router();

router.use("/health", healthRoutes);

router.use("/urls", urlRoutes);

/**
 * Redirect Route
 * Example:
 * GET /abc123
 */
router.get("/:shortCode", urlController.redirect);

module.exports = router;