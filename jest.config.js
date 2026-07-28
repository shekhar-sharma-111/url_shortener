module.exports = {
  testEnvironment: "node",

  roots: ["<rootDir>/src/tests"],

  testMatch: ["**/*.test.js"],

  setupFilesAfterEnv: [
    "<rootDir>/src/tests/setup.js",
  ],

  collectCoverage: true,

  collectCoverageFrom: [
    "src/**/*.js",
    "!src/server.js",
    "!src/tests/**",
    "!src/config/docs/**",
  ],

  coverageDirectory: "coverage",

  clearMocks: true,

  verbose: true,

  testTimeout: 30000,
};