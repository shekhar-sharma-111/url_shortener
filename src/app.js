const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const compression = require("compression");
const cookieParser = require("cookie-parser");
const pinoHttp = require("pino-http");

const logger = require("./config/logger");

const apiRoutes = require("./routes/index.routes");
const { urlController } = require("./container");

const notFoundMiddleware = require("./middlewares/notFound.middleware");
const errorMiddleware = require("./middlewares/error.middleware");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/docs/swagger");

const app = express();

/**
 * -------------------------
 * Security Middlewares
 * -------------------------
 */
app.use(helmet());

app.set("etag", false);

app.use(
  cors({
    origin: "*",
    credentials: false,
  }),
);

/**
 * -------------------------
 * Performance
 * -------------------------
 */
app.use(compression());

/**
 * -------------------------
 * Body Parsers
 * -------------------------
 */
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

/**
 * -------------------------
 * HTTP Logger
 * -------------------------
 */
app.use(
  pinoHttp({
    logger,
  }),
);

/**
 * SWAGGER API DOCS
 */
app.use("/api/v1/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * -------------------------
 * API Routes
 * -------------------------
 */
app.use("/api/v1", apiRoutes);

/**
 * -------------------------
 * Public Redirect Route
 *
 * Example:
 * GET /AbC12xY
 * -------------------------
 */
app.get("/:shortCode", urlController.redirect);

/**
 * -------------------------
 * 404 Handler
 * -------------------------
 */
app.use(notFoundMiddleware);

/**
 * -------------------------
 * Global Error Handler
 * -------------------------
 */
app.use(errorMiddleware);

module.exports = app;