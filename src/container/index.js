const MongoUrlRepository = require("../repositories/mongo/url.mongo.repository");

const UrlService = require("../services/url.service");
const RedirectService = require("../services/redirect.service");
const ShortCodeService = require("../services/shortCode.service");

const UrlController = require("../controllers/url.controller");

const urlRepository = new MongoUrlRepository();

const shortCodeService = new ShortCodeService();

const urlService = new UrlService(
  urlRepository,
  shortCodeService
);

const redirectService = new RedirectService(
  urlRepository
);

const urlController = new UrlController(
  urlService,
  redirectService
);

module.exports = {
  urlRepository,
  shortCodeService,
  urlService,
  redirectService,
  urlController,
};