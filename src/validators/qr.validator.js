const { z } = require("zod");

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

const generateQrSchema = z.object({
  params: z.object({
    id: z
      .string({
        required_error: "URL id is required.",
      })
      .regex(
        objectIdRegex,
        "Invalid URL id."
      ),
  }),
});

module.exports = {
  generateQrSchema,
};