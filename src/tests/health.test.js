const request = require("supertest");
const app = require("../app");

describe("Health API", () => {
  describe("GET /api/v1/health", () => {
    it("should return API health", async () => {
      const response = await request(app)
        .get("/api/v1/health")
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe("Service is healthy.");
      expect(response.body.timestamp).toBeDefined();
    });
  });
});