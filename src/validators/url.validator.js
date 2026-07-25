const { z } = require("zod");

const createShortUrlSchema = z.object({
  body: z.object({
    longUrl: z
      .string({
        required_error: "Long URL is required.",
      })
      .trim()
      .url("Please provide a valid URL.")
      .max(2048, "URL exceeds maximum length."),
  }),
});

module.exports = {
  createShortUrlSchema,
};