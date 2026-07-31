const crypto = require("crypto");
const env = require("../../config/env");

class HashProvider {
  constructor(secret = env.IP_HASH_SECRET) {
    this.secret = secret;
  }

  hash(ip) {
    return crypto
      .createHmac("sha256", this.secret)
      .update(ip)
      .digest("hex");
  }
}

module.exports = HashProvider;