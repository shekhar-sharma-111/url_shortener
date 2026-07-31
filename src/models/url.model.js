const mongoose = require("mongoose");

const urlSchema = new mongoose.Schema(
  {
    longUrl: {
      type: String,
      required: true,
      trim: true,
    },

    shortCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    clicks: {
      type: Number,
      default: 0,
      min: 0,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    expiresAt: {
      type: Date,
      default: null,
    },
    lastClickedAt: {
      type: Date,
      default: null,
    },
    // Visitors Logs
    visitorLogs: [
      {
        ip: String,
        userAgent: String,
        referer: String,
        clickedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

/*
|--------------------------------------------------------------------------
| Indexes
|--------------------------------------------------------------------------
*/

// Fast redirect lookup
// urlSchema.index({ shortCode: 1 }, { unique: true });

// Duplicate URL detection
urlSchema.index({ longUrl: 1 });

module.exports = mongoose.model("Url", urlSchema);
