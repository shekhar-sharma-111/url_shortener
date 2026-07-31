const MongoUrlRepository = require("../repositories/mongo/url.mongo.repository");

// Services
const UrlService = require("../services/url.service");
const RedirectService = require("../services/redirect.service");
const ShortCodeService = require("../services/shortCode.service");
const QrService = require("../services/qr.service");

// Controllers
const UrlController = require("../controllers/url.controller");
const QrController = require("../controllers/qr.controller");

// Analytics
const ClickMongoRepository = require("../analytics/repositories/click.mongo.repository");
const AnalyticsService = require("../analytics/services/analytics.service");
const HashProvider = require("../analytics/providers/hash.provider");
const UserAgentProvider = require("../analytics/providers/userAgent.provider");
const GeoProvider = require("../analytics/providers/geo.provider");
const AnalyticsController = require("../analytics/controllers/analytics.controller");

// Repositories
const urlRepository = new MongoUrlRepository();
const clickRepository = new ClickMongoRepository();

// Providers
const hashProvider = new HashProvider();
const userAgentProvider = new UserAgentProvider();
const geoProvider = new GeoProvider();

// Core Services
const shortCodeService = new ShortCodeService();

const urlService = new UrlService(
  urlRepository,
  shortCodeService
);

// Analytics Service
const analyticsService = new AnalyticsService(
  clickRepository,
  urlRepository,
  hashProvider,
  userAgentProvider,
  geoProvider
);
const analyticsController =
  new AnalyticsController(
    analyticsService
  );

// Redirect Service
const redirectService = new RedirectService(
  urlRepository,
  analyticsService
);

// QR Service
const qrService = new QrService(
  urlRepository
);

// Controllers
const urlController = new UrlController(
  urlService,
  redirectService
);

const qrController = new QrController(
  qrService
);

module.exports = {
  // Repositories
  urlRepository,
  clickRepository,

  // Providers
  hashProvider,
  userAgentProvider,
  geoProvider,

  // Services
  shortCodeService,
  urlService,
  redirectService,
  analyticsService,
  qrService,

  // Controllers
  urlController,
  qrController,
  analyticsController,
};