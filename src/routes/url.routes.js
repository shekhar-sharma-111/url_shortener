const express = require("express");

const { urlController } = require("../container");
const validate = require("../middlewares/validation.middleware");
const {
  createShortUrlSchema,
} = require("../validators/url.validator");

const router = express.Router();

router.post(
  "/",
  validate(createShortUrlSchema),
  urlController.createShortUrl
);

router.get(
  "/:shortCode",
  urlController.getUrl
);

router.delete(
  "/:id",
  urlController.deleteUrl
);

module.exports = router;