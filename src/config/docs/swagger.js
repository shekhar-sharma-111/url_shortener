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
      {
        name: "QR Code",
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
            expiresAt: {
              type: "string",
              format: "date-time",
              nullable: true,
              description: "Optional expiration date in ISO-8601 UTC format.",
              example: "2026-12-31T23:59:59Z",
            },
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
              example: "google",
            },

            shortUrl: {
              type: "string",
              example: "http://localhost:3000/google",
            },

            clicks: {
              type: "integer",
              example: 5,
            },

            isActive: {
              type: "boolean",
              example: true,
            },

            expiresAt: {
              type: "string",
              format: "date-time",
              nullable: true,
              example: "2026-12-31T23:59:59.000Z",
            },

            lastClickedAt: {
              type: "string",
              format: "date-time",
              nullable: true,
              example: "2026-07-28T10:15:30.000Z",
            },

            createdAt: {
              type: "string",
              format: "date-time",
              example: "2026-07-28T09:00:00.000Z",
            },

            updatedAt: {
              type: "string",
              format: "date-time",
              example: "2026-07-28T10:15:30.000Z",
            },
          },
        },

        Analytics: {
          type: "object",
          properties: {
            totalClicks: {
              type: "integer",
              example: 11,
            },

            todayClicks: {
              type: "integer",
              example: 11,
            },

            weeklyClicks: {
              type: "integer",
              example: 11,
            },

            monthlyClicks: {
              type: "integer",
              example: 11,
            },

            uniqueVisitors: {
              type: "integer",
              example: 1,
            },

            browser: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  browser: {
                    type: "string",
                    example: "Chrome",
                  },
                  count: {
                    type: "integer",
                    example: 10,
                  },
                },
              },
            },

            device: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  device: {
                    type: "string",
                    example: "Desktop",
                  },
                  count: {
                    type: "integer",
                    example: 11,
                  },
                },
              },
            },

            country: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  country: {
                    type: "string",
                    example: "India",
                  },
                  count: {
                    type: "integer",
                    example: 8,
                  },
                },
              },
            },

            dailyClicks: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  date: {
                    type: "string",
                    example: "2026-07-30",
                  },
                  clicks: {
                    type: "integer",
                    example: 11,
                  },
                },
              },
            },

            recentVisitors: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  _id: {
                    type: "string",
                    example: "6a6b85fc514a7e87442598cf",
                  },

                  clickedAt: {
                    type: "string",
                    format: "date-time",
                  },

                  browser: {
                    type: "string",
                    example: "Chrome",
                  },

                  os: {
                    type: "string",
                    example: "Windows",
                  },

                  device: {
                    type: "string",
                    example: "Desktop",
                  },

                  referer: {
                    type: "string",
                    example: "Direct",
                  },

                  country: {
                    type: "string",
                    example: "India",
                  },
                },
              },
            },
          },
        },
        QrResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },

            message: {
              type: "string",
              example: "QR code generated successfully.",
            },

            data: {
              type: "object",
              properties: {
                id: {
                  type: "string",
                  example: "6881215280cc30eb1d69fabc",
                },

                shortCode: {
                  type: "string",
                  example: "google",
                },

                shortUrl: {
                  type: "string",
                  example: "http://localhost:3000/google",
                },

                qrCode: {
                  type: "string",
                  description: "Base64 encoded PNG QR Code.",
                  example: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...",
                },
              },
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
              nullable: true,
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

            message: {
              type: "string",
              example: "Short URL not found.",
            },

            errors: {
              type: "array",
              items: {
                type: "string",
              },
              example: [],
            },

            timestamp: {
              type: "string",
              format: "date-time",
            },
          },
        },
      },
    },
  },

  apis: ["./src/routes/*.js"],
};

module.exports = swaggerJsdoc(options);
