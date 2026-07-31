const Url = require("../../models/url.model");

class UrlMongoRepository {
  /**
   * Create new short URL
   */
  async create(data) {
    return Url.create(data);
  }

  /**
   * Find by Mongo ObjectId
   */
  async findById(id) {
    return Url.findById(id);
  }

  /**
   * Find using short code
   */
  async findByShortCode(shortCode) {
    return Url.findOne({
      shortCode,
      isActive: true,
    });
  }

  /**
   * Find duplicate long URL
   */
  async findByLongUrl(longUrl) {
    return Url.findOne({
      longUrl,
      isActive: true,
    });
  }

  /**
   * Atomic click increment
   */
  async incrementClicks(shortCode) {
    return Url.findOneAndUpdate(
      {
        shortCode,
        isActive: true,
      },
      {
        $inc: {
          clicks: 1,
        },
      },
      {
        new: true,
      },
    );
  }

  /**
   * Delete URL
   */
  async deleteById(id) {
    return Url.findByIdAndDelete(id);
  }

  /**
   * Disable URL
   */
  async deactivate(id) {
    return Url.findByIdAndUpdate(
      id,
      {
        isActive: false,
      },
      {
        new: true,
      },
    );
  }

  /**
   * Update URL
   */
  async update(id, payload) {
    return Url.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    });
  }
  /**
   * Atomically increment clicks by ID
   */
  async incrementClicksById(id) {
    return Url.findByIdAndUpdate(
      id,
      {
        $inc: {
          clicks: 1,
        },
        $set: {
          lastClickedAt: new Date(),
        },
      },
      {
        new: true,
      },
    );
  }
  /**
   * get analysis
   */
  async findById(id) {
    return Url.findById(id).lean();
  }
  async recordVisit(id, visitor) {
    return Url.findByIdAndUpdate(id, {
      $inc: {
        clicks: 1,
      },
      $set: {
        lastClickedAt: new Date(),
      },
      $push: {
        visitorLogs: {
          $each: [
            {
              ...visitor,
              clickedAt: new Date(),
            },
          ],
          $slice: -1000,
        },
      },
    });
  }
  async updateClickStatistics(urlId) {
  return Url.findByIdAndUpdate(
    urlId,
    {
      $inc: {
        clicks: 1,
      },
      $set: {
        lastClickedAt: new Date(),
      },
    },
    {
      new: false,
    }
  );
}
}

module.exports = UrlMongoRepository;
