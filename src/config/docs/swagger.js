const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.3",

    info: {
      title: "URL Shortener API",
      version: "1.0.0",
      description:
        "Production-ready URL Shortener API built using Node.js, Express, MongoDB and Redis.",
      contact: {
        name: "Shekhar Sharma",
      },
    },

    servers: [
      {
        url: "http://localhost:3000",
        description: "Development Server",
      },
    ],

    tags: [
      {
        name: "Health",
      },
      {
        name: "URLs",
      },
      {
        name: "Redirect",
      },
      {
        name: "Analytics",
      },
    ],

    components: {
      schemas: {
        CreateUrlRequest: {
          type: "object",
          required: ["longUrl"],
          properties: {
            longUrl: {
              type: "string",
              format: "uri",
              example: "https://www.google.com",
            },

            customCode: {
              type: "string",
              description:
                "Optional custom shortcode (3-20 characters). Letters, numbers, hyphen (-) and underscore (_) only.",
              example: "google",
              minLength: 3,
              maxLength: 20,
            },
          },

          example: {
            longUrl: "https://www.google.com",
            customCode: "google",
          },
        },

        Url: {
          type: "object",
          properties: {
            id: {
              type: "string",
              example: "6881215280cc30eb1d69fabc",
            },
            longUrl: {
              type: "string",
              example: "https://www.google.com",
            },
            shortCode: {
              type: "string",
              example: "jrPck0l",
            },
            shortUrl: {
              type: "string",
              example: "http://localhost:3000/jrPck0l",
            },
            clicks: {
              type: "integer",
              example: 5,
            },
            isActive: {
              type: "boolean",
              example: true,
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        Analytics: {
          type: "object",
          properties: {
            id: {
              type: "string",
            },
            longUrl: {
              type: "string",
            },
            shortCode: {
              type: "string",
            },
            clicks: {
              type: "integer",
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        SuccessResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            message: {
              type: "string",
            },
            data: {
              type: "object",
            },
          },
        },

        ErrorResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: false,
            },
            statusCode: {
              type: "integer",
              example: 404,
            },
            message: {
              type: "string",
            },
            timestamp: {
              type: "string",
            },
          },
        },
      },
    },
  },

  apis: ["./src/routes/*.js"],
};

module.exports = swaggerJsdoc(options);
