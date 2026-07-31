const mongoose = require("mongoose");

const clickSchema = new mongoose.Schema(
  {
    urlId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Url",
      required: true,
      index: true,
    },

    clickedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },

    ipHash: {
      type: String,
      required: true,
      index: true,
    },

    browser: {
      type: String,
      default: "Unknown",
      trim: true,
    },

    os: {
      type: String,
      default: "Unknown",
      trim: true,
    },

    device: {
      type: String,
      enum: [
        "Desktop",
        "Mobile",
        "Tablet",
        "Bot",
        "Unknown",
      ],
      default: "Unknown",
    },

    referer: {
      type: String,
      default: "Direct",
      trim: true,
    },

    country: {
      type: String,
      default: "Unknown",
      trim: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

/*
|--------------------------------------------------------------------------
| Compound Indexes
|--------------------------------------------------------------------------
*/

// Analytics by URL & time
clickSchema.index({
  urlId: 1,
  clickedAt: -1,
});

// Count unique visitors
clickSchema.index({
  urlId: 1,
  ipHash: 1,
});

// Browser statistics
clickSchema.index({
  urlId: 1,
  browser: 1,
});

// Device statistics
clickSchema.index({
  urlId: 1,
  device: 1,
});

// Country statistics
clickSchema.index({
  urlId: 1,
  country: 1,
});

module.exports = mongoose.model("Click", clickSchema);