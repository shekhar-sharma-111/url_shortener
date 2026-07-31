class AnalyticsService {
  constructor(
    clickRepository,
    urlRepository,
    hashProvider,
    userAgentProvider,
    geoProvider,
  ) {
    this.clickRepository = clickRepository;
    this.hashProvider = hashProvider;
    this.userAgentProvider = userAgentProvider;
    this.geoProvider = geoProvider;
    this.urlRepository = urlRepository;
  }

  /**
   * Records a redirect event.
   * This is the only method RedirectService should call.
   */
  async recordClick({ urlId, visitor }) {
    const ipHash = this.hashProvider.hash(visitor.ip);

    const ua = this.userAgentProvider.parse(visitor.userAgent);

    const geo = await this.geoProvider.lookup(visitor.ip);

    const click = {
      urlId,

      clickedAt: new Date(),

      ipHash,

      browser: ua.browser,

      os: ua.os,

      device: ua.device,

      referer: visitor.referer || "Direct",

      country: geo.country,

      city: geo.city,
    };

    await Promise.all([
      this.clickRepository.create(click),

      this.urlRepository.updateClickStatistics(urlId),
    ]);
  }

  /**
   * Dashboard Analytics
   */
  async getAnalytics(urlId) {
    const [
      totalClicks,
      todayClicks,
      weeklyClicks,
      monthlyClicks,
      uniqueVisitors,
      browser,
      device,
      country,
      recentVisitors,
      dailyClicks
    ] = await Promise.all([
      this.clickRepository.countByUrlId(urlId),
      this.clickRepository.countToday(urlId),
      this.clickRepository.countThisWeek(urlId),
      this.clickRepository.countThisMonth(urlId),
      this.clickRepository.countUniqueVisitors(urlId),
      this.clickRepository.browserStatistics(urlId),
      this.clickRepository.deviceStatistics(urlId),
      this.clickRepository.countryStatistics(urlId),
      this.clickRepository.getRecentVisitors(urlId),
      this.clickRepository.dailyClicks(urlId)
    ]);

    return {
      totalClicks,
      todayClicks,
      weeklyClicks,
      monthlyClicks,
      uniqueVisitors,
      browser,
      device,
      country,
      dailyClicks,
      recentVisitors,
    };
  }
}

module.exports = AnalyticsService;
