const mongoose = require("mongoose");
const Click = require("../models/click.model");

class ClickMongoRepository {
  /**
   * Convert string id to Mongo ObjectId
   */
  getObjectId(id) {
    return new mongoose.Types.ObjectId(id);
  }

  /**
   * Create click event
   */
  async create(data) {
    return Click.create(data);
  }

  /**
   * All clicks for a URL
   */
  async findByUrlId(urlId) {
    return Click.find({ urlId }).sort({
      clickedAt: -1,
    });
  }

  /**
   * Total clicks
   */
  async countByUrlId(urlId) {
    return Click.countDocuments({ urlId });
  }

  /**
   * Unique visitors
   */
  async countUniqueVisitors(urlId) {
    const visitors = await Click.distinct("ipHash", { urlId });

    return visitors.length;
  }

  /**
   * Today's clicks
   */
  async countToday(urlId) {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    return Click.countDocuments({
      urlId,
      clickedAt: {
        $gte: start,
      },
    });
  }

  /**
   * This week's clicks
   */
  async countThisWeek(urlId) {
    const start = new Date();
    start.setDate(start.getDate() - 7);

    return Click.countDocuments({
      urlId,
      clickedAt: {
        $gte: start,
      },
    });
  }

  /**
   * This month's clicks
   */
  async countThisMonth(urlId) {
    const start = new Date();
    start.setMonth(start.getMonth() - 1);

    return Click.countDocuments({
      urlId,
      clickedAt: {
        $gte: start,
      },
    });
  }

  /**
   * Recent visitors
   */
  async getRecentVisitors(urlId, limit = 10) {
    return Click.find({ urlId })
      .sort({
        clickedAt: -1,
      })
      .limit(limit)
      .select("browser os device country referer clickedAt");
  }

  /**
   * Browser statistics
   */
  async browserStatistics(urlId) {
    const objectId = this.getObjectId(urlId);

    return Click.aggregate([
      {
        $match: {
          urlId: objectId,
        },
      },
      {
        $group: {
          _id: "$browser",
          count: {
            $sum: 1,
          },
        },
      },
      {
        $project: {
          _id: 0,
          browser: "$_id",
          count: 1,
        },
      },
      {
        $sort: {
          count: -1,
        },
      },
    ]);
  }

  /**
   * Device statistics
   */
  async deviceStatistics(urlId) {
    const objectId = this.getObjectId(urlId);

    return Click.aggregate([
      {
        $match: {
          urlId: objectId,
        },
      },
      {
        $group: {
          _id: "$device",
          count: {
            $sum: 1,
          },
        },
      },
      {
        $project: {
          _id: 0,
          device: "$_id",
          count: 1,
        },
      },
      {
        $sort: {
          count: -1,
        },
      },
    ]);
  }

  /**
   * Country statistics
   */
  async countryStatistics(urlId) {
    const objectId = this.getObjectId(urlId);

    return Click.aggregate([
      {
        $match: {
          urlId: objectId,
        },
      },
      {
        $group: {
          _id: "$country",
          count: {
            $sum: 1,
          },
        },
      },
      {
        $project: {
          _id: 0,
          country: "$_id",
          count: 1,
        },
      },
      {
        $sort: {
          count: -1,
        },
      },
    ]);
  }

  /**
   * Referer statistics
   */
  async refererStatistics(urlId) {
    const objectId = this.getObjectId(urlId);

    return Click.aggregate([
      {
        $match: {
          urlId: objectId,
        },
      },
      {
        $group: {
          _id: "$referer",
          count: {
            $sum: 1,
          },
        },
      },
      {
        $project: {
          _id: 0,
          referer: "$_id",
          count: 1,
        },
      },
      {
        $sort: {
          count: -1,
        },
      },
    ]);
  }

  /**
   * Daily clicks
   */
  async dailyClicks(urlId) {
    const objectId = this.getObjectId(urlId);

    return Click.aggregate([
      {
        $match: {
          urlId: objectId,
        },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$clickedAt",
            },
          },
          clicks: {
            $sum: 1,
          },
        },
      },
      {
        $sort: {
          _id: 1,
        },
      },
      {
        $project: {
          _id: 0,
          date: "$_id",
          clicks: 1,
        },
      },
    ]);
  }
}

module.exports = ClickMongoRepository;