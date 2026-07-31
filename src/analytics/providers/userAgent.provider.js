const UAParser = require("ua-parser-js");

class UserAgentProvider {
  parse(userAgent = "") {
    const parser = new UAParser(userAgent);

    const result = parser.getResult();

    return {
      browser: result.browser.name || "Unknown",

      os: result.os.name || "Unknown",

      device:
        result.device.type
          ? this.normalizeDevice(result.device.type)
          : "Desktop",
    };
  }

  normalizeDevice(type) {
    switch (type) {
      case "mobile":
        return "Mobile";

      case "tablet":
        return "Tablet";

      case "smarttv":
        return "TV";

      case "wearable":
        return "Wearable";

      case "embedded":
        return "Embedded";

      default:
        return "Desktop";
    }
  }
}

module.exports = UserAgentProvider;