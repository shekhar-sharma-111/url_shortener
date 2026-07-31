class GeoProvider {
  async lookup(ip) {
    return {
      country: "Unknown",
      city: "Unknown",
    };
  }
}

module.exports = GeoProvider;