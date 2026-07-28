const request = require("supertest");
const app = require("../app");

describe("URL API", () => {

  describe("POST /api/v1/urls", () => {

    it("should create a short URL", async () => {

      const response = await request(app)
        .post("/api/v1/urls")
        .send({
          longUrl: "https://openai.com"
        });

      expect(response.statusCode).toBe(201);
      expect(response.body.success).toBe(true);

      expect(response.body.data).toHaveProperty("id");
      expect(response.body.data).toHaveProperty("shortCode");
      expect(response.body.data).toHaveProperty("shortUrl");
      expect(response.body.data.longUrl)
        .toBe("https://openai.com");

    });

  });

});