// const { z } = require("zod");

// const createShortUrlSchema = z.object({
//   body: z.object({
//     longUrl: z
//       .string({
//         required_error: "Long URL is required.",
//       })
//       .trim()
//       .url("Please provide a valid URL.")
//       .max(2048, "URL exceeds maximum length."),
//   }),
// });

// module.exports = {
//   createShortUrlSchema,
// };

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

    customCode: z
      .string()
      .trim()
      .min(3, "Custom code must be at least 3 characters.")
      .max(20, "Custom code cannot exceed 20 characters.")
      .regex(
        /^[a-zA-Z0-9_-]+$/,
        "Only letters, numbers, hyphens (-), and underscores (_) are allowed."
      )
      .optional()
      .or(z.literal("")),
  }),
});

module.exports = {
  createShortUrlSchema,
};